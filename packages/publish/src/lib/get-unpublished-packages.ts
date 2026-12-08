import type { FetchConfig, PackageGraph, PackageGraphNode } from '@lerna-lite/core';
import { pMap } from '@lerna-lite/core';
import { log } from '@lerna-lite/npmlog';
import pacote from 'pacote';

const MIN_LOOKUP_CONCURRENCY = 4;

/**
 * Retrieve a list of graph nodes for packages that need to be published.
 * @param {import("@lerna/package-graph").PackageGraph} packageGraph
 * @param {import("./fetch-config").FetchConfig} opts
 * @param {number} [concurrency] maximum number of concurrent registry lookups, never lower than 4
 * @returns {Promise<import("@lerna/package-graph").PackageGraphNode[]>}
 */
export function getUnpublishedPackages(
  packageGraph: PackageGraph,
  opts: FetchConfig,
  concurrency = MIN_LOOKUP_CONCURRENCY
): Promise<PackageGraphNode> {
  log.silly('getUnpublishedPackages', '');

  let chain: Promise<any> = Promise.resolve();

  // don't bother attempting to get the packument for private packages
  // @ts-ignore
  const graphNodesToCheck = Array.from(packageGraph.values()).filter(({ pkg }) => !pkg.private);

  const mapper = (pkg) => {
    // libnpmpublish / npm-registry-fetch check strictSSL rather than strict-ssl
    opts['strictSSL'] = opts['strict-ssl'];
    return pacote.packument(pkg?.name ?? '', opts).then(
      (packument) => {
        if (packument.versions?.[pkg.version] === undefined) {
          return pkg;
        }
      },
      () => {
        log.warn('', 'Unable to determine published version, assuming %j unpublished.', pkg.name);
        return pkg;
      }
    );
  };

  const lookupConcurrency = Math.max(MIN_LOOKUP_CONCURRENCY, Number(concurrency) || MIN_LOOKUP_CONCURRENCY);

  chain = chain.then(() => pMap(graphNodesToCheck, mapper, { concurrency: lookupConcurrency }));

  return chain.then((results) => results.filter(Boolean));
}
