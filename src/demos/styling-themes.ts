/**
 * Themes for the styling showcase (src/demos/styling.tsx). Each one is plain
 * CSS scoped to `.theme-<id>`: shadcn's CSS variables, plus `data-slot`
 * selectors for the parts. No component is edited.
 *
 * The CSS is shown on the page as written here, so keep it readable: it is
 * what someone would paste into their own `globals.css`, on `:root` or a
 * wrapper. It is injected unlayered, so it wins over Tailwind's utilities,
 * the same as a rule written outside a layer in an app.
 *
 * Fixed `position` children (like a dialog backdrop) must not end up inside an
 * element with `transform`, `filter` or `backdrop-filter`: those trap them.
 * Put such effects on a pseudo-element instead, as the glass theme does.
 */

export type StylingTheme = {
  id: string;
  label: string;
  /** One line under the stage. */
  blurb: string;
  css: string;
};

const unicorn = String.raw`.theme-unicorn {
  --background: #ffffff;
  --foreground: #222222;
  --card: #ffffff;
  --popover: #ffffff;
  --popover-foreground: #222222;
  --primary: #c026d3;
  --primary-foreground: #ffffff;
  --secondary: #f9f9f9;
  --muted: #f5f5f5;
  --muted-foreground: #6b6b6b;
  --accent: #fef4ff;
  --border: #f1f1f1;
  --input: #e5e5e5;
  --ring: #fc72ff;
  --radius: 1rem;
  color-scheme: light;
  background: radial-gradient(60% 50% at 50% 0%, #fef4ff, #ffffff);
  color: var(--foreground);
}

.theme-unicorn [data-slot="swap"] {
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 1.5rem;
  background: var(--background);
  box-shadow: 0 0 40px 0 rgb(252 114 255 / 0.12);
}

.theme-unicorn [data-slot="swap"] > h3 {
  padding: 0.25rem 0.5rem 0;
  font-weight: 500;
}

.theme-unicorn [data-slot="token-input"] {
  border-color: transparent;
  border-radius: 1.25rem;
  background: var(--secondary);
}

.theme-unicorn [data-slot="token-input"]:focus-within {
  border-color: var(--border);
  background: var(--background);
}

.theme-unicorn [aria-haspopup="dialog"] {
  border: 1px solid var(--border);
  background: var(--background);
  box-shadow: 0 0 10px 0 rgb(34 34 34 / 0.04);
  font-weight: 600;
}

.theme-unicorn [aria-label="Switch tokens"] {
  border-color: var(--background);
  border-radius: 0.875rem;
  background: var(--secondary);
}

.theme-unicorn [data-slot="transaction-button"] > [data-slot="button"] {
  height: 3.5rem;
  border-radius: 1.25rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.theme-unicorn [data-slot="dialog-content"] {
  border-radius: 1.25rem;
  box-shadow: 0 8px 40px rgb(0 0 0 / 0.08);
}`;

const syrup = String.raw`.theme-syrup {
  --background: #ffffff;
  --foreground: #280d5f;
  --card: #ffffff;
  --popover: #ffffff;
  --popover-foreground: #280d5f;
  --primary: #7645d9;
  --primary-foreground: #ffffff;
  --secondary: #eeeaf4;
  --secondary-foreground: #7645d9;
  --muted: #eeeaf4;
  --muted-foreground: #6a5f9c;
  --accent: #eeeaf4;
  --border: #e7e3eb;
  --input: #d7caec;
  --ring: #7645d9;
  --destructive: #ed4b9e;
  --radius: 1rem;
  color-scheme: light;
  font-family: ui-rounded, "SF Pro Rounded", var(--font-geist), sans-serif;
  background: linear-gradient(140deg, #e5fdff, #f3efff);
  color: var(--foreground);
}

.theme-syrup [data-slot="swap"] {
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-bottom-width: 2px;
  border-radius: 2rem;
  background: var(--background);
}

.theme-syrup [data-slot="swap"] > h3 {
  text-align: center;
  font-size: 1.25rem;
  font-weight: 700;
}

.theme-syrup [data-slot="token-input"] {
  border: 0;
  border-radius: 1rem;
  background: var(--muted);
  box-shadow: inset 0 2px 2px -1px rgb(74 74 104 / 0.1);
}

.theme-syrup [data-slot="token-input"] label {
  color: var(--secondary-foreground);
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.theme-syrup [data-slot="button"] {
  font-weight: 700;
}

/* Teal is for the big actions. On white it is too light for text, so links
   and Max use the purple primary. */
.theme-syrup [aria-label="Switch tokens"] {
  border-color: var(--background);
  border-radius: 9999px;
  background: #1fc7d4;
  color: #280d5f;
}

.theme-syrup [data-slot="transaction-button"] > [data-slot="button"] {
  height: 3rem;
  border-radius: 1rem;
  background: #1fc7d4;
  color: #280d5f;
  font-size: 1rem;
  box-shadow: inset 0 -1px 0 0 rgb(14 14 44 / 0.4);
}

.theme-syrup [data-slot="transaction-button"] > [data-slot="button"]:active {
  translate: 0 1px;
  box-shadow: none;
}

.theme-syrup [data-slot="dialog-content"] {
  border: 1px solid var(--border);
  border-radius: 2rem;
}`;

const bevelUp =
  "inset -1px -1px #0a0a0a, inset 1px 1px #ffffff, inset -2px -2px #808080, inset 2px 2px #dfdfdf";
const bevelDown =
  "inset -1px -1px #ffffff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080";

const retro = String.raw`.theme-retro {
  --background: #c0c0c0;
  --foreground: #000000;
  --card: #c0c0c0;
  --popover: #c0c0c0;
  --popover-foreground: #000000;
  --primary: #000080;
  --primary-foreground: #ffffff;
  --secondary: #c0c0c0;
  --muted: #c0c0c0;
  --muted-foreground: #404040;
  --accent: #000080;
  --accent-foreground: #ffffff;
  --border: #808080;
  --input: #ffffff;
  --ring: #000000;
  --destructive: #c00000;
  --radius: 0;
  color-scheme: light;
  font-family: Tahoma, Verdana, "Segoe UI", sans-serif;
  background: #008080;
  color: var(--foreground);
}

.theme-retro * {
  border-radius: 0;
}

/* A window: raised grey frame, blue title bar. */
.theme-retro [data-slot="swap"],
.theme-retro [data-slot="dialog-content"] {
  background: var(--background);
  box-shadow: ${bevelUp};
}

.theme-retro [data-slot="swap"] {
  padding: 3px 10px 12px;
}

.theme-retro [data-slot="swap"] > h3 {
  margin-inline: -7px;
}

.theme-retro [data-slot="swap"] > h3,
.theme-retro [data-slot="dialog-title"] {
  display: flex;
  justify-content: space-between;
  padding: 3px 4px 3px 6px;
  background: linear-gradient(90deg, #000080, #1084d0);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
}

.theme-retro [data-slot="swap"] > h3::after {
  content: "_ □ ×";
  letter-spacing: 0.35em;
}

.theme-retro [data-slot="dialog-title"] {
  margin: -13px -13px 0;
}

/* Fields are sunk into the page. */
.theme-retro [data-slot="token-input"],
.theme-retro :has(> [data-slot="command-input"]) {
  border: 0;
  background: var(--input);
  box-shadow: ${bevelDown};
}

/* Buttons stick out, and press in. The rate line stays text. */
.theme-retro [data-slot="button"]:not([aria-label^="Invert rate"]) {
  border: 0;
  background: var(--background);
  color: var(--foreground);
  box-shadow: ${bevelUp};
}

.theme-retro [data-slot="button"]:not([aria-label^="Invert rate"]):active {
  translate: 1px 1px;
  box-shadow: ${bevelDown};
}

.theme-retro [data-slot="button"]:focus-visible {
  outline: 1px dotted #000000;
  outline-offset: -5px;
}

.theme-retro [data-slot="transaction-button"] > [data-slot="button"] {
  font-weight: 700;
}

.theme-retro [data-slot="command-item"][data-highlighted],
.theme-retro [data-slot="command-item"][data-highlighted] * {
  background: var(--primary);
  color: var(--primary-foreground);
}`;

const perp = String.raw`.theme-perp {
  --background: #0f1a1f;
  --foreground: #f6fefd;
  --card: #0f1a1f;
  --popover: #1b2429;
  --popover-foreground: #f6fefd;
  --primary: #50d2c1;
  --primary-foreground: #04060c;
  --secondary: #273035;
  --secondary-foreground: #f6fefd;
  --muted: #1b2429;
  --muted-foreground: #949e9c;
  --accent: #273035;
  --accent-foreground: #f6fefd;
  --border: #273035;
  --input: #303d43;
  --ring: #50d2c1;
  --destructive: #ed7088;
  --radius: 0.375rem;
  color-scheme: dark;
  background: #04060c;
  color: var(--foreground);
}

.theme-perp [data-slot="swap"] {
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background: var(--background);
}

.theme-perp [data-slot="swap"] > h3 {
  font-size: 0.875rem;
  font-weight: 500;
}

.theme-perp [data-slot="token-input"] {
  gap: 0.25rem;
  padding: 0.75rem;
  border-color: var(--border);
  border-radius: 0.375rem;
  background: transparent;
}

.theme-perp [data-slot="token-input"] label {
  font-size: 0.75rem;
}

.theme-perp [data-slot="amount-input"] input {
  font-family: var(--font-geist-mono), monospace;
  font-size: 1.5rem;
}

.theme-perp [aria-haspopup="dialog"] {
  height: 2rem;
  border-radius: 0.375rem;
}

.theme-perp [aria-label="Switch tokens"] {
  border-width: 2px;
  border-color: var(--background);
  border-radius: 0.375rem;
}

.theme-perp [data-slot="transaction-button"] > [data-slot="button"] {
  height: 2.5rem;
  border-radius: 0.375rem;
}

.theme-perp [data-slot="dialog-content"] {
  border: 1px solid var(--border);
  border-radius: 0.5rem;
}`;

const pixelEdge = (color: string) =>
  `0 -4px 0 0 ${color}, 0 4px 0 0 ${color}, -4px 0 0 0 ${color}, 4px 0 0 0 ${color}`;

const pixel = String.raw`.theme-pixel {
  --background: #1a1c2c;
  --foreground: #f4f4f4;
  --card: #29366f;
  --popover: #1a1c2c;
  --popover-foreground: #f4f4f4;
  --primary: #a7f070;
  --primary-foreground: #1a1c2c;
  --secondary: #333c57;
  --secondary-foreground: #f4f4f4;
  --muted: #333c57;
  --muted-foreground: #94b0c2;
  --accent: #3b5dc9;
  --accent-foreground: #f4f4f4;
  --border: #f4f4f4;
  --input: #566c86;
  --ring: #ffcd75;
  --destructive: #ef7d57;
  --radius: 0;
  color-scheme: dark;
  font-family: var(--font-pixel), monospace;
  /* A dithered floor. */
  background:
    conic-gradient(#20233a 25%, transparent 0 50%, #20233a 0 75%, transparent 0) 0 0 / 8px 8px,
    #1a1c2c;
  color: var(--foreground);
}

.theme-pixel * {
  border-radius: 0;
}

.theme-pixel img {
  image-rendering: pixelated;
}

/* Square corners cut off: four hard shadows instead of a border. */
.theme-pixel [data-slot="swap"] {
  margin: 8px;
  padding: 1.25rem;
  background: var(--card);
  box-shadow: ${pixelEdge("#f4f4f4")}, 8px 8px 0 4px #000000;
}

.theme-pixel [data-slot="swap"] > h3 {
  color: #ffcd75;
  font-size: 1.25rem;
  text-shadow: 3px 3px 0 #5d275d;
}

.theme-pixel [data-slot="swap"] > h3::after {
  content: "_";
  animation: pixel-blink 1s steps(1) infinite;
}

.theme-pixel [data-slot="token-input"] {
  margin: 4px;
  border: 0;
  background: var(--background);
  box-shadow: ${pixelEdge("#94b0c2")};
}

.theme-pixel [data-slot="token-input"]:focus-within {
  box-shadow: ${pixelEdge("#ffcd75")};
}

.theme-pixel [data-slot="amount-input"] input {
  font-size: 1.5rem;
}

/* Pixel letters run wide: let the rate line wrap. */
.theme-pixel [data-slot="swap"] > [aria-live] {
  flex-wrap: wrap;
  font-size: 0.75rem;
}

.theme-pixel [data-slot="button"] {
  border: 0;
  font-weight: 400;
  text-transform: uppercase;
}

.theme-pixel [aria-haspopup="dialog"] {
  background: var(--secondary);
  box-shadow: ${pixelEdge("#566c86")};
}

.theme-pixel [aria-label="Switch tokens"] {
  background: #ffcd75;
  color: #1a1c2c;
  box-shadow: ${pixelEdge("#1a1c2c")};
}

.theme-pixel [data-slot="transaction-button"] > [data-slot="button"] {
  height: 3rem;
  box-shadow: ${pixelEdge("#1a1c2c")}, inset 0 -4px 0 #38b764;
}

.theme-pixel [data-slot="transaction-button"] > [data-slot="button"]:active {
  translate: 0 2px;
  box-shadow: ${pixelEdge("#1a1c2c")}, inset 0 4px 0 #38b764;
}

.theme-pixel [data-slot="dialog-content"] {
  box-shadow: ${pixelEdge("#f4f4f4")}, 8px 8px 0 4px #000000;
}

@keyframes pixel-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-pixel [data-slot="swap"] > h3::after {
    animation: none;
  }
}`;

const brutal = String.raw`.theme-brutal {
  --background: #ffffff;
  --foreground: #000000;
  --card: #ffffff;
  --popover: #ffffff;
  --popover-foreground: #000000;
  --primary: #ffd23f;
  --primary-foreground: #000000;
  --secondary: #ffffff;
  --secondary-foreground: #000000;
  --muted: #ffffff;
  --muted-foreground: #000000;
  --accent: #b8ff9f;
  --accent-foreground: #000000;
  --border: #000000;
  --input: #000000;
  --ring: #000000;
  --radius: 0;
  color-scheme: light;
  font-family: var(--font-geist-mono), monospace;
  background:
    radial-gradient(#000000 1px, transparent 1px) 0 0 / 18px 18px,
    #fffbeb;
  color: var(--foreground);
}

.theme-brutal * {
  border-radius: 0;
}

.theme-brutal [data-slot="swap"] {
  padding: 1.25rem;
  border: 3px solid #000000;
  background: var(--background);
  box-shadow: 10px 10px 0 #000000;
}

.theme-brutal [data-slot="swap"] > h3 {
  align-self: flex-start;
  padding: 0 0.5rem;
  background: #ff90e8;
  font-size: 1.75rem;
  font-weight: 900;
  text-transform: uppercase;
  rotate: -2deg;
}

.theme-brutal [data-slot="token-input"] {
  border: 3px solid #000000;
  background: #a3e4ff;
  box-shadow: 5px 5px 0 #000000;
}

.theme-brutal [data-slot="token-input"]:last-of-type {
  background: #b8ff9f;
}

.theme-brutal [data-slot="token-input"] label {
  font-weight: 800;
  text-transform: uppercase;
}

.theme-brutal [data-slot="button"]:not([aria-label^="Invert rate"]) {
  border: 3px solid #000000;
  background: var(--background);
  color: #000000;
  font-weight: 800;
  text-transform: uppercase;
  box-shadow: 3px 3px 0 #000000;
  transition: translate 80ms, box-shadow 80ms;
}

.theme-brutal [data-slot="button"]:not([aria-label^="Invert rate"]):hover {
  translate: -2px -2px;
  box-shadow: 5px 5px 0 #000000;
}

.theme-brutal [data-slot="button"]:not([aria-label^="Invert rate"]):active {
  translate: 3px 3px;
  box-shadow: none;
}

.theme-brutal [data-slot="transaction-button"] > [data-slot="button"] {
  height: 3.25rem;
  background: var(--primary);
  font-size: 1.125rem;
}

.theme-brutal [data-slot="dialog-content"] {
  border: 3px solid #000000;
  box-shadow: 10px 10px 0 #000000;
}

.theme-brutal [data-slot="command-item"][data-highlighted] {
  background: var(--accent);
  outline: 2px solid #000000;
}`;

const glass = String.raw`.theme-glass {
  --background: rgb(255 255 255 / 0.06);
  --foreground: #ffffff;
  --card: rgb(255 255 255 / 0.08);
  --popover: rgb(24 18 54 / 0.72);
  --popover-foreground: #ffffff;
  --primary: #ffffff;
  --primary-foreground: #160f3a;
  --secondary: rgb(255 255 255 / 0.12);
  --secondary-foreground: #ffffff;
  --muted: rgb(255 255 255 / 0.1);
  --muted-foreground: rgb(255 255 255 / 0.72);
  --accent: rgb(255 255 255 / 0.16);
  --accent-foreground: #ffffff;
  --border: rgb(255 255 255 / 0.18);
  --input: rgb(255 255 255 / 0.22);
  --ring: rgb(255 255 255 / 0.7);
  --radius: 1.25rem;
  color-scheme: dark;
  /* The aurora behind the glass. */
  background:
    radial-gradient(40% 50% at 20% 25%, #ff5ccf 0%, transparent 70%),
    radial-gradient(45% 55% at 85% 30%, #5b6cff 0%, transparent 70%),
    radial-gradient(50% 50% at 50% 100%, #00d1c1 0%, transparent 70%),
    #120b2e;
  background-size: 140% 140%;
  animation: glass-drift 18s ease-in-out infinite alternate;
  color: var(--foreground);
}

/* Blur on a pseudo-element: on the card itself it would trap the dialog's
   fixed backdrop inside the card. */
.theme-glass [data-slot="swap"] {
  position: relative;
  isolation: isolate;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: 1.75rem;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.25),
    0 24px 60px rgb(0 0 0 / 0.35);
}

.theme-glass [data-slot="swap"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--card);
  backdrop-filter: blur(24px) saturate(160%);
}

.theme-glass [data-slot="token-input"] {
  border-color: rgb(255 255 255 / 0.12);
  border-radius: 1.25rem;
  background: var(--background);
}

.theme-glass [aria-haspopup="dialog"] {
  border-color: var(--border);
  background: var(--secondary);
}

.theme-glass [aria-label="Switch tokens"] {
  border-color: transparent;
  background: rgb(255 255 255 / 0.18);
  backdrop-filter: blur(12px);
}

.theme-glass [data-slot="transaction-button"] > [data-slot="button"] {
  height: 3.25rem;
  border-radius: 1.25rem;
  background: linear-gradient(120deg, #ffd1f3, #c9c3ff 50%, #b5f5ff);
  font-size: 1rem;
  font-weight: 600;
}

.theme-glass [data-slot="dialog-content"] {
  border: 1px solid var(--border);
  border-radius: 1.5rem;
  backdrop-filter: blur(30px) saturate(160%);
}

@keyframes glass-drift {
  to {
    background-position: 100% 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-glass {
    animation: none;
  }
}`;

const terminal = String.raw`.theme-terminal {
  --background: #050a05;
  --foreground: #33ff66;
  --card: #050a05;
  --popover: #071207;
  --popover-foreground: #33ff66;
  --primary: #33ff66;
  --primary-foreground: #031103;
  --secondary: #0b1f0b;
  --secondary-foreground: #33ff66;
  --muted: #0b1f0b;
  --muted-foreground: #1fae45;
  --accent: #0f2e12;
  --accent-foreground: #33ff66;
  --border: #1a7a2e;
  --input: #1a7a2e;
  --ring: #33ff66;
  --destructive: #ff5f56;
  --radius: 0;
  color-scheme: dark;
  position: relative;
  font-family: var(--font-geist-mono), monospace;
  background: radial-gradient(ellipse at center, #0a1a0a 0%, #020402 100%);
  color: var(--foreground);
  text-shadow: 0 0 6px rgb(51 255 102 / 0.55);
}

/* Scanlines over everything. */
.theme-terminal::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, rgb(0 0 0 / 0.28) 0 1px, transparent 1px 3px);
}

.theme-terminal * {
  border-radius: 0;
}

.theme-terminal [data-slot="swap"] {
  padding: 1rem;
  border: 1px solid var(--border);
}

.theme-terminal [data-slot="swap"] > h3::before {
  content: "$ ";
  color: var(--muted-foreground);
}

.theme-terminal [data-slot="swap"] > h3::after {
  content: "█";
  margin-left: 0.25rem;
  animation: terminal-blink 1.1s steps(1) infinite;
}

.theme-terminal [data-slot="token-input"] {
  border: 1px dashed var(--border);
  background: transparent;
}

.theme-terminal [data-slot="token-input"] label::before {
  content: "> ";
}

/* Logos go phosphor green too. */
.theme-terminal [aria-haspopup="dialog"] > span,
.theme-terminal [data-slot="avatar"] {
  filter: grayscale(1) sepia(1) hue-rotate(70deg) saturate(5) brightness(0.9);
}

.theme-terminal [data-slot="button"]:not([aria-label^="Invert rate"]) {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
  text-transform: lowercase;
}

.theme-terminal [data-slot="button"]:not([aria-label^="Invert rate"]):hover {
  background: var(--primary);
  color: var(--primary-foreground);
  text-shadow: none;
}

.theme-terminal [data-slot="transaction-button"] > [data-slot="button"]::before {
  content: "[ ";
}

.theme-terminal [data-slot="transaction-button"] > [data-slot="button"]::after {
  content: " ]";
}

.theme-terminal [data-slot="dialog-content"] {
  border: 1px solid var(--border);
}

@keyframes terminal-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-terminal [data-slot="swap"] > h3::after {
    animation: none;
  }
}`;

export const defaultTheme: StylingTheme = {
  id: "default",
  label: "Default",
  blurb: "What you get out of the box: shadcn's variables, nothing else.",
  css: "",
};

export const stylingThemes: Array<StylingTheme> = [
  defaultTheme,
  {
    id: "unicorn",
    label: "Unicorn",
    blurb: "A nod to Uniswap: soft grey panels, pink, big round corners.",
    css: unicorn,
  },
  {
    id: "syrup",
    label: "Syrup",
    blurb: "A nod to PancakeSwap: pastel gradient, teal, chunky buttons.",
    css: syrup,
  },
  {
    id: "retro",
    label: "Retro",
    blurb: "A nod to Curve: a Windows 95 window, bevels and all.",
    css: retro,
  },
  {
    id: "perp",
    label: "Perp",
    blurb: "A nod to Hyperliquid: dense, dark, mint, built for traders.",
    css: perp,
  },
  {
    id: "pixel",
    label: "Pixel",
    blurb: "8-bit: a pixel font, notched corners and hard drop shadows.",
    css: pixel,
  },
  {
    id: "brutal",
    label: "Brutal",
    blurb: "Neo-brutalist: thick outlines, offset shadows, loud fills.",
    css: brutal,
  },
  {
    id: "glass",
    label: "Glass",
    blurb: "Frosted glass over a drifting aurora.",
    css: glass,
  },
  {
    id: "terminal",
    label: "Terminal",
    blurb: "Green phosphor on black, with scanlines and a blinking cursor.",
    css: terminal,
  },
];
