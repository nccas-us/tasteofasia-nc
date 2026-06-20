# Design System

## Brand Direction
Taste of Asia NC should feel festive, warm, multicultural, family-friendly, and professional.

## Visual Style
- Modern festival website.
- Large hero imagery or illustration.
- Rounded cards.
- High contrast buttons.
- Mobile-first layout.
- Avoid clutter.

## Suggested Color Tokens
Use CSS variables so colors can change later without touching components.

```css
--brand-red: #C62828;
--brand-gold: #F9A825;
--brand-green: #2E7D32;
--brand-ink: #1F2937;
--brand-cream: #FFF8E1;
--brand-white: #FFFFFF;
```

## Typography
- Use `next/font`.
- Suggested: Inter for body, optional display font for headings.
- Keep Chinese/Asian cultural text readable; avoid decorative fonts for body text.

## Components
Use shadcn/ui where practical:
- Button
- Card
- Badge
- Input
- Textarea
- Select
- Dialog
- Table
- Tabs
- Dropdown menu
- Toast/Sonner

## Layout Rules
- Max content width: 1200px.
- Section padding: generous vertical spacing.
- Mobile navigation: hamburger menu.
- Sticky header optional.
- Footer includes domain, organizer info, contact, social links, and newsletter signup.

## Accessibility
- All forms must have labels.
- Buttons must have clear text.
- Images need alt text.
- Maintain color contrast.
- Keyboard navigation must work.
