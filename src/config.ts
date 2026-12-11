// All the site's words live here. Sections with an empty list are hidden.
export const siteConfig = {
  name: "Huzafa Zahoor",
  title: "Unity / C# Game Developer · 4+ years",
  tagline: "Gameplay systems, online multiplayer, console porting and performance.",
  description:
    "Unity / C# game developer, 4+ years. Bolt Action (Slitherine), Xbox porting, Photon multiplayer, mobile. Playable WebGL games.",
  accentColor: "#d99a1e",
  social: {
    email: "huzafazahoor1@gmail.com",
    github: "https://github.com/huzafazahoor",
    upwork: "https://www.upwork.com/freelancers/~011952108a523abedb",
  },
  aboutMe:
    "I'm a Unity developer who has shipped on PC, Xbox and mobile. Most of my work is gameplay systems and online multiplayer, and I like the hard parts: netcode that holds up when players come and go, AI that plans instead of reacting, and code that stays fast on weak hardware. The games on this site run in your browser, so you can judge the work by playing it.",
  skills: [
    "Unity",
    "C#",
    "Photon Fusion / PUN2",
    "Mirror",
    "Supabase",
    "Xbox porting",
    "Profiling and pooling",
    "Game AI",
    "DOTween",
    "UniTask",
    "Android / iOS",
  ],

  // Playable games, lightest download first: the Games page loads them in this order.
  games: [
    {
      slug: "arena-racer",
      name: "Arena Racer",
      pill: "Online multiplayer",
      sizeMb: 11.5,
      poster: "/games/arena-racer/poster.jpg",
      background: "#0d0e11",
      description:
        "A six-car racer that runs in your browser. Bots fill every empty seat, so a race starts straight away. Open it in a second window and you're racing yourself online. Press Tab to see the netcode live.",
      hard: [
        ["Hot-join by authority hand-off.", "A player who joins takes over a bot's car mid-race. When anyone leaves, the host included, the remaining players take back their cars and the bots, and the race carries on."],
        ["Smooth remote cars.", "Other cars are drawn between network snapshots. Collisions use where a car is now, not where its last snapshot said it was."],
        ["One clock for everyone.", "Laps and finishes are timed on the shared network tick, down to a fraction of a tick, so every screen agrees on who won."],
      ],
      tags: ["Unity 6", "C#", "Photon Fusion 2", "WebGL"],
      links: [
        { label: "Two clients side by side", href: "/games/arena-racer/duo.html" },
        { label: "Source on GitHub", href: "https://github.com/huzafazahoor/arena-racer" },
      ],
    },
    {
      slug: "rebound",
      name: "Rebound",
      pill: "Game AI",
      sizeMb: 13.4,
      poster: "/games/rebound/poster.jpg",
      background: "#121a2b",
      description:
        "A top-down tank battle where shells bounce off walls. It plays itself: every match puts two new AI teams on a new map. Open Tuning to change the AI and the rules mid-fight, click any tank to drive it, and press Tab to see what each AI is thinking.",
      hard: [
        ["AI that plans, not just reacts.", "Each tank scores every tile it can reach for range, cover and exposure, then sticks to its choice. Teammates share a board so they don't crowd the same spot."],
        ["Bank shots and dodging.", "The AI uses the game's own shell physics to find shots off the walls and to aim ahead of a moving target, and checks where a shell would go before firing."],
        ["A simulation you can test.", "Plain C# at a fixed 60 Hz with no Unity code inside. Every match comes from a seed, and 45 automated tests play whole AI rounds."],
      ],
      tags: ["Unity 6", "C#", "Game AI", "Deterministic simulation", "NUnit", "WebGL"],
      links: [{ label: "Source on GitHub", href: "https://github.com/huzafazahoor/rebound" }],
    },
    {
      slug: "minesweeper",
      name: "MineSweeper",
      pill: "1,048,576 cells",
      sizeMb: 20.7,
      poster: "",
      background: "#0d0e11",
      description:
        "Picture-reveal Minesweeper: every safe cell you open paints in a piece of a picture. Pick a grid from 16 × 16 up to 1024 × 1024 and set how many mines you want. Press Tab for Dev View and watch the object pool at work.",
      hard: [
        ["Virtualized board.", "The grid is a plain struct array, 8 bytes a cell. About a thousand pooled cell views are bound to whatever is on screen, so a million-cell board draws as cheaply as a small one."],
        ["View budget.", "How far you can zoom out depends on how many views the screen would need, so the pool never balloons."],
        ["One input handler.", "Clicks, holds, pinches and the wheel are mapped from the pointer position to a cell, instead of a handler on every view."],
      ],
      tags: ["Unity 6", "C#", "UGUI virtualization", "Object pooling", "WebGL"],
      links: [],
    },
  ],

  // Shipped and credited work, best first.
  projects: [
    {
      name: "Bolt Action",
      description: "Turn-based WWII tactics for Slitherine, based on Warlord Games' tabletop rules.",
      link: "https://store.steampowered.com/app/3856030/Bolt_Action/",
      skills: ["FRAG Games", "PC (Steam)", "2026"],
    },
    {
      name: "Dastaan: Xbox port",
      description: "Ported the PC game to Xbox. Cut GC allocations about 40% with object pooling.",
      link: "",
      skills: ["FRAG Games", "Xbox", "Optimization"],
    },
    {
      name: "Euchre Freekz",
      description: "Live online card game, built freelance. Real-time multiplayer with accounts and a backend.",
      link: "https://euchrefreekz.com/",
      skills: ["Photon Fusion", "Supabase", "WebGL", "iOS"],
    },
    {
      name: "8-player Horse Racing",
      description: "Online racing for up to 8 players, with synced rider and horse animation.",
      link: "",
      skills: ["Coeus Solutions", "Photon PUN2", "Mobile"],
    },
    {
      name: "Galactic Acers",
      description: "Idle / incremental mobile game.",
      link: "",
      skills: ["Coeus Solutions", "Mobile"],
    },
  ],
  mobileTitles: [
    ["Highway Frenzy", "Rift Games"],
    ["Football Somo", "Rift Games"],
    ["5 car-parking and driving sims", "Verx Solutions"],
    ["Urdu Word Scramble", "Verx Solutions"],
  ],

  experience: [
    { company: "FRAG Games", title: "Unity Developer", dateRange: "Apr 2025 – now", bullets: ["Bolt Action for Slitherine (PC, Steam).", "Ported Dastaan from PC to Xbox; cut GC allocations about 40% with object pooling."] },
    { company: "Coeus Solutions", title: "Unity Developer", dateRange: "Sep 2023 – Mar 2025", bullets: ["8-player online horse racing with Photon PUN2.", "Galactic Acers, an idle mobile game."] },
    { company: "Rift Games", title: "Unity Developer", dateRange: "May – Aug 2023", bullets: ["Highway Frenzy and Football Somo for mobile."] },
    { company: "Verx Solutions", title: "Unity Developer", dateRange: "Aug 2022 – Apr 2023", bullets: ["Five car-parking and driving sims, and Urdu Word Scramble, for mobile."] },
  ],
  education: [
    { school: "FAST-NUCES", degree: "BS Computer Science", dateRange: "2019 – 2023", achievements: [] as string[] },
  ],
};

export type Game = (typeof siteConfig.games)[number];
