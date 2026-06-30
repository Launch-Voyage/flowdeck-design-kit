Icon-only button for compact actions — toolbar controls, card kebab menus, drawer close. Always pass `label` for accessibility.

```jsx
<IconButton label="더보기" variant="ghost"><MoreHorizontal size={18} /></IconButton>
<IconButton label="닫기" variant="soft"><X size={18} /></IconButton>
```

Variants: `ghost` (default), `soft` (filled neutral), `solid` (Indigo). Sizes `sm | md | lg`.
