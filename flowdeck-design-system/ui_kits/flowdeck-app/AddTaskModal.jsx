// S5 — 할 일 추가 모달
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;

  function AddTaskModal({ project, onClose, onAdd }) {
    const { Input, SegmentedControl, Button } = DS;
    const Icon = window.FDIcon;
    const [title, setTitle] = React.useState("");
    const [priority, setPriority] = React.useState("p2");
    const [col, setCol] = React.useState("todo");
    const [keepOpen, setKeepOpen] = React.useState(false);
    const inputRef = React.useRef(null);

    React.useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);

    function submit() {
      if (!title.trim()) return;
      onAdd({ title: title.trim(), priority, col });
      if (keepOpen) { setTitle(""); inputRef.current && inputRef.current.focus(); }
      else onClose();
    }

    return (
      <div onClick={onClose} style={overlay}>
        <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} style={{ ...sheet, width: 480 }}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); if (e.key === "Escape") onClose(); }}>
          <div style={head}>
            <div>
              <h3 style={h3}>할 일 추가</h3>
              <div style={projTag}><span style={{ width: 8, height: 8, borderRadius: "50%", background: project.color }} /> {project.name}</div>
            </div>
            <button onClick={onClose} style={xBtn} aria-label="닫기"><Icon name="X" size={18} /></button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: "20px 24px" }}>
            <div>
              <label style={lbl}>제목</label>
              <input ref={inputRef} value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder="할 일을 입력하세요" style={field} />
            </div>
            <div>
              <label style={lbl}>우선순위 <span style={hint}>1 · 2 · 3</span></label>
              <SegmentedControl value={priority} onChange={setPriority} options={[
                { value: "p1", label: "1순위", tone: "focus" },
                { value: "p2", label: "2순위" },
                { value: "p3", label: "3순위" },
              ]} />
            </div>
            <div>
              <label style={lbl}>컬럼</label>
              <SegmentedControl value={col} onChange={setCol} options={[
                { value: "todo", label: "To do" },
                { value: "doing", label: "Doing" },
                { value: "done", label: "Done" },
              ]} />
            </div>
          </div>

          <div style={foot}>
            <label style={keepRow}>
              <input type="checkbox" checked={keepOpen} onChange={(e) => setKeepOpen(e.target.checked)} style={{ accentColor: "var(--indigo-500)" }} />
              추가 후 계속
            </label>
            <div style={{ display: "flex", gap: 10 }}>
              <Button variant="secondary" onClick={onClose}>취소</Button>
              <Button onClick={submit} disabled={!title.trim()}>추가</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const overlay = { position: "fixed", inset: 0, background: "rgba(22,24,29,.42)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, zIndex: 100 };
  const sheet = { background: "#fff", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-modal)", overflow: "hidden", maxWidth: "100%" };
  const head = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "22px 24px 0" };
  const h3 = { fontSize: 19, fontWeight: 700, color: "var(--ink)", letterSpacing: "-.02em", margin: 0 };
  const projTag = { display: "inline-flex", alignItems: "center", gap: 7, marginTop: 7, fontSize: 13, color: "var(--muted)", fontWeight: 500 };
  const xBtn = { width: 34, height: 34, border: "none", background: "transparent", color: "var(--muted)", borderRadius: "var(--radius-md)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" };
  const lbl = { display: "block", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 8 };
  const hint = { fontWeight: 500, color: "var(--muted)", marginLeft: 6, fontSize: 12 };
  const field = { height: 44, width: "100%", padding: "0 14px", fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--ink)", background: "#fff", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-sm)", outline: "none" };
  const foot = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderTop: "1px solid var(--line)", background: "var(--soft)" };
  const keepRow = { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--body)", cursor: "pointer", fontWeight: 500 };

  window.FDAddTaskModal = AddTaskModal;
})();
