Reusable empty-state for empty projects (full) and empty columns (`compact`).

```jsx
<EmptyState icon={<Inbox/>} title="아직 할 일이 없어요"
  description="가장 중요한 것부터 추가해 보세요."
  action={<Button>할 일 추가</Button>} />

<EmptyState compact title="지금 집중할 일을 골라보세요" />
```
