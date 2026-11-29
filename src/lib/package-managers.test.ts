import { describe, expect, test } from "vitest";
import { packageManagers, runWith, shadcnAdd } from "./package-managers";

describe("runWith", () => {
  test("uses each package manager's one-off runner", () => {
    const command = shadcnAdd(["wagmi-config", "wallet-button"]);
    expect(packageManagers.map((manager) => runWith(manager, command))).toEqual([
      "npx shadcn@latest add @0xui/wagmi-config @0xui/wallet-button",
      "pnpm dlx shadcn@latest add @0xui/wagmi-config @0xui/wallet-button",
      "yarn dlx shadcn@latest add @0xui/wagmi-config @0xui/wallet-button",
      "bunx --bun shadcn@latest add @0xui/wagmi-config @0xui/wallet-button",
    ]);
  });

  test("adds --bun only for shadcn", () => {
    expect(runWith("bun", "skills add https://0xui.io")).toBe("bunx skills add https://0xui.io");
  });
});
