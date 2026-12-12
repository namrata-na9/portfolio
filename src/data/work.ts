import solHome from "../assets/projects/sol-home.png";
import solCheckin from "../assets/projects/sol-live-checkin.png";
import solTrends from "../assets/projects/sol-trends.png";
import redditKibana from "../assets/projects/reddit-kibana.png";

// `images`: one wide screenshot fills the frame; several (phone screens) sit side by side.
export const projects = [
  {
    title: "Sol: a midlife health companion",
    summary:
      "A voice and text check-in that helps women notice early signs of perimenopause. Sol talks with her, turns what she says into a dated symptom history tied to her own words, charts trends and writes a one-page summary for her doctor. Built at FemHack Dallas 2026.",
    stack: "React · FastAPI · Supabase · Groq",
    year: "2026",
    href: "https://github.com/namrata-na9/AI-Health-Assistant",
    images: [
      { src: solHome, alt: "Sol home screen with today's check-in" },
      { src: solCheckin, alt: "A live check-in conversation with Sol" },
      { src: solTrends, alt: "Symptom trends over four weeks" },
    ],
  },
  {
    title: "Real-time Reddit entity trends",
    summary:
      "A streaming pipeline that reads live Reddit comments, finds the people, organizations and places being discussed with spaCy, and keeps running counts on a Kibana dashboard. One run processed 3,000+ comments into 4,830 mentions of 1,223 entities.",
    stack: "Kafka · Spark Streaming · spaCy · ELK",
    year: "2026",
    href: "https://github.com/namrata-na9/reddit-kafka-ELK",
    images: [{ src: redditKibana, alt: "Kibana dashboard of entity counts" }],
  },
];

// Newest first. Roles at the same company are grouped so promotions read as one story.
export const jobs = [
  {
    company: "Lumel",
    location: "Plano, TX",
    roles: [
      {
        title: "Computer Research Engineer",
        period: "Jan 2026 – Present",
        highlights: [
          "Co-designed an analytical computation engine in Rust and WebAssembly with dependency-driven scheduling and incremental execution, processing 21M cells across 258K rows and cutting calculation latency 87%, from 5 s to 662 ms.",
          "Moved Rust/WebAssembly execution into Web Workers, so heavy calculations no longer block scrolling, data exploration or other interactions.",
          "Resolved circular dependencies with cycle detection, topological scheduling and adaptive graph decomposition, while limiting dependency-graph memory.",
          "Enhanced an AST-based compilation pipeline to find static and dynamic references, register dependencies and propagate changes accurately.",
          "Reduced memory across multi-million-value datasets by replacing growable strings with immutable heap-allocated string slices.",
        ],
      },
      {
        title: "Software Developer",
        period: "Jul 2025 – Dec 2025",
        highlights: [
          "Architected host/client SDKs in TypeScript with event-driven communication, letting independently built enterprise apps run inside one platform.",
          "Improved responsiveness with client-side caching, state preservation and lifecycle management, cutting redundant requests and re-renders.",
          "Built and published a reusable React and TypeScript content-editing platform used by multiple product teams.",
          "Secured communication between independently hosted apps with cross-origin validation, structured message handling and HTML sanitization.",
        ],
      },
      {
        title: "Software Developer Intern",
        period: "Aug 2024 – May 2025",
        highlights: [
          "Built an enterprise analytics application from the ground up with React, TypeScript, Redux and React Query.",
          "Designed reusable frontend architecture for async data fetching, state management and API integration.",
          "Built a modular component library that standardized visualization and interaction patterns.",
        ],
      },
    ],
  },
  {
    company: "CoServ",
    location: "Corinth, TX",
    roles: [
      {
        title: "Software Engineer Intern",
        period: "Jun 2024 – Aug 2024",
        highlights: [
          "Developed a distributed server-monitoring tool in C# using async programming, TCP sockets and SSL/TLS.",
          "Wrote reusable C# libraries for encryption and automated email notifications.",
          "Engineered a configurable logging framework using the Singleton and Strategy patterns.",
        ],
      },
    ],
  },
  {
    company: "Talentica Software",
    location: "Pune, India",
    roles: [
      {
        title: "Senior Full Stack Developer",
        period: "Jan 2019 – Aug 2023",
        highlights: [
          "Built and maintained five Node.js microservices with REST APIs, PostgreSQL and Redis.",
          "Moved long-running work to background processing with AWS SQS and Bull, keeping requests fast.",
          "Eliminated a 2–3 second client-side bottleneck by loading active views on demand.",
          "Optimized data-heavy interfaces with virtualization, memoization, debouncing and lazy loading.",
          "Added Cypress tests to Jenkins CI/CD pipelines and diagnosed production issues with Splunk and Datadog.",
          "Led cross-functional features and mentored three junior developers.",
        ],
      },
    ],
  },
];
