// The landing page's words, in one place. The Svelte components render them,
// and the build writes them into the served HTML as plain text, so that a
// reader without JavaScript, or an agent that fetches the page, reads the same
// page (vite-plugin-plain-text.ts). This module imports nothing, so that the
// build can load it outside the app.

export const forgePath = "/nodes/seed.weforge.build";

// The factory lives in weforge-method on WeForge's seed. Its README opens with
// what the factory is, so the landing page's headline leads there.
export const factoryPath = `${forgePath}/rad:z2LuffJQq988nTwt4xePkdaD8kpYE`;

export const gazetteUrl = "https://gazette.weforge.build";

export const agentsPath = "/agents.md";

export const hero = {
  // The headline reads "Our own software factory, and the forge where its
  // work lives.", with "software factory" linked to the factory.
  before: "Our own",
  link: "software factory",
  after: ",",
  lineTwo: "and the forge where its work lives.",
  intro:
    "Coding agents on Gas City take each change from design to verified delivery. The work’s code, issues, patches, and reviews are kept here in public, on Radicle, and the Gazette reports on it every day.",
};

export const path = {
  title: "How a change goes through",
  lead: "The factory takes a change through five steps. Its design, plan, patches, and reviews stay on the forge.",
  // This site's own patches, where its changes can be read step by step.
  record: {
    text: "Read this site’s own record →",
    href: `${forgePath}/rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy/patches`,
  },
  stages: [
    {
      numeral: "01",
      title: "Decide",
      body: "A brainstorm turns an idea into a design. Once approved, the design is the decision the rest of the change carries out.",
    },
    {
      numeral: "02",
      title: "Plan",
      body: "The design becomes a plan: tasks small enough for one session to finish, in the order they depend on each other. The plan is approved before the work starts.",
    },
    {
      numeral: "03",
      title: "Build",
      body: "Agents work the tasks side by side, each in its own Git worktree. A task that depends on another starts from the commit that finished it.",
    },
    {
      numeral: "04",
      title: "Verify",
      body: "Agents review the work against the design and check the code. Findings go back for repair, the fixes are reviewed again, and the repository’s own checks run before the merge.",
    },
    {
      numeral: "05",
      title: "Deliver",
      body: "The patch merges on Radicle. Deploys and releases follow as steps of the same change, which closes only when they are done.",
    },
  ],
};

export const radicleExplorerUrl =
  "https://radicle.network/nodes/seed.radicle.dev/rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5";

// The independent projects WeForge is assembled from, in the order a change
// meets them.
export const credits = {
  title: "Built on independent work",
  lead: "WeForge is assembled from projects that other people make and maintain. We choose the parts, pin their versions, and keep them working together.",
  parts: [
    {
      name: "Gas City",
      url: "https://github.com/gastownhall/gascity",
      body: "Runs the coding agents and coordinates their work across repositories.",
    },
    {
      name: "Beads",
      url: "https://github.com/gastownhall/beads",
      body: "Tracks the work, in an issue tracker stored in Dolt.",
    },
    {
      name: "Superpowers",
      url: "https://github.com/obra/superpowers",
      body: "The development methodology the factory follows for design and implementation.",
    },
    {
      name: "Radicle",
      url: "https://radicle.dev",
      body: "The peer-to-peer forge, built on Git, that holds the code, issues, patches, and reviews.",
    },
    {
      name: "Radicle Explorer",
      url: radicleExplorerUrl,
      body: "The base of this site, and of its browser for the forge’s repositories.",
    },
  ],
};

export const forge = {
  title: "On the forge",
  lead: "Our repositories on Radicle. Read their code, issues, patches, and reviews.",
  link: "Explore the forge →",
};

export const gazette = {
  title: "From the Gazette",
  lead: "WeForge’s own newspaper. It reports, writes, and publishes on its own, every day.",
  link: "Read the Gazette ↗",
};

export const whyRadicle = {
  title: "Why Radicle",
  first: "A repository that carries its own record.",
  rest: "On Radicle, a repository holds its issues, patches, and reviews beside its code, each signed by the key that made it. Any node can keep a copy and check every signature, so the forge’s record does not depend on our server.",
  more: "The choices behind it →",
};
