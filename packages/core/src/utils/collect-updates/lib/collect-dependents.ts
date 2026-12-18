import type { PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';

interface CollectDependentsOptions {
  excludeDevDependents?: boolean;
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
export function collectDependents(nodes, { excludeDevDependents = false }: CollectDependentsOptions = {}) {
  /** @type {typeof nodes} */
  const collected = new Set();

  // a dependency edge is ignored (with `excludeDevDependents`) when the dependent only lists the
  // changed package in its `devDependencies`: consumers never install devDependencies, so the
  // dependent does not need a new release. The check reads the dependent's manifest directly to
  // leave the shared PackageGraph untouched.
  const isIgnoredDependentEdge = (dependentNode: PackageGraphNode, dependencyName: string) => {
    if (!excludeDevDependents) {
      return false;
    }
    const { dependencies, optionalDependencies, peerDependencies, devDependencies } = dependentNode.pkg;

    return (
      Boolean(devDependencies?.[dependencyName]) &&
      !dependencies?.[dependencyName] &&
      !optionalDependencies?.[dependencyName] &&
      !peerDependencies?.[dependencyName]
    );
  };

  nodes.forEach((currentNode) => {
    if (currentNode.localDependents.size === 0) {
      // no point diving into a non-existent tree
      return;
    }

    // breadth-first search
    const queue = [currentNode];
    const seen = new Set();

    /** @type {LocalDependentVisitor} */
    const visit = (dependentNode, dependentName, siblingDependents, dependencyName) => {
      if (seen.has(dependentNode)) {
        return;
      }

      seen.add(dependentNode);

      if (
        dependentNode === currentNode ||
        // a direct or transitive cycle, skip it; an ignored devDependency edge does not make a cycle
        (siblingDependents.has(currentNode.name) && !isIgnoredDependentEdge(currentNode, dependencyName))
      ) {
        return;
      }

      collected.add(dependentNode);
      queue.push(dependentNode);
    };

    while (queue.length) {
      const node = queue.shift();

      node.localDependents.forEach((dependentNode: PackageGraphNode, dependentName: string, siblingDependents) => {
        if (!isIgnoredDependentEdge(dependentNode, node.name)) {
          visit(dependentNode, dependentName, siblingDependents, node.name);
        }
      });
    }
  });

  return collected;
}
