// S2 — 프로젝트 허브 / 카드 관리 ★
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  const ORDER = { p1: 0, p2: 1, p3: 2 };
  const COL_LABEL = { todo: "To do", doing: "Doing", done: "Done" };

  function ProjectHub({ projects, selectedId, tasksOf, onSelect, onOpenBoard, onAdd, onOpenTask, onDeleteTask, onNewProject, onDeleteProject, onLogin }) {
    const { Button, IconButton, PriorityLabel } = DS;
    const Icon = window.FDIcon;
    const project = projects.find((p) => p.id === selectedId);
    const tasks = [...tasksOf(selectedId)].sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);

    function progress(pid) {
      const t = tasksOf(pid);
      if (!t.length) return 0;
      return Math.round((t.filter((x) => x.col === "done").length / t.length) * 100);
    }

    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#fff" }}>
        <div style={guestBanner}>
          <Icon name="HardDrive" size={14} color="var(--indigo-500)" />
          로컬 저장 중 · 로그인하면 모든 기기에서 동기화돼요
          <a href="#" style={{ marginLeft: 6, color: "var(--indigo-500)", fontWeight: 600 }} onClick={(e) => { e.preventDefault(); onLogin && onLogin(); }}>로그인</a>
        </div>

        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          {/* Left — project list */}
          <aside style={sidebar}>
            <div style={brandRow}>
              <img src="../../assets/logo/flowdeck-symbol.svg" alt="" style={{ height: 24 }} />
              <span style={wm}>Flowdeck<span style={{ color: "var(--indigo-500)" }}>.</span></span>
            </div>
            <div style={sideHead}>
              <span style={sideLabel}>프로젝트</span>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{projects.length}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, overflowY: "auto" }}>
              {projects.map((p) => {
                const sel = p.id === selectedId;
                const n = tasksOf(p.id).length;
                return (
                  <button key={p.id} onClick={() => onSelect(p.id)} style={projItem(sel)}>
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: p.color, flex: "none" }} />
                    <span style={{ flex: 1, textAlign: "left", fontWeight: sel ? 600 : 500, color: sel ? "var(--ink)" : "var(--body)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</span>
                    <span style={{ fontSize: 11.5, color: "var(--muted)" }}>{progress(p.id)}%</span>
                    {projects.length > 1 ? (
                      <span onClick={(e) => { e.stopPropagation(); onDeleteProject(p.id); }} style={delDot} title="삭제"><Icon name="Trash2" size={13} /></span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            <button onClick={onNewProject} style={newProjBtn}><Icon name="Plus" size={16} /> 새 프로젝트</button>
          </aside>

          {/* Right — card management */}
          <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={mainHead}>
              <div>
                <div style={eyebrow}>카드 관리</div>
                <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.03em", color: "var(--ink)", margin: "2px 0 0" }}>{project.name}</h1>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Button variant="secondary" icon={<Icon name="Plus" size={16} />} onClick={onAdd}>할 일 추가</Button>
                <Button icon={<Icon name="ArrowRight" size={16} />} iconRight onClick={onOpenBoard}>보드 열기</Button>
              </div>
            </div>

            {tasks.length === 0 ? (
              <div style={emptyState}>
                <div style={emptyIcon}><Icon name="Inbox" size={26} color="var(--muted)" /></div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--ink)" }}>아직 할 일이 없어요</div>
                <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 6 }}>가장 중요한 것부터 추가해 보세요.</div>
                <Button icon={<Icon name="Plus" size={16} />} onClick={onAdd}>할 일 추가</Button>
              </div>
            ) : (
              <div style={{ overflowY: "auto", flex: 1 }}>
                <table style={table}>
                  <thead>
                    <tr>
                      <th style={{ ...th, width: "50%" }}>제목</th>
                      <th style={th}>우선순위</th>
                      <th style={th}>상태</th>
                      <th style={th}>마감</th>
                      <th style={{ ...th, width: 56 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((t) => (
                      <tr key={t.id} style={tr} onClick={() => onOpenTask(t.id)}>
                        <td style={{ ...td, fontWeight: 600, color: "var(--ink)" }}>
                          {t.isNow ? <span style={nowDot}>◉</span> : null}{t.title}
                        </td>
                        <td style={td}><PriorityLabel level={t.col === "done" ? "done" : t.priority} /></td>
                        <td style={td}><span style={colChip}>{COL_LABEL[t.col]}</span></td>
                        <td style={{ ...td, color: "var(--muted)", fontVariantNumeric: "tabular-nums" }}>{t.due || "—"}</td>
                        <td style={td}>
                          <span onClick={(e) => { e.stopPropagation(); onDeleteTask(t.id); }} style={rowDel} title="삭제"><Icon name="Trash2" size={15} /></span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  const guestBanner = { display: "flex", alignItems: "center", gap: 8, padding: "9px 20px", fontSize: 13, color: "var(--body)", background: "var(--indigo-50)", borderBottom: "1px solid var(--indigo-200)", flex: "none" };
  const sidebar = { width: 280, flex: "none", borderRight: "1px solid var(--line)", padding: "18px 16px", display: "flex", flexDirection: "column", background: "var(--soft)" };
  const brandRow = { display: "flex", alignItems: "center", gap: 9, padding: "0 6px 18px" };
  const wm = { fontSize: 19, fontWeight: 800, letterSpacing: "-.03em", color: "var(--indigo-700)" };
  const sideHead = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 8px 8px" };
  const sideLabel = { fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--muted)" };
  const newProjBtn = { display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 10, padding: "10px", fontSize: 13.5, fontWeight: 600, color: "var(--indigo-600)", background: "#fff", border: "1px solid var(--indigo-200)", borderRadius: "var(--radius-md)", cursor: "pointer", fontFamily: "var(--font-sans)" };
  function projItem(sel) {
    return { display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: "var(--radius-md)", border: "none", background: sel ? "#fff" : "transparent", boxShadow: sel ? "var(--shadow-xs)" : "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 14 };
  }
  const delDot = { display: "inline-flex", color: "var(--muted)", opacity: .6 };
  const mainHead = { display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "26px 28px 18px", borderBottom: "1px solid var(--line)" };
  const eyebrow = { fontSize: 11.5, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--indigo-500)" };
  const table = { width: "100%", borderCollapse: "collapse" };
  const th = { textAlign: "left", padding: "12px 28px", fontSize: 11.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--muted)", borderBottom: "1px solid var(--line)" };
  const tr = { cursor: "pointer", borderBottom: "1px solid var(--line)" };
  const td = { padding: "14px 28px", fontSize: 14, verticalAlign: "middle" };
  const colChip = { fontSize: 12.5, fontWeight: 500, color: "var(--body)", background: "var(--soft)", border: "1px solid var(--line)", padding: "3px 10px", borderRadius: "var(--radius-pill)" };
  const nowDot = { color: "var(--focus)", marginRight: 7 };
  const rowDel = { display: "inline-flex", color: "var(--muted)", cursor: "pointer" };
  const emptyState = { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center" };
  const emptyIcon = { width: 56, height: 56, borderRadius: "var(--radius-xl)", background: "var(--soft)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 4 };

  window.FDProjectHub = ProjectHub;
})();
