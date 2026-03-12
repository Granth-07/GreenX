---
description: Frontend design system enforcement for Agent 1 — TickerClone
---

# Frontend Design Skill — TickerClone Agent 1

## Core Rule
Never hardcode colors or fonts in JSX. Always import from `src/styles/theme.js`.

## Design Tokens (use these Tailwind classes)
| Intent | Tailwind Class | Hex |
|---|---|---|
| Page background | `bg-bg-primary` | `#0A0E17` |
| Cards, panels | `bg-bg-surface` | `#111827` |
| Modals, dropdowns | `bg-bg-elevated` | `#1F2937` |
| Primary text | `text-text-primary` | `#F9FAFB` |
| Secondary text | `text-text-secondary` | `#9CA3AF` |
| Muted text | `text-text-muted` | `#6B7280` |
| Buttons, links | `bg-accent-blue` / `text-accent-blue` | `#3B82F6` |
| Tags, badges | `text-accent-teal` | `#14B8A6` |
| Profit / Up | `text-gain-green` | `#10B981` |
| Loss / Down | `text-loss-red` | `#EF4444` |
| Warnings | `text-warn-amber` | `#F59E0B` |
| Borders | `border-border-color` | `#374151` |

## Typography
- Body text: `font-sans` (Inter)
- Prices/numbers: `font-mono` (JetBrains Mono) — ALWAYS use for prices, percentages, chart axes

## Pre-built Classes (from globals.css)
Use these instead of ad-hoc Tailwind:
- `.card` — standard card container
- `.data-table` — styled table
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-ghost` — buttons
- `.input` — form input
- `.badge`, `.badge-blue`, `.badge-teal`, `.badge-green`, `.badge-red`, `.badge-amber` — badges
- `.skeleton` — loading skeleton
- `.price-up`, `.price-down`, `.price-neutral` — price change text

## Price Display Format
```jsx
<span className={`font-mono ${change_pct >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>
  {change_pct >= 0 ? '▲' : '▼'} {Math.abs(change_pct).toFixed(2)}%
</span>
```

## Component Checklist
- [ ] Uses design tokens only (no hardcoded hex colors)
- [ ] Prices use `font-mono`
- [ ] Loading state shows skeleton
- [ ] Error state shows ErrorState component
- [ ] Empty state shows EmptyState component
- [ ] Numbers use `formatters.js` utilities
- [ ] All interactive elements have unique `id` attributes

## Mock Data First Rule
Check `config.isDemoMode`. If true, import from `../mock_data/` and return as Promise.resolve().
Only switch to live API when endpoint is marked `[READY]` in `docs/API_SPEC.md`.
