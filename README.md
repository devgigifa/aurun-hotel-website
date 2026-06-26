# Aurum — Luxury Hotel Collection

A dark, editorial hotel website with cinematic hero, room showcase, and booking bar.

## Stack

- Vanilla HTML / CSS / JavaScript — zero dependencies
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) (display) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) (body)
- [Remix Icons](https://remixicon.com/) for iconography
- Unsplash images (CDN, no download needed)

## Structure

```
aurun-hotel-website/
├── index.html   — markup & content
├── styles.css   — design system + layout
├── main.js      — nav, scroll, animations, date logic
└── README.md
```

## Design Tokens

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0D0F14` | Page background |
| `--gold` | `#C9A96E` | Primary accent |
| `--ivory` | `#F5F0E8` | Body text |
| `--bg-surface` | `#1A1D26` | Cards, panels |

## Sections

1. **Hero** — Full-bleed cinematic header with animated image zoom
2. **Booking bar** — Inline check-in / check-out / guests / property selector
3. **About** — Split layout with layered image composition
4. **Rooms** — Featured wide card + 2-column grid with hover states
5. **Services** — Background image panel with icon list
6. **Stories** — Editorial asymmetric story cards
7. **Testimonial** — Pull-quote section
8. **Footer** — Full brand + links + socials

## Running

Open `index.html` in any modern browser — no build step required.
