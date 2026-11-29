/**
 * How each package manager runs a package without installing it. Labels match
 * the tab labels that `<Tabs syncKey="package-manager">` remembers.
 */
export const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

/** Where Starlight keeps the chosen tab for `syncKey="package-manager"`. */
export const packageManagerStorageKey = "starlight-synced-tabs__package-manager";

/**
 * `command` run through a package manager's one-off runner, like
 * `pnpm dlx shadcn@latest add @0xui/balance`. shadcn's docs run it on Bun's
 * runtime under bun, so `--bun` is added for it.
 */
export function runWith(manager: PackageManager, command: string) {
  switch (manager) {
    case "npm":
      return `npx ${command}`;
    case "pnpm":
      return `pnpm dlx ${command}`;
    case "yarn":
      return `yarn dlx ${command}`;
    case "bun":
      return `bunx ${command.startsWith("shadcn@") ? "--bun " : ""}${command}`;
  }
}

/** The `shadcn add` arguments for one or more registry items. */
export function shadcnAdd(names: Array<string>) {
  return `shadcn@latest add ${names.map((name) => `@0xui/${name}`).join(" ")}`;
}
