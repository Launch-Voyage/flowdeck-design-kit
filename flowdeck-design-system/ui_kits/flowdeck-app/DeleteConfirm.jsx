// S6 — 삭제 확인 모달
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;

  function DeleteConfirm({ kind = "task", name, count, onCancel, onConfirm }) {
    const { Button } = DS;
    const Icon = window.FDIcon;

    const isProject = kind === "project";
    return (
      <div onClick={onCancel} style={overlay}
        onKeyDown={(e) => { if (e.key === "Escape") onCancel(); }}>
        <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} style={sheet}>
          <div style={{ display: "flex", gap: 14, padding: "24px 24px 0" }}>
            <div style={iconWrap}><Icon name="Trash2" size={20} color="var(--danger)" /></div>
            <div>
              <h3 style={h3}>{isProject ? "이 프로젝트를 삭제할까요?" : "이 할 일을 삭제할까요?"}</h3>
              <p style={body}>
                <b style={{ color: "var(--ink)" }}>“{name}”</b>
                {isProject
                  ? ` 프로젝트와 소속 카드 ${count}개가 모두 삭제됩니다. 되돌릴 수 없습니다.`
                  : " 카드가 삭제됩니다. 되돌릴 수 없습니다."}
              </p>
            </div>
          </div>
          <div style={foot}>
            <Button variant="secondary" onClick={onCancel}>취소</Button>
            <Button variant="danger" onClick={onConfirm}>삭제</Button>
          </div>
        </div>
      </div>
    );
  }

  const overlay = { position: "fixed", inset: 0, background: "rgba(22,24,29,.42)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, zIndex: 110 };
  const sheet = { background: "#fff", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-modal)", width: 420, maxWidth: "100%", overflow: "hidden" };
  const iconWrap = { width: 42, height: 42, flex: "none", borderRadius: "var(--radius-md)", background: "var(--danger-bg)", display: "flex", alignItems: "center", justifyContent: "center" };
  const h3 = { fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: "-.02em", margin: 0 };
  const body = { fontSize: 14, lineHeight: 1.55, color: "var(--body)", marginTop: 6 };
  const foot = { display: "flex", justifyContent: "flex-end", gap: 10, padding: "20px 24px 22px" };

  window.FDDeleteConfirm = DeleteConfirm;
})();
