:root {:root {
  --bg: #0b1220;
  --card: #141e33;
  --line: #22304d;
  --ink: #eaf0fb;
  --muted: #8b9bb8;
  --accent: #2ee59d;
  --live: #ff5a4d;
}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body {
  margin: 0;
  font-family: "Tajawal", system-ui, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
  padding-bottom: calc(4.5rem + env(safe-area-inset-bottom));
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: calc(.9rem + env(safe-area-inset-top)) 1rem .6rem;
}
h1 { margin: 0; font-size: 1.7rem; font-weight: 800; color: var(--accent); }
select {
  font: inherit;
  font-weight: 500;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .4rem 1rem;
  max-width: 60%;
}
.days { display: flex; gap: .5rem; padding: 0 1rem .75rem; }
.days[hidden] { display: none; }
.day {
  font: inherit;
  font-weight: 700;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .35rem 1.1rem;
  cursor: pointer;
}
.day.active { background: var(--accent); border-color: var(--accent); color: #062417; }
main { max-width: 640px; margin: 0 auto; padding: 0 1rem; }
#status { color: var(--muted); text-align: center; margin: 2rem 0; }
#status.error { color: var(--live); font-weight: 700; }

.comp {
  display: flex;
  align-items: center;
  gap: .5rem;
  margin: 1.1rem 0 .5rem;
  font-weight: 700;
  color: var(--muted);
}
.comp img { width: 20px; height: 20px; object-fit: contain; }
.match {
  display: grid;
  grid-template-columns: 1fr 5rem 1fr;
  align-items: center;
  gap: .5rem;
  background: var(--card);
  border-radius: 14px;
  padding: .9rem .6rem;
  margin-bottom: .5rem;
}
.team { display: flex; flex-direction: column; align-items: center; gap: .35rem; text-align: center; font-weight: 500; font-size: .9rem; }
.crest { width: 38px; height: 38px; object-fit: contain; }
.crest.ph { border-radius: 50%; background: var(--line); }
.mid { text-align: center; }
.score { font-size: 1.4rem; font-weight: 800; letter-spacing: .05em; }
.chip { display: inline-block; margin-top: .15rem; font-size: .75rem; color: var(--muted); }
.chip.live { color: var(--live); font-weight: 700; }
.chip.live::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-inline-end: .3rem; border-radius: 50%; background: var(--live); }

.list { background: var(--card); border-radius: 14px; overflow: hidden; }
.row { display: grid; grid-template-columns: 2rem 1fr auto; align-items: center; gap: .6rem; padding: .65rem .9rem; border-bottom: 1px solid var(--line); }
.row:last-child { border-bottom: 0; }
.row.head { color: var(--muted); font-size: .8rem; padding-block: .5rem; }
.rank { color: var(--muted); font-weight: 700; text-align: center; }
.row.top .rank { color: var(--accent); }
.who { display: flex; align-items: center; gap: .6rem; min-width: 0; }
.who .crest { width: 26px; height: 26px; flex: none; }
.who b { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.who small { display: block; color: var(--muted); font-size: .75rem; }
.stat { font-weight: 800; text-align: center; min-width: 2.5rem; }
.stat small { display: block; color: var(--muted); font-weight: 400; font-size: .7rem; }

.bottom {
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  background: #0f1829;
  border-top: 1px solid var(--line);
  padding-bottom: env(safe-area-inset-bottom);
}
.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .15rem;
  padding: .55rem 0;
  font: inherit;
  font-size: .75rem;
  color: var(--muted);
  background: none;
  border: 0;
  cursor: pointer;
}
.tab svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.tab.active { color: var(--accent); }
button:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  --bg: #0b1220;
  --card: #141e33;
  --line: #22304d;
  --ink: #eaf0fb;
  --muted: #8b9bb8;
  --accent: #2ee59d;
  --live: #ff5a4d;
}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body {
  margin: 0;
  font-family: "Tajawal", system-ui, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
  padding-bottom: calc(4.5rem + env(safe-area-inset-bottom));
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: calc(.9rem + env(safe-area-inset-top)) 1rem .6rem;
}
h1 { margin: 0; font-size: 1.7rem; font-weight: 800; color: var(--accent); }
select {
  font: inherit;
  font-weight: 500;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .4rem 1rem;
  max-width: 60%;
}
.days { display: flex; gap: .5rem; padding: 0 1rem .75rem; }
.days[hidden] { display: none; }
.day {
  font: inherit;
  font-weight: 700;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .35rem 1.1rem;
  cursor: pointer;
}
.day.active { background: var(--accent); border-color: var(--accent); color: #062417; }
main { max-width: 640px; margin: 0 auto; padding: 0 1rem; }
#status { color: var(--muted); text-align: center; margin: 2rem 0; }
#status.error { color: var(--live); font-weight: 700; }

.comp {
  display: flex;
  align-items: center;
  gap: .5rem;
  margin: 1.1rem 0 .5rem;
  font-weight: 700;
  color: var(--muted);
}
.comp img { width: 20px; height: 20px; object-fit: contain; }
.match {
  display: grid;
  grid-template-columns: 1fr 5rem 1fr;
  align-items: center;
  gap: .5rem;
  background: var(--card);
  border-radius: 14px;
  padding: .9rem .6rem;
  margin-bottom: .5rem;
}
.team { display: flex; flex-direction: column; align-items: center; gap: .35rem; text-align: center; font-weight: 500; font-size: .9rem; }
.crest { width: 38px; height: 38px; object-fit: contain; }
.crest.ph { border-radius: 50%; background: var(--line); }
.mid { text-align: center; }
.score { font-size: 1.4rem; font-weight: 800; letter-spacing: .05em; }
.chip { display: inline-block; margin-top: .15rem; font-size: .75rem; color: var(--muted); }
.chip.live { color: var(--live); font-weight: 700; }
.chip.live::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-inline-end: .3rem; border-radius: 50%; background: var(--live); }

.list { background: var(--card); border-radius: 14px; overflow: hidden; }
.row { display: grid; grid-template-columns: 2rem 1fr auto; align-items: center; gap: .6rem; padding: .65rem .9rem; border-bottom: 1px solid var(--line); }
.row:last-child { border-bottom: 0; }
.row.head { color: var(--muted); font-size: .8rem; padding-block: .5rem; }
.rank { color: var(--muted); font-weight: 700; text-align: center; }
.row.top .rank { color: var(--accent); }
.who { display: flex; align-items: center; gap: .6rem; min-width: 0; }
.who .crest { width: 26px; height: 26px; flex: none; }
.who b { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.who small { display: block; color: var(--muted); font-size: .75rem; }
.stat { font-weight: 800; text-align: center; min-width: 2.5rem; }
.stat small { display: block; color: var(--muted); font-weight: 400; font-size: .7rem; }

.bottom {
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  background: #0f1829;
  border-top: 1px solid var(--line);
  padding-bottom: env(safe-area-inset-bottom);
}
.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .15rem;
  padding: .55rem 0;
  font: inherit;
  font-size: .75rem;
  color: var(--muted);
  background: none;
  border: 0;
  cursor: pointer;
}
.tab svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.tab.active { color: var(--accent); }
button:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
