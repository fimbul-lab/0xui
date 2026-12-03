import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// lib/ is the layer a Vue, Svelte or Solid port reuses as-is, so nothing in it
// may depend on a UI framework.
const dir = import.meta.dirname;

// wagmi-config.ts is the React app's starter config, installed with
// web3-provider.tsx. A port would bring its own.
const exempt = new Set(["wagmi-config.ts"]);

/** Every module a file loads: `from "x"`, `import "x"` and `import("x")`. */
function specifiers(source: string) {
  const pattern = /(?:from|import)\s*\(?\s*["']([^"']+)["']/g;
  return [...source.matchAll(pattern)].flatMap((match) => match[1] ?? []);
}

/** Whether a module belongs to a UI framework or to this registry's components. */
function isFramework(specifier: string) {
  if (/^@\/(components|hooks)\//.test(specifier) || /^wagmi(\/|$)/.test(specifier)) {
    return true;
  }
  // react, react-dom, lucide-react, @tanstack/react-query, @ui-sdk/react,
  // skullet/react, @wagmi/vue, svelte/store, solid-js and the like.
  return specifier
    .split("/")
    .some((part) => /^@?(react|vue|svelte|solid)(-|$)|-(react|vue|svelte|solid)$/.test(part));
}

describe("lib/", () => {
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter(
    (file) => /\.[jt]sx?$/.test(file) && !file.includes(".test.") && !exempt.has(file),
  );

  it.each(files)("%s imports no framework", (file) => {
    const imports = specifiers(readFileSync(join(dir, file), "utf8"));
    expect(imports.filter(isFramework)).toEqual([]);
  });

  it("has no JSX files", () => {
    expect(files.filter((file) => file.endsWith("x"))).toEqual([]);
  });

  it("recognizes framework imports", () => {
    const source = `
      import { useState } from "react";
      import "svelte/store";
      export { WagmiProvider } from "wagmi";
      const icons = await import("lucide-react");
      import { cn } from "@/lib/utils";
      import { getBalance } from "@wagmi/core";
    `;
    expect(specifiers(source).filter(isFramework)).toEqual([
      "react",
      "svelte/store",
      "wagmi",
      "lucide-react",
    ]);
    expect(
      ["@tanstack/react-query", "@ui-sdk/react", "skullet/react", "@wagmi/vue", "solid-js"].every(
        isFramework,
      ),
    ).toBe(true);
    expect(["viem", "@ui-sdk/core/toast", "skullet", "@/lib/utils"].some(isFramework)).toBe(false);
  });
});
