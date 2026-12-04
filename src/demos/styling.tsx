import { useState } from "react";
import { ConnectWallet } from "@/components/connect-wallet";
import { CopyButton } from "@/components/copy-button";
import { SegmentedControl, SegmentedControlItem } from "@/components/primitives/segmented-control";
import { Swap } from "@/components/swap";
import { cn } from "@/lib/utils";
import { demo } from "./demo";
import { demoPrices } from "./prices";
import { defaultTheme, stylingThemes } from "./styling-themes";
import { getQuote } from "./swap";
import { demoEth, demoUsdc, useDemoTokens } from "./tokens";

// Every theme at once: each is scoped to its own class, so only the active
// one applies. Unlayered, so it wins over Tailwind's utilities.
const allThemesCss = stylingThemes.map((theme) => theme.css).join("\n\n");

/**
 * One Swap, many looks. Switching theme swaps a class on the stage, so the
 * Swap keeps its state: type an amount, then flip through the themes.
 */
export const Themes = demo(function StylingDemo() {
  const { tokens } = useDemoTokens();
  const [themeId, setThemeId] = useState(defaultTheme.id);
  const theme = stylingThemes.find((t) => t.id === themeId) ?? defaultTheme;
  const lines = theme.css ? theme.css.split("\n").length : 0;

  return (
    <div className="flex w-full flex-col gap-3">
      <style>{allThemesCss}</style>

      <SegmentedControl
        aria-label="Theme"
        value={themeId}
        onValueChange={(next) => next !== null && setThemeId(next)}
        className="w-full flex-wrap justify-center sm:w-fit sm:self-center"
      >
        {stylingThemes.map((t) => (
          <SegmentedControlItem key={t.id} value={t.id} className="min-h-8 px-3 text-[0.8125rem]">
            {t.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>

      <div
        data-styling-stage
        className={cn(
          `theme-${theme.id}`,
          "relative isolate flex min-h-[34rem] flex-col items-center justify-center gap-3 overflow-hidden rounded-[0.625rem] border border-(--docs-line) px-3 py-10 sm:px-4",
        )}
      >
        <Swap
          tokens={tokens}
          defaultSellToken={demoEth}
          defaultBuyToken={demoUsdc}
          getQuote={getQuote}
          popular={["ETH", "USDC", "WBTC"]}
          prices={demoPrices}
        />
        <ConnectWallet variant="link" size="sm">
          Connect the Demo Wallet to use it
        </ConnectWallet>
      </div>

      <p aria-live="polite" className="text-center text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{theme.label}.</span> {theme.blurb}{" "}
        {lines > 0 && (
          <span className="tabular-nums">{lines} lines of CSS, no component edits.</span>
        )}
      </p>

      {theme.css && (
        <div className="relative overflow-hidden rounded-[0.625rem] border border-(--docs-line) bg-(--docs-code-bg)">
          <div className="flex items-center justify-between border-b border-(--docs-line) py-1 pr-1 pl-4">
            <span className="font-mono text-xs text-muted-foreground">globals.css</span>
            <CopyButton value={theme.css} label={`Copy the ${theme.label} theme CSS`} />
          </div>
          <pre
            // Scrolls on its own, so it needs to be reachable by keyboard.
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            aria-label={`${theme.label} theme CSS`}
            className="max-h-[22rem] overflow-auto px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.7] text-(--sl-color-gray-2) outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <code>{theme.css}</code>
          </pre>
        </div>
      )}
    </div>
  );
});
