import { beforeEach, describe, expect, test, vi, type Mock } from 'vitest';

import type { PackageGraphNode } from '../../../../dist/index.js';
import * as childProcesses from '../../../child-process.js';
import { diffWorkspaceCatalog, makeDiffPredicate } from '../lib/make-diff-predicate.js';

vi.mock('../../../child-process');

const { globSyncMock } = vi.hoisted(() => ({ globSyncMock: vi.fn() }));
const { existsFileMock } = vi.hoisted(() => ({ existsFileMock: vi.fn() }));
const { readFileMock } = vi.hoisted(() => ({ readFileMock: vi.fn() }));
vi.mock('node:fs', async () => ({
  ...(await vi.importActual('node:fs')),
  globSync: globSyncMock,
  existsSync: existsFileMock,
  readFileSync: readFileMock,
}));

function setup(changes: string | string[], rootPrefix = '') {
  (childProcesses.execSync as Mock).mockImplementation((_command: string, args: string[]) =>
    args[0] === 'rev-parse'
      ? rootPrefix
      : [changes]
          .flat()
          .filter(Boolean)
          .map((path) => `M\0${path}\0`)
          .join('')
  );
}

function diffArgs(committish: string, format = '--name-status') {
  const formatArgs = format === '--name-status' ? [format, '--no-renames'] : [format];
  return ['-c', 'diff.relative=false', 'diff', ...formatArgs, '-z', committish, '--'];
}

function createNode(location: string) {
  return { location, localDependencies: new Map(), externalDependencies: new Map() } as unknown as PackageGraphNode;
}

beforeEach(() => {
  globSyncMock.mockReset();
  readFileMock.mockReset();
  (childProcesses.execSync as Mock).mockReset();
});

test('git diff call', () => {
  setup(['packages/pkg-1/__tests__/index.test.js', 'packages/pkg-1/index.js', 'packages/pkg-1/package.json', 'packages/pkg-1/README.md']);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, [], {});
  const result = hasDiff({
    location: '/test/packages/pkg-1',
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(true);
  expect(childProcesses.execSync).toHaveBeenCalledWith('git', ['rev-parse', '--show-prefix'], { cwd: '/test' });
  expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
    cwd: '/test',
  });
});

test('runs a single git diff and matches changed files by package directory', () => {
  setup(['packages/pkg-10/index.js', 'README.md']);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, [], {});
  const locations = ['/test/packages/pkg-1', '/test/packages/pkg-10', '/test/packages/pkg-2', '/test'];

  expect(locations.map((location) => hasDiff(createNode(location)))).toEqual([false, true, false, true]);
  expect(childProcesses.execSync).toHaveBeenCalledTimes(2);
});

test('matches changed files when the project root is a subdirectory of the git repository', () => {
  setup(['js/packages/pkg-1/index.js', 'packages/pkg-2/index.js'], 'js/');

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/repo/js' }, undefined, [], {});

  expect(hasDiff(createNode('/repo/js/packages/pkg-1'))).toBe(true);
  expect(hasDiff(createNode('/repo/js/packages/pkg-2'))).toBe(false);
});

describe('package-scoped rename recheck with ignore patterns', () => {
  function setupStatuses(repositoryDiff: string, packageDiff = '') {
    (childProcesses.execSync as Mock).mockImplementation((_command: string, args: string[]) =>
      args[0] === 'rev-parse' ? '' : args.includes('--name-status') ? repositoryDiff : packageDiff
    );
  }

  test('skips the scoped diff when a non-deleted file remains after filtering', () => {
    setupStatuses('D\0packages/pkg-1/old.js\0A\0packages/pkg-1/new.md\0M\0packages/pkg-1/index.js\0');

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['*.md'], [], {});

    expect(hasDiff(createNode('/test/packages/pkg-1'))).toBe(true);
    expect(childProcesses.execSync).toHaveBeenCalledTimes(2);
  });

  test('skips the scoped diff when the package has no addition to pair a deletion with', () => {
    setupStatuses('D\0packages/pkg-1/old.js\0A\0packages/pkg-2/new.md\0');

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['*.md'], [], {});

    expect(hasDiff(createNode('/test/packages/pkg-1'))).toBe(true);
    expect(hasDiff(createNode('/test/packages/pkg-2'))).toBe(false);
    expect(childProcesses.execSync).toHaveBeenCalledTimes(2);
  });

  test('uses the scoped diff when only deletions remain and the package has an addition', () => {
    setupStatuses('D\0packages/pkg-1/old.js\0A\0packages/pkg-1/new.md\0', 'packages/pkg-1/new.md\0');

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['*.md'], [], {});

    expect(hasDiff(createNode('/test/packages/pkg-1'))).toBe(false);
    expect(childProcesses.execSync).toHaveBeenCalledTimes(3);
    expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', [...diffArgs('v1.0.0', '--name-only'), ':(literal)packages/pkg-1'], {
      cwd: '/test',
    });
  });
});

test('falls back to scoped per-package git diff when repository diff throws ENOBUFS', () => {
  const enobufs = Object.assign(new Error('spawnSync git ENOBUFS'), { code: 'ENOBUFS' });
  globSyncMock.mockReturnValueOnce(['nested/package.json']).mockReturnValueOnce([]);

  (childProcesses.execSync as Mock).mockImplementation((_command: string, args: string[]) => {
    if (args[0] === 'rev-parse') {
      return '';
    }
    const separatorIndex = args.indexOf('--');
    const pathspecs = args.slice(separatorIndex + 1);
    if (pathspecs.length === 0) {
      throw enobufs;
    }
    if (pathspecs[0] === ':(literal)packages/pkg-1') {
      return 'packages/pkg-1/index.js\0';
    }
    if (pathspecs[0] === '.') {
      return 'package.json\0';
    }
    return '';
  });

  const execOpts = { cwd: '/test', maxBuffer: 1024 };
  const hasDiff = makeDiffPredicate('v1.0.0', execOpts, undefined, [], { independentSubpackages: true });

  expect(hasDiff(createNode('/test/packages/pkg-1'))).toBe(true);
  expect(hasDiff(createNode('/test/packages/pkg-2'))).toBe(false);
  expect(hasDiff(createNode('/test'))).toBe(true);

  expect(childProcesses.execSync).toHaveBeenCalledTimes(5);
  expect(childProcesses.execSync).toHaveBeenNthCalledWith(2, 'git', diffArgs('v1.0.0'), execOpts);
  expect(childProcesses.execSync).toHaveBeenNthCalledWith(
    3,
    'git',
    [...diffArgs('v1.0.0', '--name-only'), ':(literal)packages/pkg-1', ':(exclude,literal)packages/pkg-1/nested'],
    execOpts
  );
  expect(childProcesses.execSync).toHaveBeenNthCalledWith(4, 'git', [...diffArgs('v1.0.0', '--name-only'), ':(literal)packages/pkg-2'], execOpts);
  expect(childProcesses.execSync).toHaveBeenNthCalledWith(5, 'git', [...diffArgs('v1.0.0', '--name-only'), '.'], execOpts);
});

test('rethrows non-ENOBUFS errors from repository diff', () => {
  (childProcesses.execSync as Mock).mockImplementation((_command: string, args: string[]) => {
    if (args[0] === 'rev-parse') {
      return '';
    }
    throw new Error('fatal: bad revision');
  });

  const hasDiff = makeDiffPredicate('bad-ref', { cwd: '/test' }, undefined, [], {});

  expect(() => hasDiff(createNode('/test/packages/pkg-1'))).toThrow('fatal: bad revision');
});

test('empty diff', () => {
  setup('');

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, [], {});
  const result = hasDiff({
    location: '/test/packages/pkg-1',
    localDependencies: new Map([]),
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(false);
});

test.each([{ patterns: false }, { patterns: [false] }])('accepts disabled ignore patterns from --no-ignore-changes (%j)', ({ patterns }) => {
  setup('packages/pkg-1/README.md');
  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, patterns as any, [], {});
  expect(hasDiff({ location: '/test/packages/pkg-1' } as PackageGraphNode)).toBe(true);
});

test('rooted package', () => {
  setup('package.json');

  const hasDiff = makeDiffPredicate('deadbeef', { cwd: '/test' }, undefined, [], {});
  const result = hasDiff({
    location: '/test',
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(true);
  expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('deadbeef'), {
    cwd: '/test',
  });
});

test('ignore changes (globstars)', () => {
  setup([
    'packages/pkg-2/examples/.eslintrc.yaml',
    'packages/pkg-2/examples/do-a-thing/index.js',
    'packages/pkg-2/examples/and-another-thing/package.json',
  ]);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['**/examples/**', '*.md'], [], {});
  const result = hasDiff({
    location: '/test/packages/pkg-2',
    localDependencies: new Map([]),
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(false);
});

test('ignore changes (match base)', () => {
  setup('packages/pkg-3/README.md');

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['*.md'], [], {});
  const result = hasDiff({
    location: '/test/packages/pkg-3',
    localDependencies: new Map([]),
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(false);
});

test('exclude subpackages when --independent-subpackages option is enabled and nested package.json is found', () => {
  globSyncMock.mockReturnValueOnce(['and-another-thing/package.json']).mockReturnValueOnce([]);

  setup(['packages/pkg-2/and-another-thing/package.json', 'packages/pkg-2/and-another-thing/index.js']);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['**/examples/**', '*.md'], [], {
    independentSubpackages: true,
  });

  expect(hasDiff(createNode('/test/packages/pkg-2'))).toBe(false);
  expect(hasDiff(createNode('/test/packages/pkg-2/and-another-thing'))).toBe(true);
  expect(globSyncMock).toHaveBeenCalledWith('**/*/package.json', { cwd: 'packages/pkg-2', exclude: ['**/node_modules/**'] });
});

test('keep the package changes when --independent-subpackages option is enabled and nested package.json is found', () => {
  globSyncMock.mockReturnValueOnce(['and-another-thing/package.json']);

  setup(['packages/pkg-2/package.json', 'packages/pkg-2/do-a-thing/index.js', 'packages/pkg-2/and-another-thing/package.json']);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['**/examples/**', '*.md'], [], {
    independentSubpackages: true,
  });
  const result = hasDiff({
    location: '/test/packages/pkg-2',
    localDependencies: new Map([]),
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(true);
  expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
    cwd: '/test',
  });
});

test('not exclude any subpackages when --independent-subpackages option is enabled but no nested package.json are found', () => {
  globSyncMock.mockReturnValueOnce([]);

  setup(['packages/pkg-2/package.json', 'packages/pkg-2/do-a-thing/index.js', 'packages/pkg-2/and-another-thing/method.js']);

  const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, ['**/examples/**', '*.md'], [], {
    independentSubpackages: true,
  });
  const result = hasDiff({
    location: '/test/packages/pkg-2',
    localDependencies: new Map([]),
    externalDependencies: new Map([['pkg-2', {}]]),
  } as PackageGraphNode);

  expect(result).toBe(true);
  expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
    cwd: '/test',
  });
});

describe('pnpm workspace catalog', () => {
  test('reads catalog history using the supplied project root', () => {
    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce('catalog:\n  vite: ^2.0.0\n');
    (childProcesses.execSync as Mock).mockReturnValueOnce('catalog:\n  vite: ^1.0.0\n');
    expect(diffWorkspaceCatalog('v1.0.0', 'pnpm', '/different-project')).toEqual(['vite']);
    expect(childProcesses.execSync).toHaveBeenCalledWith('git', ['show', 'v1.0.0:pnpm-workspace.yaml'], { cwd: '/different-project' });
    expect(readFileMock).toHaveBeenCalledWith(expect.stringContaining('different-project'), 'utf8');
  });

  test('diffWorkspaceCatalog with external dependency changes in pnpm workspace catalog', () => {
    setup([]);

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, ['vite'], {});
    const result = hasDiff({
      location: '/test/packages/pkg-1',
      localDependencies: new Map([]),
      externalDependencies: new Map([['vite', { catalogSpec: 'catalog:' }]]),
    } as PackageGraphNode);

    expect(result).toBe(true);
    expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
      cwd: '/test',
    });
  });

  test('diffWorkspaceCatalog with local dependency changes in pnpm workspace catalog', () => {
    setup([]);

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, ['@mono/pkg-1'], {});
    const result = hasDiff({
      location: '/test/packages/pkg-1',
      localDependencies: new Map([['@mono/pkg-1', { catalogSpec: 'catalog:' }]]),
      externalDependencies: new Map([]),
    } as PackageGraphNode);

    expect(result).toBe(true);
    expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
      cwd: '/test',
    });
  });

  test('diff pnpm workspace catalog returning dependencies that changed in the catalog', () => {
    // make a diff on the catalog for the "execa" dependency
    const prevFileContent = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.1\n  fs-extra: ^11.3.0';
    const newFileContent = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // first call is to get previous catalog commit

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual(['execa']);
  });

  test('diff pnpm workspace catalogs returning dependencies that changed in the catalog', () => {
    // make a diff on the catalog for the "execa" dependency
    const prevFileContent = 'packages:\n  - packages/**\n\ncatalogs:\n  build:\n    execa: ^8.0.1\n    fs-extra: ^11.3.0';
    const newFileContent = 'packages:\n  - packages/**\n\ncatalogs:\n  build:\n    execa: ^9.5.2\n    fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // first call is to get previous catalog commit

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual(['execa']);
  });

  test('diff pnpm workspace catalog returns changed external dependencies when catalog values differ', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.0\n  fs-extra: ^11.3.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual(['execa']);
  });

  test('diff pnpm workspace catalog returns changed local dependencies when catalog values differ', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  "@mono/pkg-1": ^8.0.0\n  fs-extra: ^11.3.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  "@mono/pkg-1": ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual(['@mono/pkg-1']);
  });

  test('diff pnpm workspace catalog returns multiple changed dependencies', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.0\n  fs-extra: ^10.0.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes.sort()).toEqual(['execa', 'fs-extra']);
  });

  test('diff pnpm workspace catalog returns empty array if no changes', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';
    const curr = prev;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual([]);
  });

  test('diff pnpm workspace catalog returns empty array if catalog key is missing', () => {
    const prev = 'packages:\n  - packages/**\n\n';
    const curr = 'packages:\n  - packages/**\n\n';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual([]);
  });

  test('diff pnpm workspace catalog returns empty array if all methods fail', () => {
    readFileMock.mockImplementationOnce(() => {
      throw new Error('fail');
    });
    (childProcesses.execSync as Mock)
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }) // fail YAML parse
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }); // fail git diff

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual([]);
  });

  test('diff pnpm workspace catalog adds dependency from indented diff line when YAML shows no changes', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  foo: ^1.0.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  foo: ^1.0.0\n  bar: ^2.0.0';
    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev); // previous YAML

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual(['bar']);
  });
});

describe('yarn workspace catalog', () => {
  test('diffWorkspaceCatalog with external dependency changes in yarn workspace catalog', () => {
    setup([]);

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, ['vite'], {});
    const result = hasDiff({
      location: '/test/packages/pkg-1',
      localDependencies: new Map([]),
      externalDependencies: new Map([['vite', { catalogSpec: 'catalog:' }]]),
    } as PackageGraphNode);

    expect(result).toBe(true);
    expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
      cwd: '/test',
    });
  });

  test('diffWorkspaceCatalog with local dependency changes in yarn workspace catalog', () => {
    setup([]);

    const hasDiff = makeDiffPredicate('v1.0.0', { cwd: '/test' }, undefined, ['@mono/pkg-1'], {});
    const result = hasDiff({
      location: '/test/packages/pkg-1',
      localDependencies: new Map([['@mono/pkg-1', { catalogSpec: 'catalog:' }]]),
      externalDependencies: new Map([]),
    } as PackageGraphNode);

    expect(result).toBe(true);
    expect(childProcesses.execSync).toHaveBeenLastCalledWith('git', diffArgs('v1.0.0'), {
      cwd: '/test',
    });
  });

  test('diff yarn workspace catalog returning dependencies that changed in the catalog', () => {
    // make a diff on the catalog for the "execa" dependency
    const prevFileContent = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.1\n  fs-extra: ^11.3.0';
    const newFileContent = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // first call is to get previous catalog commit

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual(['execa']);
  });

  test('diff yarn workspace catalogs returning dependencies that changed in the catalog', () => {
    // make a diff on the catalog for the "execa" dependency
    const prevFileContent = 'packages:\n  - packages/**\n\ncatalogs:\n  build:\n    execa: ^8.0.1\n    fs-extra: ^11.3.0';
    const newFileContent = 'packages:\n  - packages/**\n\ncatalogs:\n  build:\n    execa: ^9.5.2\n    fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // first call is to get previous catalog commit

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual(['execa']);
  });

  test('diff yarn workspace catalog returns changed external dependencies when catalog values differ', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.0\n  fs-extra: ^11.3.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual(['execa']);
  });

  test('diff yarn workspace catalog returns changed local dependencies when catalog values differ', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  "@mono/pkg-1": ^8.0.0\n  fs-extra: ^11.3.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  "@mono/pkg-1": ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual(['@mono/pkg-1']);
  });

  test('diff yarn workspace catalog returns multiple changed dependencies', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^8.0.0\n  fs-extra: ^10.0.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes.sort()).toEqual(['execa', 'fs-extra']);
  });

  test('diff yarn workspace catalog returns empty array if no changes', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  execa: ^9.5.2\n  fs-extra: ^11.3.0';
    const curr = prev;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual([]);
  });

  test('diff yarn workspace catalog returns empty array if catalog key is missing', () => {
    const prev = 'packages:\n  - packages/**\n\n';
    const curr = 'packages:\n  - packages/**\n\n';

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev);

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual([]);
  });

  test('diff yarn workspace catalog returns empty array if all methods fail', () => {
    readFileMock.mockImplementationOnce(() => {
      throw new Error('fail');
    });
    (childProcesses.execSync as Mock)
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }) // fail YAML parse
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }); // fail git diff

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual([]);
  });

  test('diff yarn workspace catalog adds dependency from indented diff line when YAML shows no changes', () => {
    const prev = 'packages:\n  - packages/**\n\ncatalog:\n  foo: ^1.0.0';
    const curr = 'packages:\n  - packages/**\n\ncatalog:\n  foo: ^1.0.0\n  bar: ^2.0.0';
    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(curr);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prev); // previous YAML

    const changes = diffWorkspaceCatalog('v1.0.0', 'yarn');
    expect(changes).toEqual(['bar']);
  });
});

describe('Bun workspaces catalog in package.json', () => {
  test('diff package workspace catalogs returning dependencies that changed in the catalog', () => {
    // make a diff on the catalog for the "execa" dependency
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalogs":{"build":{"react":"^18.0.0","react-dom":"^18.0.0"}}}}`;
    const newFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalogs":{"build":{"react":"^19.0.1","react-dom":"^18.0.0"}}}}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // first call is to get previous catalog commit

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual(['react']);
  });

  test('diff package workspace catalog returns changed external dependencies when catalog values differ', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"react":"^18.0.0","react-dom":"^18.0.0"}}}`;
    const newFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"react":"^19.0.1","react-dom":"^19.0.2"}}}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent);

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual(['react', 'react-dom']);
  });

  test('diff package workspace catalog returns changed local dependencies when catalog values differ', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"@mono/pkg-1":"^8.0.0","react":"^18.0.0","react-dom":"^18.0.0"}}}`;
    const newFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"@mono/pkg-1":"^8.2.1","react":"^18.0.0","react-dom":"^18.0.0"}}}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent);

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual(['@mono/pkg-1']);
  });

  test('diff package workspace catalog returns multiple changed dependencies', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"react":"^18.0.0","react-dom":"^18.0.0"}}}`;
    const newFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"react":"^19.0.1","react-dom":"^19.2.0"}}}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent);

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes.sort()).toEqual(['react', 'react-dom']);
  });

  test('diff package workspace catalog returns empty array if no changes', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"react":"^18.0.0","react-dom":"^18.0.0"}}}`;
    const newFileContent = prevFileContent;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent);

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual([]);
  });

  test('diff package workspace catalog returns empty array if catalog key is missing', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{}`;
    const newFileContent = `{"name":"monorepo","workspaces":{}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent);

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual([]);
  });

  test('diff package workspace catalog returns empty array if all methods fail', () => {
    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockImplementationOnce(() => {
      throw new Error('fail');
    });
    (childProcesses.execSync as Mock)
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }) // fail YAML parse
      .mockImplementationOnce(() => {
        throw new Error('fail');
      }); // fail git diff

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual([]);
  });

  test('diff package workspace catalog adds dependency from indented diff line when YAML shows no changes', () => {
    const prevFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"foo":"^1.0.0"}}}`;
    const newFileContent = `{"name":"monorepo","workspaces":{"packages":["packages/**"],"catalog":{"foo":"^1.0.0","bar":"^2.0.0"}}}`;

    existsFileMock.mockReturnValueOnce(true);
    readFileMock.mockReturnValueOnce(newFileContent);
    (childProcesses.execSync as Mock).mockReturnValueOnce(prevFileContent); // previous YAML

    const changes = diffWorkspaceCatalog('v1.0.0', 'bun');
    expect(changes).toEqual(['bar']);
  });

  test('diff workspace catalog returns empty array when workspace file does not exist', () => {
    // Mock pnpm-workspace.yaml file not existing
    existsFileMock.mockReturnValueOnce(false);

    const changes = diffWorkspaceCatalog('v1.0.0', 'pnpm');
    expect(changes).toEqual([]);
  });

  test('diff workspace catalog returns empty array for unsupported npm client', () => {
    const changes = diffWorkspaceCatalog('v1.0.0', 'npm' as any);
    expect(changes).toEqual([]);
  });
});
