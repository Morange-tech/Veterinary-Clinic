# Clinic Dashboard Design System

## 1. Style Direction

Modern, clean, professional healthcare dashboard. Use soft, trustworthy surfaces with confident accent colors. Avoid overly bright gradients in the main content area; keep the sidebar/topbar subtle and let the data cards breathe.

## 2. Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `emerald-600` | Primary actions, active states, success accents |
| `--primary-light` | `emerald-50` | Hover backgrounds, subtle highlights |
| `--primary-dark` | `emerald-700` | Hover states for primary buttons |
| `--secondary` | `slate-600` | Secondary text, neutral icons |
| `--background` | `slate-50` | Page background |
| `--surface` | `white` | Cards, modals, dropdowns |
| `--border` | `slate-100` / `slate-200` | Card borders, dividers |
| `--text-primary` | `slate-900` | Headings, important labels |
| `--text-secondary` | `slate-500` | Descriptions, captions, placeholders |
| `--danger` | `red-500` / `red-50` | Logout, delete, errors |
| `--warning` | `amber-500` / `amber-50` | Pending, low stock warnings |
| `--info` | `blue-500` / `blue-50` | Completed, info states |
| `--success` | `emerald-500` / `emerald-50` | Approved, success |

## 3. Typography

- Headings: `font-bold`, `text-slate-900`
- Page title: `text-3xl font-bold tracking-tight`
- Section title: `text-lg font-semibold`
- Body: `text-sm` or `text-base` `text-slate-600`
- Labels: `text-xs font-medium uppercase tracking-wider text-slate-500`

## 4. Spacing

- Page padding: `p-6 lg:p-8`
- Card padding: `p-6`
- Card gap: `gap-6`
- Section gap: `space-y-6`
- Inner item gap: `gap-4`

## 5. Components

### Card
```
bg-white rounded-2xl border border-slate-100 shadow-sm
hover:shadow-md hover:border-slate-200 transition-all duration-200
```

### Primary Button
```
bg-emerald-600 hover:bg-emerald-700 text-white font-medium
px-4 py-2.5 rounded-xl shadow-sm shadow-emerald-200
active:scale-[0.98] transition-all duration-200
```

### Secondary Button
```
bg-white border border-slate-200 text-slate-700 hover:bg-slate-50
px-4 py-2.5 rounded-xl font-medium transition-all duration-200
```

### Input / Select
```
bg-white border border-slate-200 rounded-xl px-4 py-3
focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500
placeholder:text-slate-400
```

### Status Badge
```
px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5
```

## 6. Layout

- Sidebar: fixed left, `w-64`, white surface with subtle right border, collapsible on mobile
- Topbar: fixed top on desktop, white surface, border-bottom
- Main content: `lg:ml-64`, `min-h-screen`, `bg-slate-50`

## 7. Accessibility

- All interactive elements must have focus rings
- Sufficient color contrast (4.5:1 minimum)
- Icons accompanied by text labels where possible
- Status badges use both color and text
