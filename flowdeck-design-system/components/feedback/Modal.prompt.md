Centered modal with backdrop dim + focus trap pattern. Used for the add-task popup and delete confirmation. Pass `footer` for the action buttons; set `tone="danger"` on destructive confirms.

```jsx
<Modal title="할 일 추가" subtitle="대상 프로젝트 · 런칭 준비"
  footer={<><Button variant="secondary" onClick={close}>취소</Button><Button>추가</Button></>}>
  <Input label="제목" autoFocus />
</Modal>

<Modal tone="danger" icon={<Trash2/>} title="이 할 일을 삭제할까요?" subtitle="되돌릴 수 없습니다."
  footer={<><Button variant="secondary">취소</Button><Button variant="danger">삭제</Button></>} />
```
