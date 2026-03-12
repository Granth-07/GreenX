# DESIGN_SYSTEM.md — TickerClone

Agent 1 enforces all tokens below. **Never hardcode colors in JSX.**
Import everything from `frontend/src/styles/theme.js`.

---

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `bgPrimary` | `#0A0E17` | Main page background |
| `bgSurface` | `#111827` | Cards, panels, sidebars |
| `bgElevated` | `#1F2937` | Modals, dropdowns, tooltips |
| `textPrimary` | `#F9FAFB` | Headings, primary text |
| `textSecondary` | `#9CA3AF` | Labels, secondary text |
| `textMuted` | `#6B7280` | Placeholders, captions |
| `accentBlue` | `#3B82F6` | Primary buttons, active states, links |
| `accentTeal` | `#14B8A6` | Tags, secondary highlights, badges |
| `gainGreen` | `#10B981` | Profit values, price up, positive % |
| `lossRed` | `#EF4444` | Loss values, price down, negative % |
| `warnAmber` | `#F59E0B` | Warnings, cautions, red flag indicators |
| `border` | `#374151` | All border/divider colors |

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `fontSans` | `Inter` | All body text, headings, UI labels |
| `fontMono` | `JetBrains Mono` | Prices, chart axes, ticker symbols |

## Spacing Scale (Tailwind defaults — do not override)
`4px / 8px / 12px / 16px / 24px / 32px / 48px / 64px`

## Border Radius
- Cards: `rounded-xl` (12px)
- Buttons: `rounded-lg` (8px)
- Badges/Chips: `rounded-full`
- Inputs: `rounded-md` (6px)

## Shadows
- Card: `shadow-md` with `bg-surface`
- Modal: `shadow-2xl` with backdrop blur
- Dropdown: `shadow-xl`

## Component Rules

### Buttons
- Primary: `bg-accentBlue text-white hover:bg-blue-400`
- Secondary: `bg-bgElevated text-textPrimary border border-border`
- Danger: `bg-lossRed text-white`
- All: `transition-colors duration-150`

### Tables
- Header: `bg-bgSurface text-textSecondary text-xs uppercase tracking-wider`
- Row hover: `hover:bg-bgElevated transition-colors`
- Alternating rows: not used (prefer hover)

### Price Display
- Always use `fontMono` for prices
- Positive change: `text-gainGreen`
- Negative change: `text-lossRed`
- Include `▲` and `▼` with color

### Skeleton Loaders
- Background: `bg-bgElevated animate-pulse rounded`
- Match approximate dimensions of target element

### Responsive Breakpoints (Tailwind)
- Mobile: `< 640px` — stack everything
- Tablet: `640px–1024px` — side panel collapses
- Desktop: `> 1024px` — full layout with sidebar

---

## Icon Library
Use `lucide-react` exclusively. No other icon library.

## Chart Libraries
- **Price / time-series charts:** TradingView Lightweight Charts
- **Fundamentals / bar / pie:** Recharts

## Charts Styling Rules
- Background: `bgPrimary`
- Grid lines: `border` color at 30% opacity
- Axis labels: `textMuted`, `fontMono`, `10px`
- Tooltip background: `bgElevated`
- Gain line color: `gainGreen`
- Loss line color: `lossRed`
- Volume bars: `accentBlue` at 50% opacity
