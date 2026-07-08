import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

/* ============================================================
   ROBIN TERMINAL v1.0 — ASCII CRT TERMINAL
   Same CRT engine, its own identity. Type `help` or click.
   Config (CA / TWITTER) lives at the top.
   ============================================================ */

/* ==== EDIT THESE TWO LINES WHEN READY ==== */
const CA = "COMING SOON";        // paste your contract address here
const TWITTER_URL = "";          // paste your twitter/X link here later

const BANNER = String.raw`
 ██████╗  ██████╗ ██████╗ ██╗███╗   ██╗
 ██╔══██╗██╔═══██╗██╔══██╗██║████╗  ██║
 ██████╔╝██║   ██║██████╔╝██║██╔██╗ ██║
 ██╔══██╗██║   ██║██╔══██╗██║██║╚██╗██║
 ██║  ██║╚██████╔╝██████╔╝██║██║ ╚████║
 ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═╝╚═╝  ╚═══╝

 ████████╗███████╗██████╗ ███╗   ███╗██╗███╗   ██╗ █████╗ ██╗
 ╚══██╔══╝██╔════╝██╔══██╗████╗ ████║██║████╗  ██║██╔══██╗██║
    ██║   █████╗  ██████╔╝██╔████╔██║██║██╔██╗ ██║███████║██║
    ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║██║██║╚██╗██║██╔══██║██║
    ██║   ███████╗██║  ██║██║ ╚═╝ ██║██║██║ ╚████║██║  ██║███████╗
    ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝`;

const HOODIE = String.raw`
        .------.
       /        \
      /  ______  \
     |  /      \  |
     | |  o  o  | |
     | |   __   | |
     |  \      /  |
      \  '----'  /
     __|        |__
    /  |________|  \
   |   |        |   |
   |   |  HOOD  |   |
   |   |________|   |
    \______________/`;

const COW = String.raw`
 ___________________
< stay low. stay up. >
 -------------------
        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||`;

const TROPHY = String.raw`
     ___________
    '._==_==_=_.'
    .-\:      /-.
   | (|:.     |) |
    '-|:.     |-'
      \::.    /
       '::. .'
         ) (
       _.' '._
      '-------'`;

const DICE_FACES = [
  " -------\n|       |\n|   o   |\n|       |\n -------",
  " -------\n| o     |\n|       |\n|     o |\n -------",
  " -------\n| o     |\n|   o   |\n|     o |\n -------",
  " -------\n| o   o |\n|       |\n| o   o |\n -------",
  " -------\n| o   o |\n|   o   |\n| o   o |\n -------",
  " -------\n| o o o |\n|       |\n| o o o |\n -------",
];

const BOOT_LINES = [
  { text: "HOOD BIOS v1.0 — initializing…", d: 300 },
  { text: "MEM CHECK ............... 640K OK", d: 400 },
  { text: "NETWORK LINK ............ ESTABLISHED", d: 320 },
  { text: "LOADING HOOD PROTOCOL ... OK", d: 320 },
  { text: "MOUNTING /dev/streets ... OK", d: 360 },
  { text: "RANK SYSTEM ............. ONLINE", d: 320 },
  { text: "ACHIEVEMENT ENGINE ...... ONLINE", d: 320 },
  { text: "MATRIX MODULE ........... STANDBY", d: 320 },
  { text: "TRUST LEVEL ............. UNVERIFIED", d: 360 },
  { text: "", d: 200 },
  { text: "boot complete. welcome to ROBIN TERMINAL.", d: 300 },
];

const HOOD_QUOTES = [
  "the block stays quiet. that's how you know it's working.",
  "keep your hood up and your gas low.",
  "real ones move in silence.",
  "no ticket, no problem. we ride at midnight.",
  "the terminal remembers everyone who logged in early.",
  "trust is earned one command at a time.",
];

const JOKES = [
  "why did the node go to therapy? too many trust issues.",
  "i'd tell you a UDP joke but you might not get it.",
  "how many devs does it take to ship? none, it's already on mainnet (allegedly).",
  "my code doesn't have bugs. it has undocumented lore.",
  "why was the wallet cold? it left its keys outside.",
];

const FORTUNES = [
  "a green candle approaches. do not blink.",
  "the early logger inherits the block.",
  "patience pays better than leverage this week.",
  "someone will ask for the CA. be ready.",
  "your next command changes everything. probably.",
  "hold the line. the hood holds with you.",
];

const EIGHTBALL = [
  "it is certain.", "signs point to yes.", "outlook green.",
  "ask again after the next block.", "my sources say no.", "absolutely.",
  "the hood wills it.", "concentrate and ask again.", "without a doubt.",
  "don't count on it.",
];

const TIPS = [
  "press ARROW UP to replay your last command like a true operator.",
  "type `matrix` and watch the rain fall in hood green.",
  "rank up by staying active — every command counts.",
  "the `guess` game average is 7 tries. beat it for bragging rights.",
  "type `ca` any time to pull the contract address.",
  "`stats` shows your full operator report.",
];

const RANKS = [
  { min: 0,  name: "UNVERIFIED" },
  { min: 3,  name: "LOCAL" },
  { min: 7,  name: "TRUSTED" },
  { min: 15, name: "SHOT CALLER" },
  { min: 30, name: "KINGPIN OF THE HOOD" },
];

const TRUST = [
  { min: 0,  label: "UNVERIFIED", warn: true },
  { min: 5,  label: "KNOWN",      warn: false },
  { min: 12, label: "RESPECTED",  warn: false },
  { min: 25, label: "UNTOUCHABLE",warn: false },
];

const ACHIEVEMENTS = {
  FIRST_LOG:  "FIRST LOG — run your first command",
  LOCAL:      "LOCAL — reach rank Local",
  KINGPIN:    "KINGPIN — reach the maximum rank",
  LUCKY:      "LUCKY — win the guessing game",
  NEO:        "NEO — enter the matrix",
  HACKERMAN:  "HACKERMAN — breach the mainframe",
  SURVIVOR:   "SURVIVOR — survive the lockdown",
  EXPLORER:   "EXPLORER — use 10 different commands",
  GAMBLER:    "GAMBLER — roll the dice or flip the coin",
  ORACLE:     "ORACLE — consult the 8-ball",
};

const FILES = [
  "manifesto.txt", "the_plan.md", "contacts/", "keep_low.sh",
  "night_ride.log", "README.hood", "lore.dat", "roadmap.plan",
  "tips.txt", "credits.log",
];

const HELP = [
  ["-- INFO --", ""],
  ["about",              "what is hood terminal?"],
  ["lore",               "the story of the hood"],
  ["faq",                "frequently asked questions"],
  ["roadmap",            "what's coming next"],
  ["tips",               "one random pro tip"],
  ["credits",            "who built this"],
  ["ca",                 "show the contract address"],
  ["twitter",            "the bird app"],
  ["-- FUN --", ""],
  ["rep",                "put in work (+1 to your rank)"],
  ["guess",              "number guessing mini-game"],
  ["8ball <question>",   "ask the magic 8-ball"],
  ["dice",               "roll an ascii die"],
  ["flip",               "flip a coin"],
  ["joke",               "one random joke"],
  ["fortune",            "your fortune"],
  ["cowsay",             "wisdom from the block"],
  ["hack",               "breach the mainframe"],
  ["lockdown",           "initiate lockdown"],
  ["matrix",             "toggle the rain"],
  ["-- SYSTEM --", ""],
  ["stats",              "rank, trust & uptime"],
  ["achievements",       "your unlocked badges"],
  ["ls / cat <file>",    "poke around the filesystem"],
  ["banner",             "reprint the big ascii logo"],
  ["whoami / date",      "identity & time check"],
  ["echo <text>",        "repeat after me"],
  ["history",            "your recent commands"],
  ["sudo <anything>",    "try it and see"],
  ["clear",              "wipe the screen"],
];

const BUTTON_GROUPS = [
  { label: "INFO", cmds: ["about", "lore", "faq", "roadmap", "tips", "credits", "ca", "twitter", "help"] },
  { label: "FUN",  cmds: ["rep", "guess", "8ball will i make it", "dice", "flip", "joke", "fortune", "cowsay", "hack", "matrix"] },
  { label: "SYS",  cmds: ["stats", "achievements", "ls", "banner", "whoami", "history"] },
];

let LINE_ID = 0;
const L = (text, cls = "") => ({ id: ++LINE_ID, text, cls });

const rankFor  = (n) => [...RANKS].reverse().find((r) => n >= r.min);
const trustFor = (n) => [...TRUST].reverse().find((a) => n >= a.min);
const pick     = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ---------- matrix rain overlay ---------- */
function MatrixRain({ color }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const chars = "アイウエオカキクケコ01ROBINTERMINAL$#@%&";
    const size = 16;
    const cols = Math.ceil(canvas.width / size);
    const drops = Array(cols).fill(1);
    let last = 0;
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 50) return;
      last = t;
      ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      ctx.font = `${size}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
      });
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [color]);
  return <canvas ref={ref} className="matrix-canvas" aria-hidden="true" />;
}

/* ---------- decorative CRT sparkles down the side margins ---------- */
const STAR_GLYPHS = ["+", "*", "\u00b7", "\u2727", "\u22c6"];
const SIDE_STARS = (() => {
  const seeded = [];
  const cols = { left: [1.2, 3.2, 5.5, 2.4, 4.6], right: [94.5, 96.6, 92.8, 95.4, 97.2] };
  let k = 0;
  ["left", "right"].forEach((side) => {
    for (let i = 0; i < 14; i++) {
      const xs = cols[side];
      seeded.push({
        id: `st${k++}`,
        left: xs[i % xs.length] + (Math.random() * 2 - 1),
        top: 3 + Math.random() * 94,
        glyph: STAR_GLYPHS[Math.floor(Math.random() * STAR_GLYPHS.length)],
        size: 12 + Math.random() * 12,
        delay: (Math.random() * 4).toFixed(2),
        dim: Math.random() > 0.5,
      });
    }
  });
  return seeded;
})();

function SideStars() {
  return (
    <div className="stars" aria-hidden="true">
      {SIDE_STARS.map((s) => (
        <span
          key={s.id}
          className={`star${s.dim ? " dim" : ""}`}
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: `${s.size}px`, animationDelay: `${s.delay}s` }}
        >
          {s.glyph}
        </span>
      ))}
    </div>
  );
}

/* ============================================================ */

export default function App() {
  const [lines, setLines] = useState([]);
  const [booted, setBooted] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [rep, setRep] = useState(0);
  const [matrixOn, setMatrixOn] = useState(false);
  const [uptime, setUptime] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [unlocked, setUnlocked] = useState({});
  const [copied, setCopied] = useState(false);

  const game = useRef({ active: false, target: 0, tries: 0 });
  const busy = useRef(false);
  const usedCmds = useRef(new Set());
  const screenRef = useRef(null);
  const inputRef = useRef(null);

  const push = useCallback((newLines) => setLines((prev) => [...prev, ...newLines]), []);

  const unlock = useCallback((key, out = null) => {
    setUnlocked((prev) => {
      if (prev[key]) return prev;
      const msg = [L(""), L(`*** ACHIEVEMENT UNLOCKED: ${ACHIEVEMENTS[key]} ***`, "gold"), L("")];
      if (out) out.push(...msg); else push(msg);
      return { ...prev, [key]: true };
    });
  }, [push]);

  /* boot */
  useEffect(() => {
    let cancelled = false;
    let delay = 400;
    BOOT_LINES.forEach((b) => {
      delay += b.d;
      setTimeout(() => { if (!cancelled) push([L(b.text, "sys")]); }, delay);
    });
    setTimeout(() => {
      if (cancelled) return;
      push([
        L(BANNER, "banner-line"), L(""),
        L("keep your hood up.", "dim"), L(""),
        L("type `help` — or just click the buttons below.", "bright"), L(""),
      ]);
      setBooted(true);
    }, delay + 500);
    return () => { cancelled = true; };
  }, [push]);

  useEffect(() => {
    const iv = setInterval(() => setUptime((u) => u + 1), 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const fmtUptime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const playSequence = (steps, done) => {
    busy.current = true;
    let delay = 0;
    steps.forEach((step) => {
      delay += step.d;
      setTimeout(() => push([L(step.text, step.cls || "sys")]), delay);
    });
    setTimeout(() => { busy.current = false; if (done) done(); }, delay + 150);
  };

  const runHack = () => {
    playSequence([
      { text: "initializing breach toolkit…", d: 250 },
      { text: "scanning ports .. 21 .. 42 .. 80 .. 443 [OPEN]", d: 550 },
      { text: "injecting payload…", d: 550 },
      { text: "[####------] 40%", d: 450 },
      { text: "[#######---] 70%", d: 450 },
      { text: "[##########] 100%", d: 450 },
      { text: "bypassing firewall…", d: 550 },
      { text: "ACCESS GRANTED. you're inside the mainframe.", d: 550, cls: "bright" },
      { text: "there's nothing here but a wall of green text. figures.", d: 600, cls: "dim" },
      { text: "", d: 100 },
    ], () => unlock("HACKERMAN"));
  };

  const runLockdown = () => {
    setShaking(true);
    playSequence([
      { text: "LOCKDOWN INITIATED. seal the block.", d: 300, cls: "err" },
      { text: "T-MINUS 5…", d: 800, cls: "err" },
      { text: "T-MINUS 4…", d: 800, cls: "err" },
      { text: "T-MINUS 3…", d: 800, cls: "err" },
      { text: "T-MINUS 2…", d: 800, cls: "err" },
      { text: "T-MINUS 1…", d: 800, cls: "err" },
      { text: "…", d: 900 },
      { text: "false alarm. it was just the wind.", d: 500, cls: "bright" },
      { text: "stand down. keep it moving.", d: 400, cls: "dim" },
      { text: "", d: 100 },
    ], () => { setShaking(false); unlock("SURVIVOR"); });
  };

  const doRep = (out) => {
    const next = rep + 1;
    const before = rankFor(rep).name;
    const after = rankFor(next).name;
    setRep(next);
    out.push(L(pick(HOOD_QUOTES), "dim"), L(`rep: ${next}`, "dim"), L(""));
    unlock("FIRST_LOG", out);
    if (after !== before) {
      out.push(L(TROPHY, "banner-line"), L(""), L(`*** RANK UP: ${after} ***`, "gold"), L(""));
      if (next >= 3) unlock("LOCAL", out);
      if (after === RANKS[RANKS.length - 1].name) unlock("KINGPIN", out);
    }
  };

  const run = (raw) => {
    const cmdLine = raw.trim();
    if (busy.current) return;
    push([L(`> ${cmdLine}`, "echo")]);
    if (!cmdLine) return;

    if (game.current.active) {
      const g = game.current;
      const out = [];
      if (cmdLine.toLowerCase() === "quit") {
        g.active = false;
        out.push(L(`you bailed. the number was ${g.target}.`, "err"), L(""));
      } else {
        const n = parseInt(cmdLine, 10);
        if (isNaN(n)) out.push(L("numbers only. (or `quit`)", "dim"));
        else {
          g.tries += 1;
          if (n === g.target) {
            g.active = false;
            out.push(L(TROPHY, "banner-line"), L(""), L(`*** CORRECT in ${g.tries} tries! respect. ***`, "gold"), L(""));
            unlock("LUCKY", out);
          } else out.push(L(n < g.target ? "higher." : "lower.", "bright"));
        }
      }
      push(out);
      return;
    }

    const [cmd, ...rest] = cmdLine.split(/\s+/);
    const arg = rest.join(" ");
    const out = [];
    const c = cmd.toLowerCase();

    usedCmds.current.add(c);
    if (usedCmds.current.size >= 10) unlock("EXPLORER", out);

    switch (c) {
      case "help":
        out.push(L("available commands:", "bright"), L(""));
        HELP.forEach(([cc, d]) => out.push(d === "" ? L(`  ${cc}`, "bright") : L(`  ${cc.padEnd(24)}${d}`, "dim")));
        out.push(L(""));
        break;
      case "about":
        out.push(L(""), L("ROBIN TERMINAL v1.0", "bright"), L("─".repeat(44), "dim"),
          L("a terminal for the block."),
          L("no charts. no noise. just the hood and the code."),
          L(""), L("built with react. earn rep. climb the ranks.", "dim"), L(""));
        break;
      case "lore":
        out.push(L(""), L("THE STORY OF THE HOOD", "bright"), L("─".repeat(44), "dim"),
          L("it started with a handful of logs and a shared"),
          L("promise: stay low, stay loyal, stay early."),
          L(""), L("the ones who showed up first built the block."),
          L("this terminal is their front door. knock right.", "dim"), L(""));
        break;
      case "faq":
        out.push(L(""), L("FREQUENTLY ASKED QUESTIONS", "bright"), L("─".repeat(44), "dim"),
          L("q: what is this?", "bright"), L("a: a terminal. a vibe. a hood.", "dim"), L(""),
          L("q: how do i rank up?", "bright"), L("a: run `rep`. keep showing up.", "dim"), L(""),
          L("q: where's the CA?", "bright"), L("a: header chip, or type `ca`.", "dim"), L(""));
        break;
      case "roadmap":
        out.push(L(""), L("ROADMAP.PLAN", "bright"), L("─".repeat(44), "dim"),
          L("[x] phase 1: open the door"),
          L("[x] phase 2: ranks + mini-games"),
          L("[x] phase 3: achievements + secrets"),
          L("[ ] phase 4: community leaderboard"),
          L("[ ] phase 5: the hood expands"), L(""));
        break;
      case "tips":
        out.push(L(`tip: ${pick(TIPS)}`, "bright"), L(""));
        break;
      case "credits":
        out.push(L(""), L("CREDITS.LOG", "bright"), L("─".repeat(44), "dim"),
          L("concept & direction ....... you"),
          L("engineering ............... react + late nights"),
          L("moral support ............. the block"),
          L(""));
        break;
      case "rep":
        doRep(out);
        break;
      case "stats": {
        const r = rankFor(rep);
        const nextRank = RANKS.find((x) => x.min > rep);
        out.push(L(""), L("OPERATOR STATS", "bright"), L("─".repeat(44), "dim"),
          L(`  rep earned ........... ${rep}`),
          L(`  current rank ......... ${r.name}`, "gold"),
          L(`  next rank ............ ${nextRank ? `${nextRank.name} (at ${nextRank.min})` : "MAXED OUT"}`),
          L(`  achievements ......... ${Object.keys(unlocked).length} / ${Object.keys(ACHIEVEMENTS).length}`),
          L(`  trust level .......... ${trustFor(rep).label}`),
          L(`  session uptime ....... ${fmtUptime(uptime)}`), L(""));
        break;
      }
      case "achievements":
        out.push(L(""), L("ACHIEVEMENTS", "bright"), L("─".repeat(44), "dim"));
        Object.entries(ACHIEVEMENTS).forEach(([k, desc]) =>
          out.push(L(`  [${unlocked[k] ? "x" : " "}] ${desc}`, unlocked[k] ? "gold" : "dim")));
        out.push(L(""));
        break;
      case "guess":
        game.current = { active: true, target: Math.floor(Math.random() * 100) + 1, tries: 0 };
        out.push(L(""), L("GUESS THE NUMBER — 1 to 100", "bright"), L("type a number. `quit` to bail.", "dim"), L(""));
        break;
      case "8ball":
        if (!arg) out.push(L("usage: 8ball <your question>", "dim"), L(""));
        else { out.push(L(`(8) ${pick(EIGHTBALL)}`, "bright"), L("")); unlock("ORACLE", out); }
        break;
      case "dice": {
        const roll = Math.floor(Math.random() * 6);
        out.push(L(DICE_FACES[roll], "banner-line"), L(""), L(`you rolled a ${roll + 1}.`, "bright"), L(""));
        unlock("GAMBLER", out);
        break;
      }
      case "flip": {
        const side = Math.random() > 0.5 ? "HEADS" : "TAILS";
        out.push(L(`  .-----.\n |  ${side === "HEADS" ? "(o o)" : " ~~~ "}  |\n  '-----'`, "banner-line"), L(`${side}.`, "bright"), L(""));
        unlock("GAMBLER", out);
        break;
      }
      case "joke":
        out.push(L(pick(JOKES), "bright"), L(""));
        break;
      case "fortune":
        out.push(L(`fortune: ${pick(FORTUNES)}`, "bright"), L(""));
        break;
      case "cowsay":
        out.push(L(COW, "banner-line"), L(""));
        break;
      case "hack":
        push(out); runHack(); return;
      case "lockdown":
        push(out); runLockdown(); return;
      case "matrix":
        setMatrixOn((m) => !m);
        out.push(L(matrixOn ? "rain stopped." : "wake up. the hood has you.", "dim"), L(""));
        if (!matrixOn) unlock("NEO", out);
        break;
      case "banner":
        out.push(L(BANNER, "banner-line"), L(""));
        break;
      case "hoodie":
        out.push(L(HOODIE, "banner-line"), L(""));
        break;
      case "ls":
        out.push(L(FILES.join("   "), "bright"), L(""));
        break;
      case "cat": {
        if (!arg) { out.push(L("usage: cat <file>", "dim")); break; }
        const known = {
          "manifesto.txt": "we move quiet. we move together. we move early.",
          "the_plan.md": "# the plan\n1. show up\n2. stay down\n3. don't fumble it",
          "readme.hood": "HOOD TERMINAL — keep your hood up, keys closer.",
          "keep_low.sh": "#!/bin/sh\necho \"nothing to see here.\"\nexit 0",
          "lore.dat": "encrypted. try the `lore` command instead.",
          "roadmap.plan": "try the `roadmap` command for the readable version.",
          "tips.txt": "try the `tips` command. it rotates.",
          "credits.log": "try the `credits` command.",
        };
        const content = known[arg.toLowerCase()];
        out.push(content ? L(content) : L(`cat: ${arg}: no such file (check ls)`, "err"), L(""));
        break;
      }
      case "whoami":
        out.push(L(`guest@robin — rank: ${rankFor(rep).name}`, "bright"), L(""));
        break;
      case "date":
        out.push(L(new Date().toString(), "bright"), L(""));
        break;
      case "echo":
        out.push(L(arg || "", "bright"), L(""));
        break;
      case "ca":
        out.push(L(`CA: ${CA}`, "bright"), L("tip: click the CA chip in the header to copy it.", "dim"), L(""));
        break;
      case "twitter":
      case "x":
        if (TWITTER_URL) { out.push(L("opening the bird app…", "dim"), L("")); window.open(TWITTER_URL, "_blank", "noopener"); }
        else out.push(L("twitter: coming soon. stay tuned.", "dim"), L(""));
        break;
      case "theme":
        out.push(L("the hood is monochrome. one color. total commitment.", "dim"), L(""));
        break;
      case "history":
        history.slice(-10).forEach((h, i) => out.push(L(`  ${i + 1}  ${h}`, "dim")));
        out.push(L(""));
        break;
      case "sudo":
        out.push(L("nice try. in the hood, respect isn't a flag you pass.", "err"), L(""));
        break;
      case "clear":
        setLines([]);
        return;
      default:
        out.push(L(`command not found: ${c} — type \`help\``, "err"), L(""));
    }
    push(out);
  };

  const submit = (v) => {
    setHistory((h) => (v.trim() ? [...h, v] : h));
    setHistIdx(-1);
    setInput("");
    run(v);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") submit(input);
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHistIdx((idx) => {
        const next = idx === -1 ? history.length - 1 : Math.max(0, idx - 1);
        setInput(history[next] ?? "");
        return next;
      });
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHistIdx((idx) => {
        if (idx === -1) return -1;
        const next = idx + 1;
        if (next >= history.length) { setInput(""); return -1; }
        setInput(history[next]);
        return next;
      });
    }
  };

  const clickCmd = (cmdText) => { submit(cmdText); inputRef.current?.focus(); };
  const focusInput = () => inputRef.current?.focus();

  const copyCA = (e) => {
    e.stopPropagation();
    if (navigator.clipboard) navigator.clipboard.writeText(CA).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const openTwitter = (e) => {
    e.stopPropagation();
    if (TWITTER_URL) window.open(TWITTER_URL, "_blank", "noopener");
    else push([L("twitter: coming soon. stay tuned.", "dim"), L("")]);
  };

  const trust = trustFor(rep);
  const rank = rankFor(rep);
  const badgeCount = Object.keys(unlocked).length;
  const phosColor = "#CCFF00";

  return (
    <div className={`crt${shaking ? " shake" : ""}`} onClick={focusInput}>
      <div className="boot-flash" aria-hidden="true" />
      <div className="flicker-layer" aria-hidden="true" />
      {matrixOn && <MatrixRain color={phosColor} />}
      <SideStars />
      <img className="robin" src="/robin.png" alt="Robin Hood" aria-hidden="true" />
      <img className="robin-left" src="/robin.png" alt="" aria-hidden="true" />

      <div className="hdr">
        <span className="title">░ ROBIN TERMINAL v1.0 ░</span>
        <button className="ca-chip" onClick={copyCA} title="click to copy">
          CA: <b>{copied ? "COPIED!" : CA}</b>
        </button>
        <span className={`gauge${trust.warn ? " warn" : ""}`}>TRUST: <b>{trust.label}</b></span>
        <span className="gauge">RANK: <b>{rank.name}</b></span>
        <span className="gauge">BADGES: <b>{badgeCount}/{Object.keys(ACHIEVEMENTS).length}</b></span>
        <span className="gauge">UPTIME: <b>{fmtUptime(uptime)}</b></span>
        <button className="tw-btn" onClick={openTwitter}>[ TWITTER ]</button>
      </div>

      <div className="screen" ref={screenRef} aria-live="polite">
        {lines.map((ln) => (
          <div key={ln.id} className={ln.cls === "banner-line" ? "banner" : `line ${ln.cls}`}>
            {ln.cls === "echo" ? (
              <>
                <span className="prompt-sigil">&gt; </span>
                <span className="cmd-echo">{ln.text.slice(2)}</span>
              </>
            ) : ln.text}
          </div>
        ))}
      </div>

      {booted && (
        <>
          <div className="btn-panel" onClick={(e) => e.stopPropagation()}>
            {BUTTON_GROUPS.map((g) => (
              <div className="btn-group" key={g.label}>
                <span className="glabel">{g.label}</span>
                {g.cmds.map((cmdText) => (
                  <button key={cmdText} className="term-btn" onClick={() => clickCmd(cmdText)}>
                    [{cmdText.split(" ")[0].toUpperCase()}]
                  </button>
                ))}
                {g.label === "FUN" && (
                  <button className="term-btn danger" onClick={() => clickCmd("lockdown")}>[LOCKDOWN]</button>
                )}
                {g.label === "SYS" && (
                  <button className="term-btn danger" onClick={() => clickCmd("clear")}>[CLEAR]</button>
                )}
              </div>
            ))}
          </div>

          <div className="input-row">
            <span className="sigil">guest@<b>robin</b>:~$</span>
            <input
              ref={inputRef}
              className="term-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal command input"
            />
          </div>
        </>
      )}

      <div className="strip">
        <span><span className="ok">●</span> ONLINE</span>
        <span>REP: {rep}</span>
        <span className="au">BADGES: {badgeCount}/{Object.keys(ACHIEVEMENTS).length}</span>
        <span className={trust.warn ? "hot" : ""}>TRUST: {trust.label}</span>
        <span>MATRIX: {matrixOn ? "RAINING" : "STANDBY"}</span>
      </div>
    </div>
  );
}