// S3 — 메인 보드 (Board) · 핵심 화면
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  const COLS = [
    { key: "todo", label: "To do" },
    { key: "doing", label: "Doing" },
    { key: "done", label: "Done" },
  ];
  const ORDER = { p1: 0, p2: 1, p3: 2 };

  function Board({ project, tasks, doneToday, onBack, onAdd, onOpen, onToggleNow, onSettings }) {
    const { TaskCard, NowToggle, Button, IconButton, PriorityLabel } = DS;
    const Icon = window.FDIcon;
    const nowCount = tasks.filter((t) => t.isNow).length;

    function colTasks(col) {
      return tasks.filter((t) => t.col === col).sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
    }

    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--soft)" }}>
        {/* Top bar */}
        <header style={topbar}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            <IconButton label="프로젝트 허브" variant="ghost" onClick={onBack}><Icon name="ArrowLeft" size={18} /></IconButton>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: project.color, flex: "none" }} />
            <h1 style={projName}>{project.name}</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={focusPill}><span style={{ color: "var(--focus)" }}>◉</span> 지금 집중: {nowCount}개</span>
            <span style={doneCount}><Icon name="Check" size={14} color="var(--success)" /> 오늘 완료 {doneToday}개</span>
            <IconButton label="설정" variant="soft" onClick={onSettings}><Icon name="Settings" size={18} /></IconButton>
            <Button icon={<Icon name="Plus" size={17} />} onClick={onAdd}>할 일 추가</Button>
          </div>
        </header>

        {/* Hint when no NOW */}
        {nowCount === 0 ? (
          <div style={hint}><span style={{ color: "var(--focus)" }}>◉</span> 진행 중인 일 중 하나를 ‘지금 집중’으로 지정해 보세요.</div>
        ) : null}

        {/* Columns */}
        <div style={boardArea}>
          {COLS.map((c) => {
            const items = colTasks(c.key);
            const dimDoing = c.key === "doing" && nowCount > 0;
            return (
              <section key={c.key} style={column}>
                <div style={colHead}>
                  <span style={colTitle}>{c.label}</span>
                  <span style={colNum}>{items.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {items.length === 0 ? (
                    <div style={emptyCol}>{emptyCopy(c.key)}</div>
                  ) : items.map((t) => (
                    <div key={t.id}>
                      <TaskCard
                        title={t.title}
                        priority={t.col === "done" ? "done" : t.priority}
                        priorityText={t.col === "done" ? "완료" : (t.isNow ? "1순위 · 오늘" : undefined)}
                        due={t.due}
                        hasNote={!!t.note}
                        isNow={t.isNow}
                        dimmed={dimDoing}
                        onClick={() => onOpen(t.id)}
                        actions={c.key === "doing" ? (
                          <NowToggle size="xs" compact active={t.isNow}
                            onClick={(e) => { e.stopPropagation(); onToggleNow(t.id); }} />
                        ) : null}
                      />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  function emptyCopy(col) {
    if (col === "todo") return "아직 할 일이 없어요. 가장 중요한 것부터.";
    if (col === "doing") return "지금 집중할 일을 골라보세요.";
    return "완료한 일이 여기 모여요.";
  }

  const topbar = { display: "flex", justifyContent: "space-between", alignItems: "center", height: 64, padding: "0 24px", background: "#fff", borderBottom: "1px solid var(--line)", flex: "none" };
  const projName = { fontSize: 17, fontWeight: 700, color: "var(--ink)", letterSpacing: "-.02em", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
  const focusPill = { display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 13, fontWeight: 600, color: "var(--focus)", background: "var(--focus-tint)", border: "1px solid var(--focus-line)", padding: "6px 12px", borderRadius: "var(--radius-pill)" };
  const doneCount = { display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 13, fontWeight: 500, color: "var(--muted)" };
  const hint = { padding: "10px 24px", fontSize: 13.5, color: "var(--body)", background: "#fff", borderBottom: "1px solid var(--line)" };
  const boardArea = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, padding: 24, alignItems: "start", overflowY: "auto", flex: 1 };
  const column = { background: "var(--surface-card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: 14 };
  const colHead = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 };
  const colTitle = { fontSize: 12, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--muted)" };
  const colNum = { fontSize: 12, fontWeight: 700, color: "var(--muted)", background: "var(--soft)", borderRadius: "var(--radius-pill)", minWidth: 22, height: 22, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 7px" };
  const emptyCol = { padding: "22px 12px", textAlign: "center", fontSize: 13, color: "var(--muted)", border: "1px dashed var(--border-strong)", borderRadius: "var(--radius-sm)", lineHeight: 1.5 };

  window.FDBoard = Board;
})();
