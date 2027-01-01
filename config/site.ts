export const siteConfig = {
  name: "Brian Hufnus",
  title: "Software Engineer II",
  headline: "Software Engineer II at Northwestern Mutual",
  bio: "I build and ship enterprise software in Java, TypeScript, and AWS. After hours I design multiplayer games and layout tools, with live demos you can play in the browser.",
  about: [
    "I am a Software Engineer II at Northwestern Mutual in Milwaukee. I work on internal enterprise applications: APIs, user interfaces, data stores, and cloud deploys.",
    "Before software I worked as a pharmacy technician and started a Doctor of Pharmacy program. In 2022 I completed Dev10 and joined Northwestern Mutual as a Software Engineer. I was promoted to Software Engineer II in September 2026.",
    "Outside work I ship playable systems. Ares Expedition is a server-authoritative multiplayer table. Project Ink Time is a realtime co-op drawing game. Wall Designer is a layout tool that computes drill-point coordinates before you hang a frame."
  ],
  location: "Milwaukee, Wisconsin",
  email: "brian.hufnus@gmail.com",
  resumeUrl: null as string | null,

  social: {
    github: "https://github.com/bhufnus",
    linkedin: "https://www.linkedin.com/in/brian-hufnus-761007127/",
    email: "mailto:brian.hufnus@gmail.com"
  },

  navLinks: [
    { name: "Home", href: "#home" },
    { name: "Work", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ],

  experience: [
    {
      title: "Software Engineer II",
      company: "Northwestern Mutual",
      period: "Sep 2026 – Present",
      location: "Milwaukee, WI",
      description:
        "Promoted from Software Engineer. I continue to ship internal enterprise applications for the firm.",
      highlights: [
        "Deliver fullstack features for internal tools used across the enterprise.",
        "Build REST APIs in Java Spring Boot and user interfaces in React and TypeScript.",
        "Work with event streams in Kafka and cached reads in Redis.",
        "Store and query data in SQL databases and MongoDB.",
        "Deploy and operate services on AWS with Terraform, Docker, and Kubernetes.",
        "Ship through GitLab CI/CD, with tests and monitoring on the path to production."
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "TypeScript",
        "Node.js",
        "Kafka",
        "Redis",
        "MongoDB",
        "SQL",
        "AWS",
        "Terraform",
        "Docker",
        "Kubernetes",
        "GitLab"
      ]
    },
    {
      title: "Software Engineer",
      company: "Northwestern Mutual",
      period: "May 2022 – Sep 2026",
      location: "Milwaukee, WI",
      description:
        "Built and maintained fullstack features for internal enterprise applications, then moved into the Software Engineer II role.",
      highlights: [
        "Wrote backend services and REST APIs for internal workflows.",
        "Collaborated with product and design on accessible, performant React interfaces.",
        "Configured GitLab pipelines and supported reliable cloud deploys."
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "TypeScript",
        "AWS",
        "GitLab",
        "SQL"
      ]
    },
    {
      title: "Software Developer Trainee",
      company: "Genesis10 Dev10",
      period: "Jan 2022 – May 2022",
      location: "Remote",
      description:
        "Completed a paid Dev10 program covering Java, JavaScript, React, AWS, and web fundamentals.",
      highlights: [
        "Built PeppsTalk, a fullstack flashcard app with React, Java Spring Boot, MySQL, JWT auth, and Docker."
      ],
      technologies: [
        "Java",
        "React",
        "Node.js",
        "MySQL",
        "Docker",
        "AWS"
      ]
    },
    {
      title: "Pharmacy Technician",
      company: "CVS Pharmacy",
      period: "2016 – 2019",
      location: "Retail pharmacy",
      description: "Certified pharmacy technician in a high-volume retail pharmacy.",
      highlights: [
        "Processed prescriptions and resolved insurance issues.",
        "Counseled patients on medications and pickup."
      ],
      technologies: []
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Biology",
      school: "Loyola University Chicago",
      period: "2014 – 2018",
      summary:
        "Coursework in statistics, data analysis, and scientific computing in Python and R."
    },
    {
      degree: "Doctor of Pharmacy coursework",
      school: "Midwestern University College of Pharmacy",
      period: "2018 – 2019",
      summary:
        "Completed the first-year curriculum, then changed paths into software engineering."
    }
  ],

  certificates: [
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Coursera",
      date: "Feb 2026",
      href: null as string | null
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera",
      date: "Nov 2025",
      href: "https://www.coursera.org/account/accomplishments/specialization/SFLM8VCB00W7"
    }
  ],

  skills: {
    daily: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "SQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitLab CI/CD"
    ],
    familiar: ["Python", "Next.js", "Vite", "WebSockets", "Jest", "JUnit"],
    exploring: ["Machine learning", "Cybersecurity"]
  },

  projects: [
    {
      id: 1,
      title: "Ares Expedition",
      kicker: "Unofficial multiplayer table",
      description:
        "An unofficial browser table for Terraforming Mars: Ares Expedition. Friends play online while the server owns the rules and each seat only sees its own private information.",
      highlights: [
        "Server-authoritative rules engine for setup, phases, production, research, and scoring.",
        "Per-player views hide hands, corporation offers, research draws, and unrevealed phase picks.",
        "In-memory rooms with join codes, reconnect tokens, and filtered game actions.",
        "Automated tests, type checks, and CI on the game repo."
      ],
      image: "/projects/ares-4-table.png",
      images: [
        {
          src: "/projects/ares-4-table.png",
          alt: "Ares Expedition in-game table with Mars board, tracks, and hand"
        },
        {
          src: "/projects/ares-1-title.png",
          alt: "Ares Expedition title screen with create room"
        },
        {
          src: "/projects/ares-2-lobby.png",
          alt: "Ares Expedition lobby with room code and seats"
        },
        {
          src: "/projects/ares-3-setup.png",
          alt: "Ares Expedition corporation offer and starting hand"
        }
      ],
      tech: ["Next.js", "React", "TypeScript", "Node.js"],
      demo: "https://ares-web-f71r.onrender.com/",
      github: null as string | null,
      featured: true
    },
    {
      id: 2,
      title: "Project Ink Time",
      kicker: "Realtime co-op game",
      description:
        "A co-op drawing roguelike for the browser. One player draws a caption, everyone else guesses, and the team shares hearts, Gold, and one tank of Ink.",
      highlights: [
        "Rooms live on a Node server; players join from a shared link.",
        "Realtime drawing and guesses over WebSockets.",
        "Shared team state: hearts, Gold, Ink, and round flow.",
        "Practice bots fill empty seats for solo testing."
      ],
      image: "/projects/ink-2-lobby.png",
      images: [
        {
          src: "/projects/ink-2-lobby.png",
          alt: "Project Ink Time lobby with practice bots"
        },
        {
          src: "/projects/ink-3-play.png",
          alt: "Project Ink Time drawing screen"
        },
        {
          src: "/projects/ink-4-mobile.png",
          alt: "Project Ink Time drawing screen on a phone"
        },
        {
          src: "/projects/ink-1-start.png",
          alt: "Project Ink Time start screen"
        }
      ],
      tech: ["React", "TypeScript", "Vite", "WebSockets", "Node.js"],
      demo: "https://project-ink-time.onrender.com/",
      github: null as string | null,
      featured: true
    },
    {
      id: 3,
      title: "Wall Designer",
      kicker: "Layout and measurement tool",
      description:
        "A browser tool for hanging frames on one or more walls. Set wall size, place hangers, and read drill-point coordinates before you mark the wall.",
      highlights: [
        "Internal geometry in millimeters; the UI can show inches or centimeters.",
        "Supports rectangle, square, round, oval, diamond, and shelf frames.",
        "Places D-ring or wire hangers and reports drill points.",
        "Workspace persists in the browser with localStorage."
      ],
      image: "/projects/wall-1-workspace.png",
      images: [
        {
          src: "/projects/wall-1-workspace.png",
          alt: "Wall Designer workspace with frames on the wall"
        },
        {
          src: "/projects/wall-2-frame.png",
          alt: "Wall Designer frame editor with wire hanger"
        },
        {
          src: "/projects/wall-3-measure.png",
          alt: "Wall Designer drill-point coordinates"
        },
        {
          src: "/projects/wall-4-walls.png",
          alt: "Wall Designer second wall named Hall"
        }
      ],
      tech: ["React", "JavaScript", "Vite"],
      demo: "https://wall-designer.onrender.com/",
      github: null as string | null,
      featured: true
    }
  ],

  seo: {
    title: "Brian Hufnus — Software Engineer II",
    description:
      "Software Engineer II at Northwestern Mutual. Java, TypeScript, React, and AWS. Live demos of multiplayer games and a layout tool.",
    url: "https://brian-hufnus-portfolio.onrender.com",
    image: "/opengraph-image"
  }
};
