Due-date selection in the add-task modal and detail drawer. Wraps a native date input in DS styling with a calendar icon; the icon turns Indigo once a date is set.

```jsx
<DatePicker label="마감일" value={due} onChange={setDue} />
```

Props: `value` (yyyy-mm-dd), `onChange`, `label`, `size` (sm/md/lg), `disabled`.
