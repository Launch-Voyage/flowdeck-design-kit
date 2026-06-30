The core Flowdeck object — a task card on the board. Exactly one card per board should have `isNow`; the NOW signal renders as an in-card "◉ NOW" chip in the meta row (matching the Flowdeck board). Pass an interactive `actions` node to make it toggleable. Dim the rest of its column with `dim`.

```jsx
// Default NOW (static in-card chip + Focus border):
<TaskCard title="투자자 미팅 자료 마감" priority="p1" priorityText="1순위 · 오늘" isNow />

// Interactive NOW toggle inside the card:
<TaskCard title="고객 온보딩 이메일" priority="p2" isNow
  actions={<NowToggle compact size="xs" active onClick={toggle} />} />

// dimmed sibling + note icon:
<TaskCard title="가격 페이지 정리" priority="p2" hasNote dim />

// draggable:
<TaskCard title="결제 연동 테스트" priority="p2" draggable dragging={isDragging}
  onDragStart={e => ...} onDrop={e => ...} />
```

Composes `PriorityLabel`. Key props: `title`, `priority`, `priorityText`, `due`, `hasNote`, `noteIcon`, `isNow`, `showNowBadge` (legacy floating badge, default false), `dim`/`dimmed`/`dimStrength`, `actions`/`footer`, `draggable`/`dragging` + drag handlers, `onClick`.
