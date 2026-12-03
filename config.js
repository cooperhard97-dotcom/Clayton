/* ==========================================================
   CLAYTON COUNTY ROLEPLAY - SITE SETTINGS
   Edit anything in this file. You never need to touch the
   other files unless you want to change the design.
   Save the file, then refresh the page.
   ========================================================== */

window.SITE = {

  /* ---------- NAME & LOGO ---------- */
  name: "Clayton County Roleplay",
  nameTop: "Clayton",          // navbar + footer: bold first word
  nameBottom: "County Roleplay", // navbar + footer: rest of the name
  heroTitleTop: "Clayton",     // big hero text, line 1
  heroTitleBottom: "County",   // big hero text, line 2 (outlined)
  logo: "img/logo.png",        // replace img/logo.png with your own file
  favicon: "img/logo.png",

  /* ---------- COLORS ---------- */
  colors: {
    background: "#0e0f12",
    surface:    "#16181d",
    border:     "#262a32",
    text:       "#f2f3f5",
    muted:      "#9aa0ab",
    accent:     "#d6293e"       // buttons + highlights
  },

  /* ---------- SEO / PAGE TEXT ---------- */
  pageTitle: "Clayton County Roleplay | ER:LC Community",
  description: "Clayton County Roleplay is a serious ER:LC roleplay community set in Clayton County, Georgia. Six departments and a Discord that never sleeps.",
  tagline: "Serious ER:LC roleplay in Clayton County, Georgia. Take a call, run a scene, live a life.",
  location: "Clayton County",   // used in "Right now in ___."
  serverCode: "CHANGEME",       // your ER:LC server code
  footerBlurb: "A serious, community-run ER:LC roleplay server set in Clayton County, Georgia.",
  disclaimer: "Not affiliated with Roblox, Police Roleplay Community or any real government agency.",

  /* ---------- LINKS ---------- */
  links: {
    discord: "https://discord.gg/CHANGEME",
    play:    "https://www.roblox.com/games/2534724415",   // your ER:LC join link
    roblox:  "https://www.roblox.com/communities/0",
    tiktok:  "https://www.tiktok.com/@CHANGEME"
  },

  /* Discord invite code (the part after discord.gg/). Used to show the
     live "online in the Discord" and member counts. Leave "" to hide. */
  discordInviteCode: "CHANGEME",

  /* ---------- NAVIGATION BAR ---------- */
  nav: [
    { label: "Home",        href: "#top" },
    { label: "CAD",         href: "#tech" },
    { label: "Departments", href: "#departments" },
    { label: "Marketplace", href: "#" },
    { label: "App",         href: "#tech" },
    { label: "Feedback",    href: "#help" }
  ],

  /* ---------- SCROLLING DEPARTMENT BAR ---------- */
  ticker: ["Sheriff", "State Patrol", "Clayton PD", "Fire Rescue", "DOT", "911 Dispatch"],
  tickerSentence: "Sheriff, State Patrol, Clayton PD, Fire Rescue, DOT and 911 Dispatch.",

  /* ---------- "PICK YOUR ROLE" CARDS ---------- */
  rolesTitle: "Pick your role.",
  rolesText: "Every department has its own ranks, training and Discord. Start as a civilian or jump straight in.",
  roles: [
    { title: "Law enforcement", text: "CCSO, GSP, Clayton PD", href: "#departments" },
    { title: "Fire and Rescue", text: "Fires, crashes, medical", href: "#departments" },
    { title: "911 Dispatch",    text: "Run the calls",           href: "#departments" },
    { title: "DOT",             text: "Tows and roadwork",       href: "#departments" },
    { title: "Civilian",        text: "Jobs, cars, a life",      href: "#tech" }
  ],

  /* ---------- LIVE STATS ("Right now in ...") ----------
     Players / radio / queue can't be read automatically without a server,
     so type your own numbers here, or set them to "-" to hide the figure. */
  stats: [
    { value: "-", label: "Players in game" },
    { value: "-", label: "On the radio" },
    { value: "-", label: "Waiting to join" }
  ],

  /* ---------- "OUR OWN TECH" SECTION ---------- */
  techTitle: "One city. Our own tech.",
  tech: [
    { title: "The CAD",   text: "Live calls, units, plates and warrants on one screen." },
    { title: "The radio", text: "Push to talk with every department, on desktop or the web." },
    { title: "The phone", text: "Call 911, text, bank and more, all in character." }
  ],
  techButtons: [
    { label: "Open the CAD", href: "#" },
    { label: "Get the app",  href: "#" }
  ],

  /* ---------- IMAGES ---------- */
  heroImage: "",   // optional: e.g. "img/hero.jpg" (wide photo for the top)
  sceneImage: "",  // optional: e.g. "img/scene.jpg" (photo under the tech section)
  sceneAlt: "Clayton County units at a taped-off scene at night",

  /* ---------- "NEED SOMETHING?" LINKS ---------- */
  helpTitle: "Need something?",
  help: [
    { label: "In-game staff application",     href: "#" },
    { label: "Discord staff application",     href: "#" },
    { label: "Appeal an in-game moderation",  href: "#" },
    { label: "Appeal a Discord moderation",   href: "#" },
    { label: "Your moderations",              href: "#" },
    { label: "Report a staff member",         href: "#" },
    { label: "Get support",                   href: "#" }
  ],

  /* ---------- DEPARTMENTS PAGE SECTION ---------- */
  departmentsTitle: "Departments",
  departments: [
    { id: "ccso", name: "Clayton County Sheriff's Office", short: "CCSO", text: "County patrol, warrants and the jail.", discord: "#" },
    { id: "gsp",  name: "Georgia State Patrol",            short: "GSP",  text: "Highways, interstates and traffic stops.", discord: "#" },
    { id: "ccpd", name: "Clayton County Police",           short: "CCPD", text: "City patrol and criminal investigations.", discord: "#" },
    { id: "ccfd", name: "Clayton County Fire & Rescue",    short: "CCFD", text: "Fires, crashes and medical calls.", discord: "#" },
    { id: "dot",  name: "Department of Transportation",    short: "DOT",  text: "Tows, roadwork and traffic control.", discord: "#" },
    { id: "dispatch", name: "911 Dispatch",                short: "911",  text: "Take the calls and run the radio.", discord: "#" }
  ],

  /* ---------- BOTTOM CALL TO ACTION ---------- */
  ctaTitle: "Ready for your first shift?",

  /* ---------- FOOTER LINKS ---------- */
  footerExplore: [
    { label: "CAD",             href: "#tech" },
    { label: "Departments",     href: "#departments" },
    { label: "Marketplace",     href: "#" },
    { label: "News",            href: "#" },
    { label: "Docs",            href: "#" },
    { label: "System Status",   href: "#" },
    { label: "Bug Reports & Suggestions", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy",  href: "#" }
  ],
  footerConnect: [
    { label: "Discord",          key: "discord" },
    { label: "Roblox group",     key: "roblox" },
    { label: "TikTok",           key: "tiktok" },
    { label: "Play ER:LC",       key: "play" }
  ]
};
