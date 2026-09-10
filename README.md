# WeForge Explorer

WeForge Explorer is a customization of Radicle Explorer, the web interface for browsing Radicle repositories, issues, and patches.
It fronts the [WeForge seed](https://seed.weforge.build) and is read-only.

## Upstream

WeForge tracks Radicle Explorer with a small set of changes.
Upstream's RID is `rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5`.
The [canonical source](https://seed.radicle.dev/z4V1sjrXqjvFdnCUbxPFqd5p4DtH5.git) is on Radicle, with a [GitHub mirror](https://github.com/radicle-dev/radicle-explorer) as a fallback.
See [upstream provenance and updates](docs/upstream.md) for imported revisions.

## Requirements and running

Use Node 24 or later (see [.nvmrc](.nvmrc)) and npm.
From the repository root:

```sh
npm ci
npm start
```

The development server answers at http://localhost:3000 and uses the seeds in [config/default.json](config/default.json); the live service selects the WeForge seed through runtime configuration.
To write a static bundle to `build/`:

```sh
npm run build
```

This single-page application needs a rewrite rule that serves `index.html` for application routes.
For example, with Caddy:

```caddyfile
example.com {
    root * /path/to/weforge-explorer/build
    try_files {path} /index.html
    file_server
}
```

## Checks

Run checks locally from a clean checkout at the repository root:

```sh
scripts/weforge-check
```

The script runs these commands in order and stops at the first failure:

```sh
npm ci
npm run check
npm run test:unit
npm run build
```

## Configuration

Defaults live in [config/default.json](config/default.json) and environment overrides in [config/custom-environment-variables.json](config/custom-environment-variables.json); the runtime `config.json` mechanism, described in the [upstream README at the imported revision](https://github.com/radicle-dev/radicle-explorer/blob/fb11e4d9c2c758468b9dca5c615f2392fb011c6e/README.md#run-time-configuration), is how the live service selects the WeForge seed.
Production configuration, credentials, and service management live in a separate private operations repository.

## Contributing

Submit Radicle patches against the WeForge repository.
Follow [CONTRIBUTING.md](CONTRIBUTING.md) for code conventions and run the checks first.

## Updating from upstream

Fetch upstream and merge it on an update branch.
Use merges for updates; never rebase published WeForge history.
Run the checks and record the import date and revision.
See [the upstream update procedure](docs/upstream.md).

## License

GPL-3.0, as upstream. See [LICENSE](LICENSE).
The Rust crates under `crates/` are MIT OR Apache-2.0 as upstream; see `crates/radicle-httpd/LICENSE-MIT` and `crates/radicle-httpd/LICENSE-APACHE`.
Modified by WeForge starting 2026-09-10.
Upstream copyright notices are kept.
Bundled fonts and assets remain as shipped by upstream.
