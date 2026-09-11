import { execFileSync } from "node:child_process";
import { expect, test } from "vitest";

test("PREFERRED_SEEDS replaces the application seed pool", () => {
  const seeds = [{ hostname: "seed.example.test", port: 443, scheme: "https" }];
  const output = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      'import config from "config"; process.stdout.write(JSON.stringify(config.util.toObject().preferredSeeds));',
    ],
    {
      cwd: process.cwd(),
      env: {
        ...process.env,
        ["NODE_CONFIG"]: "{}",
        ["NODE_CONFIG_DIR"]: `${process.cwd()}/config`,
        ["NODE_CONFIG_ENV"]: "test",
        ["PREFERRED_SEEDS"]: JSON.stringify(seeds),
      },
      encoding: "utf8",
    },
  );
  expect(JSON.parse(output)).toEqual(seeds);
});
