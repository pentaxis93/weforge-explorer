// The factory's registration command prints a link to this page that carries
// the App's manifest and a state in its fragment. A browser never sends a
// fragment to the server, so only this script reads them, and only the form
// passes them on, to GitHub.

const newApp = "https://github.com/settings/apps/new";

function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// GitHub sends the code that yields the App's key to the manifest's
// redirect_url. The factory's own is always its machine's loopback address, and
// anyone can write a link to this page, so one that names another is refused.
// The factory's state is always 32 bytes, so a shorter one lost its end on the
// way, and the command would refuse the App made with it. The command always
// gives a redirect_url; only the short example link that it and this page are
// both tested on has none.
function isFactoryLink(manifest, state) {
  if (!isObject(manifest)) {
    return false;
  }
  if (manifest.redirect_url === undefined) {
    return /^([0-9a-f]{2})+$/i.test(state);
  }
  return (
    /^http:\/\/127\.0\.0\.1:\d+\/$/.test(manifest.redirect_url) &&
    /^[0-9a-f]{64}$/i.test(state)
  );
}

// Return the manifest's text and the state, or undefined for a link that lost a
// part on its way here or is not a factory's.
function readLink(fragment) {
  const fields = Object.fromEntries(
    fragment.split("&").map(field => {
      const [name, ...value] = field.split("=");
      return [name, value.join("=")];
    }),
  );
  try {
    const manifest = decodeURIComponent(fields.manifest);
    if (isFactoryLink(JSON.parse(manifest), fields.state)) {
      return { manifest, state: fields.state };
    }
  } catch {
    // A broken escape or JSON that was cut short.
  }
  return undefined;
}

function show() {
  const fragment = window.location.hash.slice(1);
  const link = readLink(fragment);
  const form = document.querySelector("form");

  if (link) {
    form.action = `${newApp}?state=${link.state}`;
    form.elements.manifest.value = link.manifest;
  } else {
    form.removeAttribute("action");
    form.elements.manifest.value = "";
  }

  const current = link ? "ready" : fragment ? "broken" : "start";
  for (const section of document.querySelectorAll("section")) {
    section.hidden = section.id !== current;
  }
}

const { matches: dark } = window.matchMedia("(prefers-color-scheme: dark)");
document.documentElement.dataset.theme = dark ? "dark" : "light";

show();
// A second link opened in the same tab changes the fragment alone, which does
// not load the page again.
window.addEventListener("hashchange", show);
