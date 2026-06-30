// Flowdeck UI kit — sample data (guest mode). Plain global, no exports.
window.FD_DATA = {
  projects: [
    { id: "p1", name: "런칭 준비", color: "#4f46e5", note: "1인 SaaS v2 출시" },
    { id: "p2", name: "클라이언트 · 카페 리브랜딩", color: "#ff5d3b", note: "" },
    { id: "p3", name: "뉴스레터", color: "#1f9d6b", note: "" },
  ],
  tasks: {
    p1: [
      { id: "t1", title: "투자자 미팅 자료 마감", priority: "p1", col: "doing", due: "오늘", note: "10장 이내로", isNow: true },
      { id: "t2", title: "고객 온보딩 이메일 시퀀스", priority: "p2", col: "doing", due: "", note: "", isNow: false },
      { id: "t3", title: "랜딩 페이지 카피 다듬기", priority: "p2", col: "todo", due: "수", note: "", isNow: false },
      { id: "t4", title: "가격 페이지 A/B 안 정리", priority: "p3", col: "todo", due: "", note: "메모 있음", isNow: false },
      { id: "t5", title: "베타 피드백 취합", priority: "p3", col: "todo", due: "", note: "", isNow: false },
      { id: "t6", title: "결제 연동 테스트", priority: "p2", col: "done", due: "", note: "", isNow: false },
    ],
    p2: [
      { id: "t7", title: "로고 시안 3안 발송", priority: "p1", col: "doing", due: "내일", note: "", isNow: true },
      { id: "t8", title: "컬러 팔레트 확정", priority: "p2", col: "todo", due: "", note: "", isNow: false },
      { id: "t9", title: "메뉴판 인쇄 입고", priority: "p2", col: "done", due: "", note: "", isNow: false },
    ],
    p3: [
      { id: "t10", title: "이번 호 주제 선정", priority: "p2", col: "todo", due: "", note: "", isNow: false },
    ],
  },
};
