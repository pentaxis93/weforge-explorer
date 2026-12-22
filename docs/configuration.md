# Operator configuration

[examples/config.json](../examples/config.json) targets the public WeForge seed
for demonstration. It is not the production source of truth. Production
authority is supplied by operations at deployment time. All browser
configuration is public data. Do not put credentials or secrets in it.

## Ownership

Application defaults live in [config/default.json](../config/default.json). The
public example lives outside node-config's automatic `config/` discovery
directory. It takes effect only when explicitly supplied.

| Setting | Application default | Public example | Production |
| --- | --- | --- | --- |
| `nodes.homepage` | `node` | `node` | Explicit `node`, supplied by operations at deployment time |
| `preferredSeeds` | Rosa and Iris entries | One WeForge entry | One WeForge entry, supplied by operations at deployment time |
| `nodes.fallbackPublicExplorer` | `https://radicle.network/nodes/$host/$rid$path` | `https://weforge.build/nodes/$host/$rid$path` | WeForge template, supplied by operations at deployment time |
| `supportWebsite` | `https://radicle.zulipchat.com` | `mailto:contact@weforge.build` | Same WeForge address, supplied by operations at deployment time |
| API version, default ports, scheme, pagination, deployment ID | Existing upstream values | Omitted, inherited | Inherited unless separately justified |
| Protocol/help/documentation links | Existing destinations | Unchanged | Not overridden |

## Build configuration

Vite embeds node-config's resolved object as `buildTimeConfig` in the bundle.
node-config combines application defaults with configuration files and
environment overrides at build time.
[config/custom-environment-variables.json](../config/custom-environment-variables.json)
defines the mapped environment variables.

`PREFERRED_SEEDS` accepts a JSON array of objects with `hostname`, `port`, and
`scheme` fields. For example:

```sh
PREFERRED_SEEDS='[{"hostname":"seed.weforge.build","port":443,"scheme":"https"}]' npm run build
```

Use `NODE_CONFIG` to supply a complete deployment configuration document. It
also covers `nodes.homepage`, which has no dedicated environment mapping.
Unspecified settings inherit application defaults. node-config applies the
mapped environment variables after `NODE_CONFIG`. A mapped variable such as
`PREFERRED_SEEDS`, `SUPPORT_WEBSITE`, or `FALLBACK_PUBLIC_EXPLORER` present in
the build environment therefore overrides the same key in a `NODE_CONFIG`
document. Local `config/local*` files and mapped environment variables can
affect a developer build. Production uses a clean archived source and a
controlled container environment.

## Runtime configuration

Set `VITE_RUNTIME_CONFIG=true` at build time to enable runtime configuration.
This injects a synchronous XMLHttpRequest loader into the head of `index.html`.
The loader fetches `/config.json` before the application starts. Without this
build flag, the application uses its bundled configuration. Setting the flag
only when serving an existing build does not enable the loader.

`VITE_STATS_URL` is another build-time setting. It overrides the landing page's
statistics URL, which defaults to `https://weforge.build/stats.json`. To preview
the sample statistics on the landing page, run:

```sh
VITE_STATS_URL=/src/marketing/stats.sample.json npm run start:landing
```

Runtime configuration wins over the bundled configuration after the build.
Objects deep-merge. Arrays replace the bundled arrays. The example's single
`preferredSeeds` entry therefore replaces Rosa and Iris.

A fresh browser follows `preferredSeeds`. An explicit seed selection stored in
the browser takes priority over configured preferences. Supply at least one
preferred seed for a deployment. An empty array falls through to a hardcoded
upstream seed.

If the request throws or the response body is not JSON, the loader warns:

```text
Couldn't load config.json from the server, using built-in fallback config.
```

The bundled configuration stays in use in that case. The loader does not
validate HTTP status or configuration schema. A missing file served as a
non-JSON 404 body or an HTML SPA fallback triggers the same warning because JSON
parsing fails. A JSON response is not rejected just because its HTTP status
indicates an error.

## Local example

Use Node 24 or later and run these commands from the root of a clean checkout.
They build the bundled fallback and runtime file from one local snapshot.

```sh
npm ci
config_snapshot=$(mktemp)
trap 'rm -f -- "$config_snapshot"' EXIT
cp examples/config.json "$config_snapshot"
node --input-type=module -e 'import fs from "node:fs"; JSON.parse(fs.readFileSync(process.argv[1], "utf8"))' "$config_snapshot"
NODE_CONFIG="$(cat "$config_snapshot")" VITE_RUNTIME_CONFIG=true npm run build
cp "$config_snapshot" build/config.json
npm run serve -- --host 127.0.0.1 --port 3001
```

Open http://127.0.0.1:3001/ in a fresh browser to see `seed.weforge.build`. The
runtime document is available at http://127.0.0.1:3001/config.json. Stop the
preview with Ctrl-C when finished.

The file's bytes enter the `NODE_CONFIG` environment value as data. Never inline
the `$host` template into an unquoted shell string. Keep `$host`, `$rid`, and
`$path` literal in the JSON file. Rebuild the artifact after a deployment
configuration change to keep the bundled fallback current.

## Serving and destinations

Serve `/config.json` from the application root before applying the SPA fallback.
Return it as JSON with an `application/json` content type. Use short cache
lifetimes for both `index.html` and `config.json`. Application routes need a
fallback to `index.html` for direct visits and reloads. The
[README](../README.md#requirements-and-running) includes a basic Caddy example.
API, raw file, and Git route handling belongs to the deployment. Explorer
configuration does not set up those routes.

Keep the `nodes.fallbackPublicExplorer` URL template shape for upstream
compatibility. This revision consumes only its origin for share controls. The
repository header shows a Copy link control on the source tab. It copies the
origin plus the repository's source route. From a nested file path it copies the
repository root source route. The header control does not appear on the issues,
patches, or releases tabs. Issue and patch detail pages show their own control.
It copies the origin plus `window.location.pathname`. Query strings and
fragments are not preserved. These controls do not substitute `$host`, `$rid`,
or `$path`. They do not redirect after a seed failure. This Explorer setting is
separate from the Radicle node's `publicExplorer` setting.

`supportWebsite` supplies the support link in error messages and error modals.
WeForge uses `mailto:contact@weforge.build`, the contact address on the
Notice page at `/terms`. A `mailto:` value is shown as the bare address. The application default
stays upstream's community support destination.
