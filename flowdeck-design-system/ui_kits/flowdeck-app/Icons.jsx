// Lucide icon wrapper for the Flowdeck UI kit.
// Loads real Lucide icon data from the CDN UMD global (window.lucide).
(function () {
  function Icon({ name, size = 18, color = "currentColor", strokeWidth = 2, style, ...rest }) {
    const L = window.lucide || {};
    const node = (L.icons && L.icons[name]) || L[name] || null;
    if (!node) {
      return React.createElement("span", { style: { display: "inline-block", width: size, height: size, ...style } });
    }
    // IconNode UMD shape: ["svg", attrs, [["path",{...}], ...]]
    // or (older) a bare array of [tag, attrs] child tuples.
    const children = typeof node[0] === "string" ? (node[2] || []) : node;
    return React.createElement(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { display: "block", flex: "none", ...style },
        ...rest,
      },
      children.map((c, i) => React.createElement(c[0], { key: i, ...c[1] }))
    );
  }
  window.FDIcon = Icon;
})();
