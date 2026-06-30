Column shell for the board. Renders the header (title, count chip, rename + delete tools) and a drop zone; pass `TaskCard`s as children. Tools match the Flowdeck board: a bordered pencil (rename) and a Focus-red bordered ✕ (delete). A `locked` column shows a dashed, disabled ✕ instead. Highlight with `isDropTarget` during a drag.

```jsx
<Column title="To do" count={2} onRename={rename} onDelete={del}>
  <TaskCard ... />
</Column>

<Column title="Doing" count={1} locked isDropTarget={over === "doing"}
  onRename={rename}
  onDragOver={e => { e.preventDefault(); setOver("doing"); }}
  onDrop={e => move(e, "doing")}>
  <TaskCard ... />
</Column>
```

Composes `Chip`. Optional `onAddCard` adds a `+` tool; `showTools={false}` hides all header icons. Drop highlight uses the `--drop-ring` / `--drop-bg` tokens.
