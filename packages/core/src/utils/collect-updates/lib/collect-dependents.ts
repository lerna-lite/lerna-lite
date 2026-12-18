import type { PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';

interface CollectDependentsOptions {
  excludeDevDependents?: boolean;
}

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
      Object.hasOwn(devDependencies ?? {}, dependencyName) &&
      !Object.hasOwn(dependencies ?? {}, dependencyName) &&
      !Object.hasOwn(optionalDependencies ?? {}, dependencyName) &&
      !Object.hasOwn(peerDependencies ?? {}, dependencyName)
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

    const visit = (dependentNode: PackageGraphNode, dependencyNode: PackageGraphNode) => {
      if (seen.has(dependentNode)) {
        return;
      }

      seen.add(dependentNode);

      if (
        dependentNode === currentNode ||
        // a direct or transitive cycle, skip it; an ignored devDependency edge does not make a cycle
        (dependencyNode.localDependents.has(currentNode.name) && !isIgnoredDependentEdge(currentNode, dependencyNode.name))
      ) {
        return;
      }

      collected.add(dependentNode);
      queue.push(dependentNode);
    };

    while (queue.length) {
      const node = queue.shift();

      node.localDependents.forEach((dependentNode: PackageGraphNode) => {
        if (!isIgnoredDependentEdge(dependentNode, node.name)) {
          visit(dependentNode, node);
        }
      });
    }
  });

  return collected;
}
