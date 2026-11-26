/* ==================================================================
   EDIT THIS FILE — every piece of portfolio content lives here.
   The game reads it on load; you never need to touch the other JS.
   ================================================================== */
window.PORTFOLIO = {
  name: "Devroop",
  title: "SDE | AI/ML | Full Stack",
  professor: "Oak",          // the lab professor's name
  photo: "",                   // e.g. "assets/me.jpg" — auto-pixelated. "" = initials badge

  /* ---------- LEFT ORB : ABOUT ME ---------- */
  about: {
    types: ["SDE", "AI/ML", "Full Stack"],   // shown as type badges
    location: "Bengaluru,India",
    level: 3,                          // shown as LV.3 (years of experience, age, anything)
    likes: "Coffee,clean code,games",
    bio: [
      "Hi! I'm a developer who loves turning ideas into fast, friendly products. I love to learn and build new things.",
      "Currently focused on how to figuring out life and AI to make stuffs easier for people around.",
      "I love Pokemon."
    ]
  },

  /* ---------- MIDDLE ORB : PROJECTS ----------
     Each project gets its own pixel creature, generated from its name. */
  projects: [
    {
      name: "wt - Local Weight Tool",
      sprite: "emberkit",       // hand-drawn sprite (built-ins: emberkit, citeowl, oculynx, ace, tensortoise); omit to auto-generate one
      types: ["Python", "CLI", "Docker"],
      summary: "A Typer CLI that plans, builds and serves local LLM weights using llama.cpp Docker images.",
      description: [
        "Running local models means juggling weights, Docker images and ports by hand. wt wraps that into one CLI so you don't have to.",
        "It has commands to install, doctor, info, plan, build, serve, stop, list and clean. It works with llama.cpp Docker images and keeps its state in ~/.wt/.",

      ],
      live: "",                 // ignored when `battle` is set: LIVE DEMO starts the battle instead
      code: "https://github.com/Mazinho123/Weight-normalizer",

      /* LIVE DEMO battle. List `moves` in the CORRECT order; the game shuffles
         them in the menu. Using them in this order defeats the foe.
         {PLAYER} {FOE} {RIVAL} can be used inside any line. */
      battle: {
        player: "WT",
        playerLevel: 50,
        rival: "RIVAL",
        foe: "OPEN-SOURCE MODEL",
        foeSprite: "tensortoise",
        foeLevel: 70,
        foeMove: "OPENSOURCED WEIGHTS",
        foeLines: [
          "Billions of raw parameters crash into {PLAYER}!",
          "A flood of unquantized weights fills the disk!",
          "Gigabytes of full-precision tensors hit {PLAYER}!"
        ],
        moves: [
          {
            name: "wt install",
            usage: "wt install",
            desc: "Checks Docker and pulls the right llama.cpp image for your GPU.",
            success: "Docker checked! The right llama.cpp image for your GPU was pulled.",
            fail: "Out of order! The setup isn't done yet.",
            already: "Docker and the image are already set up. Nothing changed!"
          },
          {
            name: "wt plan",
            usage: "wt plan <path>",
            desc: "Shows the build plan with time and disk estimates.",
            success: "The build plan is ready, with time and disk estimates!",
            fail: "Out of order! Run wt install first."
          },
          {
            name: "wt build",
            usage: "wt build <path> [-o dir]",
            desc: "Runs the full pipeline: extract, convert, quantize.",
            success: "Extracting... converting... quantizing! The weights shrink into a .gguf!",
            fail: "Out of order! There's no build plan yet. Try wt plan first."
          },
          {
            name: "wt serve",
            usage: "wt serve <path.gguf>",
            desc: "Serves the model on port 8080 with an OpenAI-style API.",
            success: "The model is live on port 8080 with an OpenAI-style API!",
            fail: "Out of order! There's no .gguf to serve yet. Build it first."
          }
        ],
        rivalLose: ["{RIVAL}: What?! You got it running locally in four commands?!"],
        rivalWin: ["{RIVAL}: Ha! Wrong order. Those weights are too heavy for you!"],
        hint: ["Hint: set it up, plan it, build it, then serve it!"],
        win: "It's a CLI tool so no live demo available, please make do with this!"
      }
    },
    {
      name: "Better-RAG",
      sprite: "citeowl",
      types: ["Python", "AI", "RAG", "FastAPI"],
      summary: "An agentic RAG pipeline that answers questions from your documents with citations and a confidence score.",
      description: ["Reads PDF, DOCX, HTML and TXT files, splits them into chunks, and indexes them for vector and keyword search.",
        "Combines vector search and BM25 with Reciprocal Rank Fusion, then reranks results with a cross-encoder.",
        "A router and planner break hard questions into steps, and an LLM judge checks if the evidence is enough before answering.",
        "Drafts answers with citations, verifies claims, and abstains when confidence is low.",
        "Built with FastAPI (/ingest, /query, /health), ChromaDB, and Groq with an Ollama fallback."],
      live: "",
      code: "https://github.com/Mazinho123/Better-RAG-"
    },
    {
      name: "Gaze Deviation & Proctoring Detection",
      sprite: "oculynx",
      types: ["Python", "AI", "Computer Vision", "OpenCV", "MediaPipe"],
      summary: "A proctoring proof of concept that tracks head pose, eye closure and gaze in real time to flag suspicious behavior during online exams.",
      description: [
        "Uses MediaPipe Face Mesh to track head pose, sustained eye closure and downward gaze on every frame.",
        "Includes an on-demand iris-based gaze test that checks the user is looking at the screen, with a 6-second observation window before a PASS or FAIL.",
        "A sliding-window phone-cheating detector scores 11 pupil, blink, fixation and gaze features into a 0 to 100 suspicion score, and logs an incident above 55.",
        "Thresholds adapt automatically to camera resolution (720p or 480p) to reduce false alerts.",
        "Works with live webcam or pre-recorded video, with a live dashboard and incident log."
      ],
      live: "",                 // no demo yet: LIVE DEMO is hidden, only SOURCE CODE shows
      code: "https://github.com/Mazinho123/Gaze_deviation_detection-"
    }
  ],

  /* ---------- RIGHT ORB : SKILLS ----------
     Each key becomes a tab. level is 0-100 (drawn as a stat bar). */
  // Levels are a self-rating (0-100): tune them to how you'd defend each one in an interview.
  // The Champion battle's STACK SCAN quotes the top skill from each tab.
  skills: {
    "Languages": [
      { name: "Python", level: 90 },
      { name: "C/C++", level: 90 },
      { name: "HTML & CSS", level: 75 },
      { name: "JavaScript", level: 70 },
      { name: "TypeScript", level: 65 },
      { name: "C#", level: 50 }
    ],
    "AI/ML": [
      { name: "LLMs & RAG", level: 88 },
      { name: "AI Agents", level: 80 },
      { name: "pandas & NumPy", level: 80 },
      { name: "Local LLMs", level: 78 },
      { name: "Computer Vision", level: 75 },
      { name: "scikit-learn", level: 72 },
      { name: "LangChain", level: 65 },
      { name: "TensorFlow", level: 55 }
    ],
    "Backend": [
      { name: "FastAPI", level: 88 },
      { name: "REST & SSE APIs", level: 80 },
      { name: "Vector DBs", level: 75 },
      { name: "Async Python", level: 70 },
      { name: "Flask", level: 65 },
      { name: "Redis", level: 60 }
    ],
    "Frontend": [
      { name: "Tailwind CSS", level: 68 },
      { name: "React", level: 65 },
      { name: "Next.js", level: 62 }
    ],
    "Tools": [
      { name: "Git & GitHub", level: 85 },
      { name: "CLI tools (Typer)", level: 80 },
      { name: "Docker", level: 75 },
      { name: "Jupyter", level: 75 },
      { name: "pytest", level: 60 }
    ]
  },

  /* ---------- CHAMPION INTERVIEW BATTLE ----------
     The visitor picks a challenger (their hiring role) and asks interview
     questions. You are the CHAMPION: for each question the right party member
     comes out and answers with a real feature. Every good answer lowers the
     challenger's DOUBT; at zero they're convinced and the contact card opens.
     Tokens: {NAME} {CH} (challenger) {CHAMP} (CHAMPION + your name) {SKILLS} (your top skills). */
  champion: {
    title: "CHAMPION",
    lead: "ace",                       // party member sent out first
    intro: ["Ask your toughest interview questions. Every good answer lowers your DOUBT!"],

    // Your side. `project` = index into projects above (used for the SOURCE CODE critical hit).
    party: [
      {
        id: "ember", name: "EMBERKIT", sprite: "emberkit", project: 0, types: ["Fire", "Systems"],
        moves: {
          "wt install": "It checks Docker and pulls the right llama.cpp image for your GPU.",
          "wt plan": "It shows the build plan with time and disk estimates before anything runs.",
          "wt build": "It runs the full pipeline: extract, convert, quantize.",
          "wt serve": "One command serves the model locally on port 8080 with an OpenAI-style API. No cloud needed!"
        }
      },
      {
        id: "owl", name: "CITEOWL", sprite: "citeowl", project: 1, types: ["Psychic", "Knowledge"],
        moves: {
          "HYBRID SEARCH": "Vector search and BM25 run together, fused with Reciprocal Rank Fusion, then a cross-encoder reranks the results.",
          "RERANK": "A cross-encoder reorders the results so the strongest evidence comes first.",
          "JUDGE & ABSTAIN": "An LLM judge checks the evidence first. Answers come with citations, claims are verified, and it abstains when confidence is low.",
          "ENDPOINTS": "Better-RAG is a FastAPI service with /ingest, /query and /health, running on Groq with an Ollama fallback."
        }
      },
      {
        id: "lynx", name: "OCULYNX", sprite: "oculynx", project: 2, types: ["Vision"],
        moves: {
          "FACE MESH": "MediaPipe Face Mesh tracks head pose, eye closure and downward gaze on every frame, live from a webcam.",
          "IRIS CHECK": "A 6-second iris gaze test checks the user is looking at the screen, then gives PASS or FAIL.",
          "SUSPICION SCORE": "11 pupil, blink, fixation and gaze features become a 0 to 100 suspicion score. Above 55, an incident is logged.",
          "ADAPTIVE THRESHOLD": "Thresholds adjust to 720p or 480p cameras automatically to cut false alerts."
        }
      },
      {
        id: "ace", name: "ACE", sprite: "ace", types: ["Normal"],
        moves: {
          "STACK SCAN": "{NAME}'s best in every category: {SKILLS}. AI, backend and frontend, all used in real projects.",
          "FAST LEARNER": "{NAME} loves to learn and build new things, from local LLM tooling and RAG to computer vision.",
          "SHIP IT": "{NAME} builds end to end: a CLI for local models, a RAG API with its own web frontend, and a real-time vision app.",
          "HONEST ANSWER": "Not yet! But {NAME} learns by building, and would get hands-on fast."
        }
      }
    ],

    // Visitor's side: pick one (up to 4). Each question: label (menu name), q (full question),
    // by (party id that answers), move (one of that member's moves, or any name if `answer` is given).
    // Optional: `answer` overrides the move text, `project` (index above) picks which repo the
    // SOURCE CODE critical hit opens (defaults to the answering member's project).
    challengers: [
      {
        id: "querret", name: "QUERRET", role: "ML LEAD", sprite: "querret",
        blurb: "Hiring for AI/ML. Asks about LLMs, retrieval and models.",
        questions: [
          { label: "HALLUCINATE?", q: "How do you stop an LLM from making things up?", by: "owl", move: "JUDGE & ABSTAIN" },
          { label: "RETRIEVAL?", q: "How do you make retrieval find the right documents?", by: "owl", move: "HYBRID SEARCH" },
          { label: "NO CLOUD?", q: "Can you run open models without the cloud?", by: "ember", move: "wt serve" },
          { label: "VISION?", q: "Any computer vision experience?", by: "lynx", move: "SUSPICION SCORE" }
        ]
      },
      {
        id: "stackle", name: "STACKLE", role: "SDE LEAD", sprite: "stackle",
        blurb: "Hiring an SDE. Asks about APIs, system design, Docker and testing.",
        questions: [
          { label: "BUILT APIS?", q: "Have you built and shipped APIs?", by: "owl", move: "ENDPOINTS" },
          { label: "DESIGN?", q: "Walk me through a system you designed.", by: "owl", move: "LAYERED DESIGN",
            answer: "Better-RAG is built in four layers: data ingestion, hybrid retrieval, an agentic router and planner, and a verified answer stage, all behind FastAPI." },
          { label: "DOCKER?", q: "Comfortable with Docker?", by: "ember", move: "wt install" },
          { label: "TESTING?", q: "Do you write tests?", by: "ember", move: "wt plan",
            answer: "wt ships as a proper Python package with a pytest suite and coverage reports." }
        ]
      },
      {
        id: "pixelle", name: "PIXELLE", role: "FULL STACK LEAD", sprite: "pixelle",
        blurb: "Hiring full stack. Asks about frontend, end-to-end work and live UIs.",
        questions: [
          { label: "FRONTEND?", q: "What have you built on the frontend?", by: "owl", move: "WEB UI",
            answer: "Better-RAG has its own web frontend in HTML, CSS and JavaScript, talking to the FastAPI backend." },
          { label: "END TO END?", q: "Have you shipped something end to end?", by: "ace", move: "SHIP IT" },
          { label: "LIVE UI?", q: "Can you build live, real-time interfaces?", by: "lynx", move: "FACE MESH",
            answer: "OCULYNX analyzes a live webcam feed every frame and shows it on a live dashboard with an incident log." },
          { label: "STACK?", q: "What's your stack?", by: "ace", move: "STACK SCAN" }
        ]
      },
      {
        id: "scoutly", name: "SCOUTLY", role: "RECRUITER", sprite: "scoutly",
        blurb: "Non-technical. Asks the big-picture questions.",
        questions: [
          { label: "ONE LINER?", q: "What do you build, in one line?", by: "ace", move: "SHIP IT" },
          { label: "BEST WORK?", q: "What's your strongest project?", by: "owl", move: "JUDGE & ABSTAIN" },
          { label: "LEARNING?", q: "How fast do you pick up new things?", by: "ace", move: "FAST LEARNER" },
          { label: "WHY YOU?", q: "Why should we hire you?", by: "ace", move: "STACK SCAN" }
        ]
      }
    ],

    // Thrown automatically once per battle, after the 2nd question. No project fits, so ACE answers honestly.
    curveball: { q: "Do you know Kubernetes?", by: "ace", move: "HONEST ANSWER" },

    win: ["{CH}'s DOUBT hit zero!", "{CH} was convinced!", "{CHAMP} wants to join your team!"],
    badgeText: "You earned the CHAMPION BADGE! Let's talk about what {NAME} can build for your team."
  },

  /* ---------- CONTACT (shown via "ABOUT PROF.?") ---------- */
  contact: {
    email: "dasguptadevroop@gmail.com",
    links: [
      { label: "GitHub", url: "https://github.com/Mazinho123" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/devroop-dasgupta-991539319/" }
    ]
  },

  /* ---------- PROFESSOR DIALOGUE ----------
     {NAME} = your name, {PROF} = professor name (both shown in CAPS).
     Long lines are wrapped and split into pages automatically. */
  script: {
    intro: [
      "Ah, a visitor! Sorry to keep you waiting!",
      "Welcome to my laboratory! My name is {PROF}. Folks around here call me the CODE PROFESSOR.",
      "I study a rare and fascinating species: the DEVELOPER. My favorite specimen is {NAME}!",
      "{NAME} sealed their whole story inside three POKEBALLS. They're on the table right over there.",
      "Pick any POKEBALL you like and I'll scan it with my CODEX.",
      "Oh! And if you're ever curious about me, tap ABOUT PROF. while I'm talking."
    ],
    // shown while hovering an orb: keep each one to ~3 short lines
    blurbs: [
      "POKEBALL ONE: who {NAME} is and what drives them.",
      "POKEBALL TWO: the PROJECTS {NAME} has built and shipped!",
      "POKEBALL THREE: every SKILL {NAME} has trained so far."
    ],
    confirm: "So! You want the {COLOR} ORB, the one with {SECTION}?",
    after: [
      ["Now you know who {NAME} is! Curious what they've built? Try another orb."],
      ["Quite a collection, right? {NAME} keeps adding new ones."],
      ["That's some serious training! {NAME} levels up every day."]
    ],
    allSeen: [
      "Wow! You've opened every Pokeball. You must really like {NAME}'s work!"
    ],
    // Champion battle: offered after all orbs, and when visitors select the professor
    championOffer: ["Think you can judge {NAME}?", "Challenge CHAMPION {NAME} to an interview battle?"],
    championBlurb: "Fancy a challenge? I can set up an interview battle against CHAMPION {NAME}!",
    championConfirm: "Battle CHAMPION {NAME} in a job interview?",
    championAfter: ["Ho ho! Not many challengers see a battle like that."],
    contactLead: ["If you'd like to team up with {NAME}, I know exactly how to reach them."],
    offerContact: "Want {NAME}'s contact info?",
    declineContact: ["No problem! Tap ABOUT PROF. anytime and I'll share it."],
    contactIntro: "Psst... between you and me, I'm only {NAME}'s lab assistant. Here's how to reach the real deal:"
  }
};
