// The router scrolls to a link's fragment through this module, which imports
// nothing, so that the router can call it without an import cycle.

// Finds the element a URL fragment names. A heading id can begin with a digit
// or hold characters a CSS selector would need escaped, so it is looked up by
// id rather than as a selector.
export function fragmentTarget(hash: string): HTMLElement | undefined {
  let id: string;
  try {
    id = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return undefined;
  }
  return (id && document.getElementById(id)) || undefined;
}
