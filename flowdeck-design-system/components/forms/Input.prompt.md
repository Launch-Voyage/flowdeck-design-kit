Text input for forms — task title, project name, login fields. Indigo focus ring; red border on `error`.

```jsx
<Input label="제목" placeholder="할 일을 입력하세요" autoFocus />
<Input label="이메일" type="email" error="이메일 형식이 올바르지 않습니다" />
```

Props: `label`, `hint`, `error`, `size` (sm/md/lg), plus all native input attributes.
