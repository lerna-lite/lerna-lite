import { isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

import { ValidationError } from '@lerna-lite/core';
import { log } from '@lerna-lite/npmlog';
import Handlebars from 'handlebars';
import npa from 'npm-package-arg';

import type { ChangelogConfig, ChangelogPresetConfig } from '../interfaces.js';

function normalizeWriterConfig(config: ChangelogConfig): ChangelogConfig {
  const writer = config.writer as any;

  if (!writer) {
    return config;
  }

  // Legacy preset compatibility shim.
  // Remove this entire branch in the next major when we require function-based templates only.
  const legacyTemplateSource =
    typeof writer.template === 'string'
      ? writer.template
      : typeof writer.template === 'function'
        ? ''
        : typeof writer.mainTemplate === 'string'
          ? writer.mainTemplate
          : '';

  if (legacyTemplateSource) {
    const handlebars = Handlebars.create();
    const compilePartial = (partial: unknown): Handlebars.TemplateDelegate<any> => {
      if (typeof partial === 'string') {
        return handlebars.compile(partial);
      }

      if (typeof partial === 'function') {
        return partial as Handlebars.TemplateDelegate<any>;
      }

      return handlebars.compile('');
    };

    const partials: Record<string, Handlebars.TemplateDelegate<any>> = {
      header: compilePartial(writer.headerPartial),
      preamble: compilePartial(writer.preamblePartial),
      commit: compilePartial(writer.commitPartial),
      footer: compilePartial(writer.footerPartial),
    };

    // Compile once here rather than inside the template closure to avoid
    // recompiling on every changelog render call.
    // Remove this adapter in the next major when presets ship a real template() function.
    const compiledTemplate = handlebars.compile(legacyTemplateSource);

    return {
      ...config,
      writer: {
        ...writer,
        template: (context: any) => compiledTemplate(context, { partials }),
      },
    };
  }

  return config;
}

export class GetChangelogConfig {
  static cfgCache = new Map<string, ChangelogConfig>();
  private static pendingCache = new Map<string, Promise<ChangelogConfig>>();

  static isFunction(config: ChangelogConfig) {
    return (
      // oxlint-disable-next-line typescript/prefer-optional-chain
      Object.prototype.toString.call(config) === '[object Function]' ||
      Object.prototype.toString.call(config) === '[object AsyncFunction]'
    );
  }

  static async resolveConfigPromise(
    presetPackageName: string,
    presetConfig: ChangelogPresetConfig
  ): Promise<Omit<ChangelogConfig, 'conventionalChangelog'>> {
    log.verbose('getChangelogConfig', 'Attempting to resolve preset %j', presetPackageName);

    const specifier = isAbsolute(presetPackageName) ? pathToFileURL(presetPackageName).href : presetPackageName;
    let config = await import(specifier);

    // using import() with local script presets might load it as module default, if so load this default
    if (config?.default) {
      config = config.default;
    }

    log.info('getChangelogConfig', 'Successfully resolved preset %j', presetPackageName);

    if (this.isFunction(config)) {
      try {
        // try assuming config builder function first
        config = config(presetConfig);
      } /* v8 ignore next */ catch (_) {
        // legacy presets export an errback function instead of Q.all()
        config = (promisify(config) as Function)();
      }
    }

    if (typeof (config as Promise<ChangelogConfig>)?.then === 'function') {
      config = await config;
    }

    return normalizeWriterConfig(config);
  }

  /**
   * Resolve (and cache) the changelog preset config.
   * Pending resolutions are deduplicated so concurrent callers share a single load,
   * while `cfgCache` stores resolved configs only (failed resolutions are not cached).
   * @param {ChangelogPresetConfig} [changelogPreset]
   * @param {string} [rootPath]
   */
  static async getChangelogConfig(
    changelogPreset: ChangelogPresetConfig = 'conventional-changelog-angular',
    rootPath?: string
  ): Promise<ChangelogConfig> {
    const presetName = typeof changelogPreset === 'string' ? changelogPreset : changelogPreset.name;
    const presetConfig = typeof changelogPreset === 'object' ? changelogPreset : ({} as ChangelogPresetConfig);
    const { parsed, presetPackageName } = this.parsePreset(presetName, rootPath);
    const cacheKey = `${presetPackageName}${presetConfig ? JSON.stringify(presetConfig) : ''}`;

    const cachedConfig = GetChangelogConfig.cfgCache.get(cacheKey);
    if (cachedConfig) {
      return cachedConfig;
    }

    let pendingConfig = GetChangelogConfig.pendingCache.get(cacheKey);
    if (!pendingConfig) {
      pendingConfig = this.loadChangelogConfig(presetName, presetPackageName, presetConfig, parsed)
        .then((config) => {
          GetChangelogConfig.cfgCache.set(cacheKey, config);
          return config;
        })
        .finally(() => {
          GetChangelogConfig.pendingCache.delete(cacheKey);
        });
      GetChangelogConfig.pendingCache.set(cacheKey, pendingConfig);
    }

    return pendingConfig;
  }

  private static parsePreset(presetName: string, rootPath?: string) {
    let presetPackageName = presetName;

    // https://github.com/npm/npm-package-arg#result-object
    const parsed: any = npa(presetPackageName, rootPath);

    if (parsed.type === 'directory') {
      if (parsed.raw[0] === '@') {
        // npa parses scoped subpath reference as a directory
        parsed.name = parsed.raw;
        parsed.scope = parsed.raw.substring(0, parsed.raw.indexOf('/'));
        // un-scoped subpath shorthand handled in first catch block
      } else {
        presetPackageName = parsed.fetchSpec;
      }
    } else if (parsed.type === 'git' && parsed.hosted?.default === 'shortcut') {
      // probably a shorthand subpath, e.g. 'foo/bar'
      parsed.name = parsed.raw;
    }

    return { parsed, presetPackageName };
  }

  private static async loadChangelogConfig(
    presetName: string,
    presetPackageName: string,
    presetConfig: ChangelogPresetConfig,
    parsed: any
  ): Promise<ChangelogConfig> {
    log.verbose('getChangelogConfig', 'using preset %j', presetName);
    log.silly('npa', parsed);

    // Maybe it doesn't need an implicit 'conventional-changelog-' prefix?
    try {
      // early exit, yay
      return await this.resolveConfigPromise(presetPackageName, presetConfig);
    } catch (err: any) {
      log.verbose('getChangelogConfig', err.message);
      log.info('getChangelogConfig', 'Auto-prefixing conventional-changelog preset %j', presetName);

      // probably a deep shorthand subpath :P
      parsed.name = parsed.raw;
    }

    if (parsed.name.indexOf('conventional-changelog-') < 0) {
      // implicit 'conventional-changelog-' prefix
      const parts = parsed.name.split('/');
      const start = parsed.scope ? 1 : 0;

      //        foo =>        conventional-changelog-foo
      // @scope/foo => @scope/conventional-changelog-foo
      parts.splice(start, 1, `conventional-changelog-${parts[start]}`);

      // _technically_ supports 'foo/lib/bar.js', but that's gross
      presetPackageName = parts.join('/');
    }

    try {
      return await this.resolveConfigPromise(presetPackageName, presetConfig);
    } catch (err: any) {
      log.warn('getChangelogConfig', err.message);

      throw new ValidationError(
        'EPRESET',
        `Unable to load conventional-changelog preset "${presetName}"${
          presetName !== presetPackageName ? ` (${presetPackageName})` : ''
        }`
      );
    }
  }
}
