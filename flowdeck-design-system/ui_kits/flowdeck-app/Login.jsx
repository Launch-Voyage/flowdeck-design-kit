// S7 — 로그인 / 회원가입
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;

  function Login({ onSignIn, onGuest }) {
    const { Button } = DS;
    const Icon = window.FDIcon;
    const [mode, setMode] = React.useState("signin");

    return (
      <div style={wrap}>
        <div style={card}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 22 }}>
            <img src="../../assets/logo/flowdeck-symbol.svg" alt="" style={{ height: 30 }} />
            <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.03em", color: "var(--indigo-700)" }}>Flowdeck<span style={{ color: "var(--indigo-500)" }}>.</span></span>
          </div>
          <h1 style={title}>{mode === "signin" ? "다시 오신 걸 환영해요" : "지금 시작해요"}</h1>
          <p style={sub}>로그인하면 모든 기기에서 보드가 동기화돼요.</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
            <div><label style={lbl}>이메일</label><input type="email" placeholder="you@example.com" style={field} /></div>
            <div><label style={lbl}>비밀번호</label><input type="password" placeholder="••••••••" style={field} /></div>
            <Button block onClick={onSignIn}>{mode === "signin" ? "로그인" : "가입하기"}</Button>
          </div>

          <div style={divider}>
            <span style={dline} /><span>또는</span><span style={dline} />
          </div>

          <button style={googleBtn} onClick={onSignIn}>
            <Icon name="Chrome" size={17} color="var(--body)" /> Google로 계속하기
          </button>

          <button style={guestBtn} onClick={onGuest}>로그인 없이 둘러보기</button>

          <p style={footNote}>
            {mode === "signin" ? "계정이 없으신가요? " : "이미 계정이 있으신가요? "}
            <a href="#" onClick={(e) => { e.preventDefault(); setMode(mode === "signin" ? "signup" : "signin"); }} style={link}>
              {mode === "signin" ? "가입하기" : "로그인"}
            </a>
          </p>
        </div>
      </div>
    );
  }

  const wrap = { height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(120% 120% at 80% 0%, #eef0ff 0%, #ffffff 55%)", padding: 24 };
  const card = { width: 380, maxWidth: "100%", background: "#fff", border: "1px solid var(--line)", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-md)", padding: "32px 30px" };
  const title = { fontSize: 22, fontWeight: 800, letterSpacing: "-.03em", color: "var(--ink)", textAlign: "center", margin: 0 };
  const sub = { fontSize: 14, color: "var(--muted)", textAlign: "center", marginTop: 7 };
  const lbl = { display: "block", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 6 };
  const field = { height: 44, width: "100%", padding: "0 14px", fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--ink)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-sm)", outline: "none" };
  const divider = { display: "flex", alignItems: "center", gap: 12, margin: "20px 0", color: "var(--muted)", fontSize: 12.5 };
  const dline = { flex: 1, height: 1, background: "var(--line)" };
  const googleBtn = { display: "flex", alignItems: "center", justifyContent: "center", gap: 9, width: "100%", height: 44, fontSize: 14, fontWeight: 600, color: "var(--ink)", background: "#fff", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-md)", cursor: "pointer", fontFamily: "var(--font-sans)" };
  const guestBtn = { display: "block", width: "100%", marginTop: 12, padding: "10px", fontSize: 13.5, fontWeight: 600, color: "var(--indigo-600)", background: "transparent", border: "none", cursor: "pointer", fontFamily: "var(--font-sans)" };
  const footNote = { fontSize: 13, color: "var(--muted)", textAlign: "center", marginTop: 18 };
  const link = { color: "var(--indigo-500)", fontWeight: 600 };

  // divider line pseudo via flex children
  window.FDLogin = Login;
})();
