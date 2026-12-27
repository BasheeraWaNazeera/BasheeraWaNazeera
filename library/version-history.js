// BwN Version History (the Owner, 25-26 Dec 2026: "Build a HOME button before the File button in BwN. Enable the home
// button for the landing page as well", and every app files its updates under Home ▸ Version History, each titled
// "What's NEW in v…"). One plain script for my.html (Database) and index.html (Video Library).
// Every release adds ONE entry at the TOP of VERSIONS in the same PR: { v, date (Sydney), lines: plain English }.
// A grouped entry uses label in place of v. Release notes never go to the PMS (CLAUDE.md).
(function () {
  const VERSIONS = [
    { v: "01.23", date: "26 Dec 2026", lines: ["On a phone, the folder menu from a long press now stays open when you lift your finger.", "A long press also works on the Section headings of The Map (for example myStuff)."] },
    { v: "01.22", date: "26 Dec 2026", lines: ["Easier to see and read: the Cards layout button, the short message at the bottom of the screen, and The Map's heading.", "Video Library page: the channel link is no longer hidden behind the pop-up windows, and a stray \"Not now\" button is gone."] },
    { v: "01.21", date: "26 Dec 2026", lines: ["🏠 Home is the first menu, before File, in the Database, and a 🏠 Home button is on the Video Library page too.", "🏠 Home ▸ 🆕 Version History lists what is new in each version, newest first."] },
    { v: "01.20", date: "17 Dec 2026", lines: ["One name everywhere: rename a recording's title and its Drive files take the same name; rename a Drive file and the title follows."] },
    { label: "What's NEW in v01.17 to v01.19", date: "12–13 Dec 2026", lines: ["Help is grouped in four sections, and the phone menus fit on screen in one line.", "On a phone the bulk buttons show only when something is ticked, and + Add sits beside search.", "The Cards layout's filter row fits on a phone and a computer; the visitor page title sits on two tidy lines on phones."] },
    { label: "What's NEW in v01.16 and earlier", date: "November 2026", lines: ["⏸ Pause while recording, 📝 Transcribe from the recording on the device, and the back camera switch fixed.", "Rename, Share, Move and Delete on each Drive file of a recording.", "BwN installs as a phone app (📲 Install), and 🌐 Sites lists every live site.", "Window buttons (fold, snap, fill, full screen) on every pop-up; ⭐ Quick and 🕘 Legacy menus; the version on the header.", "Search every file and folder, filters and sort in one row, folder windows with Rename, Move and Delete, and in-file players."] },
  ];
  const css = `.bvh-back{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding:24px 10px}
.bvh{background:var(--bg,#fff);color:var(--ink,#1f2430);border:1px solid var(--line,#ddd);border-radius:14px;width:min(640px,100%);max-height:calc(100vh - 48px);overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.3);font:15px/1.55 system-ui,sans-serif}
.bvh-h{position:sticky;top:0;display:flex;align-items:center;gap:8px;padding:10px 14px;background:inherit;border-bottom:1px solid var(--line,#ddd)}
.bvh-h h2{margin:0;font-size:1.1rem;flex:1}.bvh-x{min-height:40px;min-width:40px;border:1px solid var(--line,#ccc);border-radius:999px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.bvh-e{margin:12px 14px;padding:10px 14px;border:1px solid var(--line,#ddd);border-radius:12px}.bvh-e h3{margin:0;font-size:1rem}
.bvh-d{margin:2px 0 4px;opacity:.7;font-size:.88rem}.bvh-e ul{margin:4px 0 0;padding-left:1.2rem}.bvh-e li{margin:3px 0;overflow-wrap:anywhere}
.bhm{position:relative;display:inline-block}.bhm-d{position:absolute;left:0;top:100%;z-index:3500;min-width:220px;background:var(--bg,#fff);color:var(--ink,#1f2430);border:1px solid var(--line,#ddd);border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.2);padding:4px}
.bhm-d button{display:block;width:100%;text-align:left;min-height:40px;padding:6px 12px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;border-radius:8px}.bhm-d button:hover,.bhm-d button:focus{background:rgba(127,127,127,.15)}`;
  function addCss() { if (document.getElementById("bvh-css")) return; const s = document.createElement("style"); s.id = "bvh-css"; s.textContent = css; document.head.append(s); }
  function show() {
    addCss();
    const back = document.createElement("div"); back.className = "bvh-back";
    const box = document.createElement("div"); box.className = "bvh"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Version History");
    const h = document.createElement("div"); h.className = "bvh-h";
    const t = document.createElement("h2"); t.textContent = "🆕 Version History";
    const x = document.createElement("button"); x.type = "button"; x.className = "bvh-x"; x.textContent = "✕"; x.setAttribute("aria-label", "Close");
    h.append(t, x); box.append(h);
    for (const r of VERSIONS) {
      const e = document.createElement("section"); e.className = "bvh-e";
      const hh = document.createElement("h3"); hh.textContent = r.v ? "What's NEW in v" + r.v : r.label; e.append(hh);
      if (r.date) { const d = document.createElement("p"); d.className = "bvh-d"; d.textContent = r.date; e.append(d); }
      const ul = document.createElement("ul"); r.lines.forEach(l => { const li = document.createElement("li"); li.textContent = l; ul.append(li); }); e.append(ul);
      box.append(e);
    }
    const close = () => { back.remove(); document.removeEventListener("keydown", esc); };
    const esc = ev => { if (ev.key === "Escape") close(); };
    x.onclick = close; back.onclick = ev => { if (ev.target === back) close(); }; document.addEventListener("keydown", esc);
    back.append(box); document.body.append(back); x.focus();
  }
  // The landing page's 🏠 Home button: a small menu (home, Version History).
  function homeMenu(btn, onHome) {
    addCss();
    const wrap = document.createElement("span"); wrap.className = "bhm"; btn.replaceWith(wrap); wrap.append(btn);
    const d = document.createElement("div"); d.className = "bhm-d"; d.hidden = true; d.setAttribute("role", "menu");
    [["🏠 Home: all videos, top", onHome], ["🆕 Version History", show]].forEach(([label, fn]) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); b.textContent = label;
      b.onclick = () => { d.hidden = true; btn.setAttribute("aria-expanded", "false"); fn(); }; d.append(b);
    });
    wrap.append(d); btn.setAttribute("aria-haspopup", "true"); btn.setAttribute("aria-expanded", "false");
    btn.onclick = ev => { ev.stopPropagation(); d.hidden = !d.hidden; btn.setAttribute("aria-expanded", String(!d.hidden)); };
    document.addEventListener("click", ev => { if (!wrap.contains(ev.target)) { d.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
  }
  window.bwnVersionHistory = show;
  window.bwnHomeMenu = homeMenu;
  window.BWN_VERSIONS = VERSIONS;
})();
