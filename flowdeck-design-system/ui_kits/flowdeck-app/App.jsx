// Flowdeck app — orchestrator. Manages navigation, task state, modals, toast.
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  let _id = 1000;
  const uid = () => "t" + (++_id);

  function App() {
    const Icon = window.FDIcon;
    const { Button } = DS;
    const [screen, setScreen] = React.useState("hub"); // login | onboard | hub | board
    const [projects, setProjects] = React.useState(window.FD_DATA.projects);
    const [allTasks, setAllTasks] = React.useState(window.FD_DATA.tasks);
    const [selectedId, setSelectedId] = React.useState("p1");
    const [addOpen, setAddOpen] = React.useState(false);
    const [drawerId, setDrawerId] = React.useState(null);
    const [del, setDel] = React.useState(null); // {kind, id, name, count}
    const [toast, setToast] = React.useState(null);
    const [doneToday, setDoneToday] = React.useState(1);

    const tasksOf = (pid) => allTasks[pid] || [];
    const project = projects.find((p) => p.id === selectedId);
    const drawerTask = drawerId ? tasksOf(selectedId).find((t) => t.id === drawerId) : null;

    function showToast(t) { setToast(t); clearTimeout(window.__fdT); window.__fdT = setTimeout(() => setToast(null), 5000); }

    function updateTask(pid, tid, patch) {
      setAllTasks((prev) => {
        let list = prev[pid].map((t) => (t.id === tid ? { ...t, ...patch } : t));
        if (patch.toggleNow) {
          const willOn = !prev[pid].find((t) => t.id === tid).isNow;
          list = prev[pid].map((t) => ({ ...t, isNow: t.id === tid ? willOn : false }));
        }
        return { ...prev, [pid]: list };
      });
    }
    function addTask(pid, { title, priority, col }) {
      setAllTasks((prev) => ({ ...prev, [pid]: [...prev[pid], { id: uid(), title, priority, col, due: "", note: "", isNow: false }] }));
      showToast({ message: "할 일을 추가했어요", tone: "success" });
    }
    function removeTask(pid, tid) {
      const t = tasksOf(pid).find((x) => x.id === tid);
      setAllTasks((prev) => ({ ...prev, [pid]: prev[pid].filter((x) => x.id !== tid) }));
      showToast({ message: "할 일을 삭제했어요", actionLabel: "되돌리기", onAction: () => { setAllTasks((prev) => ({ ...prev, [pid]: [...prev[pid], t] })); setToast(null); } });
    }
    function removeProject(pid) {
      setProjects((prev) => prev.filter((p) => p.id !== pid));
      setAllTasks((prev) => { const n = { ...prev }; delete n[pid]; return n; });
      if (selectedId === pid) { const next = projects.find((p) => p.id !== pid); setSelectedId(next ? next.id : null); }
    }
    function newProject() {
      const id = "p" + (++_id);
      const palette = ["#4f46e5", "#ff5d3b", "#1f9d6b", "#c77d11", "#818cf8"];
      setProjects((prev) => [...prev, { id, name: "새 프로젝트", color: palette[prev.length % palette.length] }]);
      setAllTasks((prev) => ({ ...prev, [id]: [] }));
      setSelectedId(id);
    }

    // ---- render screens ----
    if (screen === "login") {
      return <window.FDLogin onSignIn={() => setScreen("onboard")} onGuest={() => setScreen("onboard")} />;
    }
    if (screen === "onboard") {
      return <Onboard onStart={() => setScreen("hub")} onSkip={() => setScreen("hub")} />;
    }

    return (
      <React.Fragment>
        {screen === "hub" ? (
          <window.FDProjectHub
            projects={projects} selectedId={selectedId} tasksOf={tasksOf}
            onSelect={setSelectedId}
            onOpenBoard={() => setScreen("board")}
            onAdd={() => setAddOpen(true)}
            onOpenTask={(id) => setDrawerId(id)}
            onDeleteTask={(id) => { const t = tasksOf(selectedId).find((x) => x.id === id); setDel({ kind: "task", id, name: t.title }); }}
            onNewProject={newProject}
            onLogin={() => setScreen("login")}
            onDeleteProject={(id) => { const p = projects.find((x) => x.id === id); setDel({ kind: "project", id, name: p.name, count: tasksOf(id).length }); }}
          />
        ) : (
          <window.FDBoard
            project={project} tasks={tasksOf(selectedId)} doneToday={doneToday}
            onBack={() => setScreen("hub")}
            onAdd={() => setAddOpen(true)}
            onOpen={(id) => setDrawerId(id)}
            onToggleNow={(id) => updateTask(selectedId, id, { toggleNow: true })}
            onSettings={() => showToast({ message: "설정은 곧 추가될 예정이에요" })}
          />
        )}

        {addOpen ? (
          <window.FDAddTaskModal project={project} onClose={() => setAddOpen(false)}
            onAdd={(t) => addTask(selectedId, t)} />
        ) : null}

        {drawerTask ? (
          <window.FDTaskDrawer task={drawerTask} project={project}
            onClose={() => setDrawerId(null)}
            onChange={(patch) => updateTask(selectedId, drawerId, patch)}
            onDelete={() => { setDel({ kind: "task", id: drawerId, name: drawerTask.title }); setDrawerId(null); }} />
        ) : null}

        {del ? (
          <window.FDDeleteConfirm kind={del.kind} name={del.name} count={del.count}
            onCancel={() => setDel(null)}
            onConfirm={() => { del.kind === "project" ? removeProject(del.id) : removeTask(selectedId, del.id); setDel(null); }} />
        ) : null}

        {toast ? (
          <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 200 }}>
            <DS.Toast message={toast.message} actionLabel={toast.actionLabel} onAction={toast.onAction} tone={toast.tone} />
          </div>
        ) : null}
      </React.Fragment>
    );
  }

  // S1 — onboarding (single concept screen)
  function Onboard({ onStart, onSkip }) {
    const { Button } = DS;
    return (
      <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(120% 120% at 80% 0%, #eef0ff 0%, #fff 55%)", padding: 24 }}>
        <div style={{ maxWidth: 460, textAlign: "center" }}>
          <div style={{ display: "inline-flex", gap: 6, alignItems: "flex-end", height: 56, marginBottom: 26 }}>
            <span style={{ width: 14, height: 24, background: "var(--indigo-200)", borderRadius: 4 }} />
            <span style={{ width: 14, height: 40, background: "var(--indigo-400)", borderRadius: 4 }} />
            <span style={{ width: 14, height: 56, background: "var(--focus)", borderRadius: 4 }} />
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-.035em", color: "var(--ink)", lineHeight: 1.2 }}>진행 중인 일이 여러 개여도,<br />지금 집중할 건 <span style={{ color: "var(--focus)" }}>하나</span>입니다.</h1>
          <p style={{ fontSize: 16, color: "var(--body)", marginTop: 16, lineHeight: 1.6 }}>프로젝트별로 보드를 나누고, P1~P3로 우선순위를 정하면 자동으로 정렬돼요. Doing 카드 중 단 하나만 ◉ NOW로 지정하세요.</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 28 }}>
            <Button variant="ghost" onClick={onSkip}>건너뛰기</Button>
            <Button size="lg" onClick={onStart}>시작하기</Button>
          </div>
        </div>
      </div>
    );
  }

  window.FDApp = App;
})();
