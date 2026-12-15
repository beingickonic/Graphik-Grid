# Design System Specification — Muriithi Derrick Portfolio

## Aesthetic Direction: Technical Editorial
Clean, modern, high-whitespace editorial layout paired with crisp technical monospace metadata. Graphic design craft and frontend engineering are presented as one unified discipline.

---

## Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `canvas` | `#F8F6F2` | Primary page background (warm off-white) |
| `surface` | `#FFFFFF` | Cards, panels, inputs, overlay surfaces |
| `muted` | `#F1EFEA` | Tech/category tags, code panels, secondary hover fills |
| `ink` | `#111111` | Primary text, headings, dark accent sections |
| `ink-secondary` | `#666666` | Metadata, descriptions, secondary copy, section labels |
| `hairline` | `#E5E2DA` | 1px borders across cards, dividers, inputs, and tags |
| `cobalt` | `#2F5BFF` | Primary accent, primary buttons, links, active availability dot |
| `cobalt-hover` | `#1A44E6` | Hover/active state for cobalt actions |
| `signal` | `#FF5A1F` | Secondary accent used sparingly: link hover underlines, status dots, index numbers, stat highlights |

---

## Typography
- **Headings (`font-heading`)**: `Space Grotesk` (weights 500, 600, 700)
- **Body (`font-body`)**: `Inter` (weights 400, 500, 600)
- **Labels, Tags, Buttons (`font-mono`)**: `JetBrains Mono` (weights 400, 500, 600)

### Type Scale Guidelines
- **Hero Headline**: ~72px (`4.5rem`) on desktop, bold Space Grotesk, tight leading (`1.02`) and tight tracking.
- **Section Label**: `// 01 WORK` pattern in JetBrains Mono, uppercase, small (`12px`–`13px`), in `ink-secondary` with index numbers optionally highlighted in `signal`.
- **Section Title**: Large Space Grotesk below the section label.
- **Tags & Tech Chips**: JetBrains Mono, `12px`, `muted` background, `hairline` border, formatted as `[REACT]`, `[FIGMA]`, `[BRAND]`.

---

## Shape, Borders & Elevation
- **Border Radius**:
  - `8px` (`rounded-control`, `rounded-card`): Cards, controls, buttons, inputs, and media thumbnails
  - `16px` (`rounded-panel`): Large case study panels
  - `9999px` (`rounded-full`): Status pills and indicator dots
- **Card Surface**:
  - White (`surface`) background, `1px solid #E5E2DA` (`hairline`), soft ambient shadow.
  - **Hover**: Lifts `-2px` (`-translate-y-0.5`) with a faint cobalt shadow.
- **Background Texture**:
  - Very subtle grid spaced `32px` apart at ~4% opacity over the `canvas` background.

---

## Interactive Patterns
- **Primary Button**: Cobalt fill (`#2F5BFF`), white JetBrains Mono uppercase text, `8px` radius, `->` arrow indicator on hover, cobalt-hover background on hover.
- **Secondary Button**: White surface fill with `1px` hairline border, JetBrains Mono uppercase text, `8px` radius, transitions to `muted` background on hover.
- **Status Badge**: `6px` dot (`cobalt` for "Available for projects", `signal` orange for "In progress", plus green dot for header availability indicator) beside a monospace label inside a pill.
- **Form Inputs**: White surface, `1px` hairline border, `8px` radius; focus state uses a cobalt border and soft cobalt glow.
- **Links**: Subtle signal-orange underline treatment on hover.

---

## Layout & Responsive Grid
- **Max Content Width**: `1440px`
- **Outer Margin / Horizontal Padding**: `3rem` (`48px`) on desktop (`lg+`), `1rem` (`16px`) on mobile
- **Desktop (`1024px+`)**: 12-column grid, asymmetric compositions for Hero and Services
- **Tablet (`768px–1023px`)**: 6-column grid, stacked where appropriate
- **Mobile (`< 768px`)**: Single column, full-screen hamburger navigation overlay, Hero visual composition stacked below the headline

