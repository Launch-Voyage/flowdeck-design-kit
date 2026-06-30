// S4 — 태스크 상세 드로어 (우측 슬라이드)
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;

  function TaskDrawer({ task, project, onClose, onChange, onDelete }) {
    const { SegmentedControl, NowToggle, Button } = DS;
    const Icon = window.FDIcon;
    if (!task) return null;
    const canFocus = task.col === "doing";

    return (
      <div style={overlay} onClick={onClose}>
        <aside style={panel} onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
          <div style={head}>
            <div style={projTag}><span style={{ width: 8, height: 8, borderRadius: "50%", background: project.color }} />{project.name}</div>
            <button onClick={onClose} style={xBtn} aria-label="닫기"><Icon name="X" size={18} /></button>
          </div>

          <div style={{ padding: "4px 24px 24px", display: "flex", flexDirection: "column", gap: 22, overflowY: "auto" }}>
            <input value={task.title} onChange={(e) => onChange({ title: e.target.value })} style={titleInput} />

            <div>
              <div style={lbl}>우선순위</div>
              <SegmentedControl value={task.priority} onChange={(v) => onChange({ priority: v })} options={[
                { value: "p1", label: "1순위", tone: "focus" },
                { value: "p2", label: "2순위" },
                { value: "p3", label: "3순위" },
              ]} />
            </div>

            <div>
              <div style={lbl}>상태</div>
              <SegmentedControl value={task.col} onChange={(v) => onChange({ col: v })} options={[
                { value: "todo", label: "To do" },
                { value: "doing", label: "Doing" },
                { value: "done", label: "Done" },
              ]} />
            </div>

            {canFocus ? (
              <div style={focusRow}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>지금 집중</div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}>보드당 단 하나만 NOW가 됩니다.</div>
                </div>
                <NowToggle active={task.isNow} onClick={() => onChange({ toggleNow: true })} />
              </div>
            ) : null}

            <div>
              <div style={lbl}>마감일</div>
              <div style={dueField}><Icon name="Calendar" size={16} color="var(--muted)" />{task.due || "지정 안 함"}</div>
            </div>

            <div>
              <div style={lbl}>메모</div>
              <textarea defaultValue={task.note} placeholder="메모를 입력하세요" style={memo} />
            </div>
          </div>

          <div style={foot}>
            <Button variant="ghost" icon={<Icon name="Trash2" size={16} color="var(--danger)" />}
              onClick={onDelete} style={{ color: "var(--danger)" }}>삭제</Button>
            <span style={saved}><Icon name="Check" size={14} color="var(--success)" /> 자동 저장됨</span>
          </div>
        </aside>
      </div>
    );
  }

  const overlay = { position: "fixed", inset: 0, background: "rgba(22,24,29,.32)", display: "flex", justifyContent: "flex-end", zIndex: 90 };
  const panel = { width: 400, maxWidth: "92%", height: "100%", background: "#fff", boxShadow: "var(--shadow-lg)", display: "flex", flexDirection: "column" };
  const head = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px" };
  const projTag = { display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "var(--muted)", fontWeight: 500 };
  const xBtn = { width: 34, height: 34, border: "none", background: "transparent", color: "var(--muted)", borderRadius: "var(--radius-md)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" };
  const titleInput = { fontSize: 20, fontWeight: 700, color: "var(--ink)", letterSpacing: "-.02em", border: "none", outline: "none", borderBottom: "1px solid transparent", padding: "2px 0", fontFamily: "var(--font-sans)" };
  const lbl = { fontSize: 12, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 };
  const focusRow = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: 16, background: "var(--focus-tint)", border: "1px solid var(--focus-line)", borderRadius: "var(--radius-md)" };
  const dueField = { display: "inline-flex", alignItems: "center", gap: 8, height: 42, padding: "0 14px", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-sm)", fontSize: 14, color: "var(--body)", width: "100%" };
  const memo = { width: "100%", minHeight: 90, padding: 12, fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--ink)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-sm)", outline: "none", resize: "vertical", lineHeight: 1.5 };
  const foot = { marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderTop: "1px solid var(--line)" };
  const saved = { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--muted)", fontWeight: 500 };

  window.FDTaskDrawer = TaskDrawer;
})();
