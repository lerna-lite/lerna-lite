import type { BumpDependentsType } from '../../../models/interfaces.js';
import type { PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';

interface CollectDependentsOptions {
  bumpDependents?: BumpDependentsType;
}

/**
 * @callback LocalDependentVisitor
 * @param {import("@lerna/package-graph").PackageGraphNode} dependentNode
 * @param {string} dependentName
 * @param {Map<string, import("@lerna/package-graph").PackageGraphNode>} siblingDependents
 */

/**
 * Build a set of nodes that are dependents of the input set.
 * @param {Set<import("@lerna/package-graph").PackageGraphNode>} nodes
 * @param {CollectDependentsOptions} [options]
 */
export function collectDependents(nodes, { bumpDependents = 'all' }: CollectDependentsOptions = {}) {
  /** @type {typeof nodes} */
  const collected = new Set();

  // with `bumpDependents: 'dependencies'`, only follow dependency edges that are part of the
  // published package contract (`dependencies`, `optionalDependencies` and `peerDependencies`),
  // ignoring `devDependencies` since consumers never install them
  const isFollowedDependentEdge = (dependentNode: PackageGraphNode, dependencyName: string) =>
    bumpDependents !== 'dependencies' || dependentNode.localDependencies.get(dependencyName)?.depType !== 'devDependencies';

  nodes.forEach((currentNode) => {
    if (currentNode.localDependents.size === 0) {
      // no point diving into a non-existent tree
      return;
    }

    // breadth-first search
    const queue = [currentNode];
    const seen = new Set();

    /** @type {LocalDependentVisitor} */
    const visit = (dependentNode, dependentName, siblingDependents) => {
      if (seen.has(dependentNode)) {
        return;
      }

      seen.add(dependentNode);

      if (dependentNode === currentNode || siblingDependents.has(currentNode.name)) {
        // a direct or transitive cycle, skip it
        return;
      }

      collected.add(dependentNode);
      queue.push(dependentNode);
    };

    while (queue.length) {
      const node = queue.shift();

      node.localDependents.forEach((dependentNode: PackageGraphNode, dependentName: string, siblingDependents) => {
        if (isFollowedDependentEdge(dependentNode, node.name)) {
          visit(dependentNode, dependentName, siblingDependents);
        }
      });
    }
  });

  return collected;
}
