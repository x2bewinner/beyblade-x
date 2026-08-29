/**
 * Reconstructed stub of the preview host bridge.
 *
 * The original let the embedding preview chrome drive router navigation over
 * `postMessage` (and report registered route paths back to it). Outside that
 * embedded environment the bridge is inert, so this provides the same surface
 * as a no-op: `installPreviewHostBridge` returns its cleanup function and
 * `collectRoutePathsFromTree` walks whatever route tree it is handed.
 */

interface PreviewHostBridgeOptions {
  navigate: (path: string) => void;
  getRoutePaths: () => string[];
}

export function installPreviewHostBridge(
  _options: PreviewHostBridgeOptions,
): () => void {
  return () => {};
}

export function collectRoutePathsFromTree(routeTree: unknown): string[] {
  const paths = new Set<string>();

  const visit = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    const record = node as Record<string, unknown>;
    if (typeof record.fullPath === "string" && record.fullPath) {
      paths.add(record.fullPath);
    }
    const children = record.children;
    if (Array.isArray(children)) {
      children.forEach(visit);
    } else if (children && typeof children === "object") {
      Object.values(children).forEach(visit);
    }
  };

  visit(routeTree);
  return [...paths];
}
