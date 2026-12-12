// All the site's words live here.
export const siteConfig = {
  name: "Huzafa Zahoor",
  role: "Unity / C# developer, 4 years. PC, Xbox and mobile.",
  credits:
    "Now at FRAG Games on Bolt Action (Slitherine, Steam). Before that: the Xbox port of Dastaan, an 8-player online horse racer on Photon PUN2, and mobile games. Freelance: Euchre Freekz, a live online card game.",
  description:
    "Unity / C# developer, 4 years. Bolt Action (Slitherine), Dastaan Xbox port, Photon multiplayer, mobile. Three games you can play in the browser.",
  accentColor: "#f5b841",
  social: {
    email: "huzafazahoor1@gmail.com",
    github: "https://github.com/huzafazahoor",
    upwork: "https://www.upwork.com/freelancers/~011952108a523abedb",
    upworkRating: "5.0",
  },

  about:
    "I've written Unity games professionally since 2022, at four studios and as a freelancer. Most of that work is gameplay code and online multiplayer: Photon PUN2 for an 8-player horse racer at Coeus, Photon Fusion for Euchre Freekz. At FRAG Games I work on Bolt Action for Slitherine, and I ported Dastaan from PC to Xbox. The three games on the Games page are my own projects; two of them have public source on GitHub.",
  stack: [
    "Unity, C#. Photon Fusion 2, PUN2, Mirror. Supabase.",
    "Platforms: PC (Steam), Xbox, Android, iOS, WebGL. Tools: Unity Profiler, DOTween, UniTask, NUnit.",
  ],
  education: "BS Computer Science, FAST-NUCES, 2019–2023.",

  // Playable games. The Games page sorts them by download size and loads the lightest first.
  games: [
    {
      slug: "arena-racer",
      name: "Arena Racer",
      pill: "Online multiplayer",
      summary: "Six-car online racer on Photon Fusion 2. Bots fill empty seats; players take them over.",
      sizeMb: 11.5,
      poster: "/games/arena-racer/poster.jpg",
      background: "#0d0e11",
      description:
        "A six-car racer that runs in your browser. Bots fill every empty seat, so a race starts straight away, and anyone who opens the page joins the same race.",
      tryThis:
        "Open the two-clients page, then close one of the windows: the bot takes that car back and the race carries on. Press Tab in either window for the netcode view.",
      hard: [
        ["Late join takes over a bot.", "Fusion 2 in Shared mode. Every seat is a networked car; a player who joins mid-race is handed state authority of a bot's car. When a player leaves, the master client included, the remaining clients take authority back and the bots drive those cars again. The race doesn't restart."],
        ["Remote cars.", "Proxies are drawn interpolated between snapshots. Car-to-car collisions use the newest snapshot moved forward by its age, so you don't hit a car where it was a few ticks ago."],
        ["Timing.", "Line crossings are timed to a fraction of a tick, so lap times and finishing order don't depend on where the 64 Hz tick boundaries fall."],
        ["Dev View.", "Shows the interpolation timeline, ping, measured send and receive rates, and bandwidth, rather than the config values."],
      ],
      tags: ["Unity 6", "C#", "Photon Fusion 2", "WebGL"],
      credit: "",
      links: [
        { label: "Two clients side by side", href: "/games/arena-racer/duo.html" },
        { label: "Source on GitHub", href: "https://github.com/huzafazahoor/arena-racer" },
      ],
    },
    {
      slug: "rebound",
      name: "Rebound",
      pill: "Game AI",
      summary: "Tank battle with bouncing shells, played by AI teams. Retune the AI mid-match.",
      sizeMb: 13.4,
      poster: "/games/rebound/poster.jpg",
      background: "#121a2b",
      description:
        "A top-down tank battle where shells bounce off walls. It plays itself: every match puts two new AI teams on a new map.",
      tryThis:
        "Press Tab to see each tank's plan, open Tuning to change the AI and the rules mid-fight, or click a tank to drive it.",
      hard: [
        ["Tactical positioning.", "Each tank scores every reachable tile (from a distance field) for range, cover and exposure, and keeps its choice for a while instead of re-picking every frame. Teammates share a board so they spread out."],
        ["Shots.", "The AI calls the same shell code the game uses (grid DDA with bounces) to find bank shots and lead moving targets, and checks where a shell ends up if the target dodges before it fires."],
        ["Testable simulation.", "The sim is a plain C# assembly with no UnityEngine references, at a fixed 60 Hz and seeded per match. NUnit EditMode tests cover the shell physics, map generator and AI, including tests that play whole AI rounds and fail on stuck or dithering tanks."],
      ],
      tags: ["Unity 6", "C#", "Game AI", "NUnit", "WebGL"],
      credit: "Art: Kenney (CC0). UI art: Layer Lab GUI Pro.",
      links: [{ label: "Source on GitHub", href: "https://github.com/huzafazahoor/rebound" }],
    },
    {
      slug: "minesweeper",
      name: "MineSweeper",
      pill: "Performance",
      summary: "Picture-reveal MineSweeper on boards up to 1024 × 1024, with pooled cell views.",
      sizeMb: 20.7,
      poster: "/games/minesweeper/poster.jpg",
      background: "#0d0e11",
      description:
        "Picture-reveal MineSweeper: every safe cell you open paints in a piece of a picture. Grids go from 16 × 16 to 1024 × 1024 (1,048,576 cells), with a slider for how many mines.",
      tryThis:
        "Pick 1024 × 1024, press Tab for Dev View and zoom out: the frame shows which cells have a view, and the pool counts update as you go.",
      hard: [
        ["Virtualized board.", "The grid is a plain struct array, 8 bytes a cell. About a thousand pooled cell views are rebound to whatever is on screen, so the view count depends on the screen, not the board size. How far you can zoom out is capped by that view budget."],
        ["Input.", "Clicks, holds, pinches and the wheel go through one handler that maps the pointer to a cell, instead of a handler on every view."],
      ],
      tags: ["Unity 6", "C#", "UGUI", "Object pooling", "WebGL"],
      credit: "Source available on request.",
      links: [],
    },
  ],

  // Shipped and credited work, best first.
  work: [
    {
      name: "Bolt Action",
      description: "Turn-based WWII tactics for Slitherine, based on Warlord Games' tabletop rules. I work on it as a Unity developer at FRAG Games.",
      meta: "FRAG Games · PC (Steam) · 2026",
      link: { label: "Steam", href: "https://store.steampowered.com/app/3856030/Bolt_Action/" },
    },
    {
      name: "Dastaan, Xbox port",
      description: "Ported the PC game to Xbox. Cut GC allocations by about 40% with object pooling.",
      meta: "FRAG Games · Xbox",
      link: null,
    },
    {
      name: "Euchre Freekz",
      description: "Live online card game, built freelance: real-time tables on Photon Fusion, accounts and data on Supabase.",
      meta: "Freelance · WebGL and iOS",
      link: { label: "euchrefreekz.com", href: "https://euchrefreekz.com/" },
    },
    {
      name: "8-player horse racing",
      description: "Online racing for up to 8 players on Photon PUN2, with rider and horse animation kept in sync.",
      meta: "Coeus Solutions · Mobile",
      link: null,
    },
  ],
  mobileTitles: [
    ["Galactic Acers (idle)", "Coeus Solutions"],
    ["Highway Frenzy", "Rift Games"],
    ["Football Somo", "Rift Games"],
    ["5 car-parking and driving sims", "Verx Solutions"],
    ["Urdu Word Scramble", "Verx Solutions"],
  ],

  experience: [
    { company: "FRAG Games", title: "Unity Developer", dates: "Apr 2025 – now" },
    { company: "Coeus Solutions", title: "Unity Developer", dates: "Sep 2023 – Mar 2025" },
    { company: "Rift Games", title: "Unity Developer", dates: "May – Aug 2023" },
    { company: "Verx Solutions", title: "Unity Developer", dates: "Aug 2022 – Apr 2023" },
  ],

  contact:
    "I take freelance Unity work: online multiplayer (Photon Fusion, PUN2), porting, and performance work on existing projects.",
};

export type Game = (typeof siteConfig.games)[number];
