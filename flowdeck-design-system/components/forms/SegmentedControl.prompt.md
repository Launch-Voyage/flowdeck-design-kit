Inline segmented control for mutually-exclusive choices — priority (P1/P2/P3), sort mode (auto/manual). Mark the P1 option `tone:"focus"` so the selected state glows Focus-red.

```jsx
<SegmentedControl
  value={priority}
  onChange={setPriority}
  options={[
    { value: "p1", label: "1순위", tone: "focus" },
    { value: "p2", label: "2순위" },
    { value: "p3", label: "3순위" },
  ]}
/>
```
