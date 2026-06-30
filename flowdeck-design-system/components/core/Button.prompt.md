Primary action button — use for the main CTA on a screen (e.g. **[+ 할 일 추가]**); secondary/ghost for lower-emphasis actions.

```jsx
<Button variant="primary" icon={<Plus />}>할 일 추가</Button>
<Button variant="secondary">취소</Button>
<Button variant="ghost" size="sm">건너뛰기</Button>
<Button variant="danger">삭제</Button>
```

Variants: `primary` (Indigo 500), `secondary` (outlined), `ghost` (text), `danger` (Focus-red, destructive only). Sizes `sm | md | lg`. Props: `block`, `disabled`, `icon`, `iconRight`.
