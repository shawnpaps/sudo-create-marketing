# Sudo Create design system

Sudo Create pairs original project imagery with large condensed headings, open warm-white sections, and a dark header, hero, and footer.

## Color

| Color | Value | Role |
| --- | --- | --- |
| Workshop Black | `#111211` | Main text, dark surfaces, and text on orange |
| Sudo Orange | `#FF6908` | Primary actions, focus rings, and quote rules |
| Warm Paper | `#F7F5EF` | Page background and light text on dark surfaces |
| Quiet Paper | `#EFEDE5` | Secondary sections and form surface |
| Muted Text | `#54534D` | Supporting copy on light surfaces |

Use the variables in `client/src/styles/global.css`. Tailwind v4 exposes the workshop, orange, and paper colors through the same variables.

## Type and composition

- Use Barlow Condensed ExtraBold for display headings and Instrument Sans Variable for body text. Both fonts are served with the site.
- Keep navigation persistent at phone widths. Give each project tile one link that includes its title and scope.
- Use square media frames, compact grids, restrained rules, and generous spacing between sections. When an approved image is pending, use the project title as the artwork.
- Keep focus visible on light and dark surfaces. Use native disclosures for FAQs and respect reduced-motion preferences.

## Logos and media

Use the original `sudo_black.png` on light backgrounds and the reversed lockup on dark backgrounds. The site header and footer use a trimmed WebP from `sudo_white.png`. Preserve the colors of client assets and project screenshots. Supply intrinsic dimensions and responsive versions for large images. Use descriptive alt text on case-study imagery.

## Voice

Explain what clients are trying to do and how the work supports it. Shawn speaks in the first person about the work and what happens after an inquiry.
