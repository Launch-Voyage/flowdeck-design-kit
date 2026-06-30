Priority/status label on task cards and lists. Always shows text alongside color (color-blind safe). P1 is the only one that uses Focus-red.

```jsx
<PriorityLabel level="p1" text="1순위 · 오늘" />
<PriorityLabel level="p2" />
<PriorityLabel level="done" />
```

Levels: `p1` (Focus), `p2` (Indigo), `p3` (Gray), `done` (green). Set `dot={false}` to hide the leading dot.
