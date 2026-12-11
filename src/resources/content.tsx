import React from "react";
import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "Jeff",
  lastName: "Madro",
  name: "Jeff Madro",
  role: "Honors Computing Science (AI) · University of Alberta",
  avatar: "/images/profile2.jpg",
  email: "jeff@curious.jefflabs.ca",
  location: "Canada/Mountain",
  languages: ["English", "French"],
  locale: "en",
  research: {
    focus: "Reinforcement Learning & Autonomous Decision Systems",
    domains: ["Reinforcement Learning", "Robotics & Control", "Games & Multi-Agent AI"],
    coreStack: ["Python", "PyTorch", "C/C++", "NumPy", "Pandas", "Docker", "Linux", "Proxmox"],
  },
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe for my Incomplete Ideas</>,
  description: (
    <>
      Occasional essays and reflections on AI, philosophy, and lessons learned — straight to your
      inbox.
    </>
  ),
};

const social: Social = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/jeff-mad/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Newsletter",
    icon: "article",
    link: "/#newsletter",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/madjeffrey",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: "Jeff's Lab",
  description: `Portfolio and blog of ${person.name} — Honors Computing Science (AI) at the University of Alberta, researching reinforcement learning, search, and robotics.`,
  headline: <>Reinforcement learning for robotics and games</>,
  featured: {
    display: true,
    title: (
      <span className="inline-flex items-center gap-3">
        <span className="font-medium text-fg">JODY — Chess-Playing Robot</span>
        <span className="h-3.5 w-px bg-border-brand" />
        <span className="text-brand">Featured work</span>
      </span>
    ),
    href: "/work/chess-playing-robot",
  },
  subline: (
    <>
      I&apos;m {person.firstName}, an undergraduate student-athlete in Honors Computing Science, specializing in AI <br />
      My primary research interests are{" "}
      <strong className="font-semibold text-fg">reinforcement learning</strong>,{" "}
      <strong className="font-semibold text-fg">search</strong>, and{" "}
      <strong className="font-semibold text-fg">robotics</strong>
    </>
  ),
  researchPillars: [
    {
      title: "Reinforcement Learning",
      tag: "CORE RESEARCH",
      icon: "brain",
      description:
        "Policy optimization, sample-efficient world models, reward design, and high-throughput distributed training.",
      topics: ["PPO / SAC", "World Models", "Offline RL"],
    },
    {
      title: "Robotics & Control",
      tag: "SIM-TO-REAL",
      icon: "robot",
      description:
        "Whole-body legged locomotion, contact-rich manipulation, GPU physics simulation, and zero-shot hardware transfer.",
      topics: ["MuJoCo", "Isaac Lab", "Domain Randomization"],
    },
    {
      title: "Games & Decision AI",
      tag: "MULTI-AGENT",
      icon: "gamepad",
      description:
        "Self-play training, batched MCTS planning, opponent modeling, and adaptive agents in imperfect-information games.",
      topics: ["MCTS / AlphaZero", "Self-Play", "MARL"],
    },
  ],
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name} — Honors Computing Science (AI) student at the University of Alberta focused on reinforcement learning, search, and robotics.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  // Enable after adding a personal scheduling URL
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <p>
          {person.firstName} is an undergraduate student at the University of Alberta studying honors computing science with a specialization in Artificial Intelligence.
          His research interests include reinforcement learning, search, and their applications in robotics and games. He is particularly interested in developing algorithms that can learn to make decisions in complex, dynamic environments, and applying these algorithms to real-world problems.
        </p>
        <p>
          In his free time, {person.firstName} play's for the University of Alberta Golden Bears varsity volleyball team, where he has developed strong teamwork and leadership skills. He has succeeded academically and athletically, while balancing the demanding schedule of a student-athlete. 
        </p>
        {/* <p>
          Across robotics and games, he builds end-to-end training and evaluation infrastructure —
          from vectorized GPU physics rollouts and sim-to-real system identification to batched
          Monte Carlo Tree Search engines and reproducible experiment benchmarks.
        </p> */}
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "University of Alberta — NeuralSymbolic AI",
        timeframe: "May 2026 – Aug. 2026",
        role: "Undergraduate Research Assistant (under Dr. Vadim Bulitko)",
        achievements: [
          <>
            Engineered neural network classifiers to evaluate partial search spaces on Romanian
            Crossword Puzzles, achieving 91% prediction accuracy and accelerating solution
            discovery by 3×.
          </>,
          <>
            Optimized genetic algorithms across Digital Research Alliance of Canada distributed
            computing clusters, resolving input data bottlenecks to process complex search spaces.
          </>,
          <>
            Processed 20,000+ grid completions using SQL to streamline data visualization and
            symbolic formula interpretation.
          </>,
          <>
            Managed collaborative version control using Git, actively resolving merge conflicts to
            maintain a stable codebase across the research team.
          </>,
        ],
        images: [],
      },
      {
        company: "University of Alberta — Rehabilitation Robotics Lab",
        timeframe: "Jul. 2022 – Aug. 2022",
        role: "Undergraduate Research Assistant (under Dr. Greg Kawchuk)",
        achievements: [
          <>
            Trained a natural language processing model using PyTorch, Pandas, and Word2Vec to
            identify novel medical treatments via vector arithmetic.
          </>,
          <>
            Architected a retrieval system using the Elsevier API to ingest 30,000+ academic
            papers, establishing the core training dataset for the NLP agent.
          </>,
          <>
            Collaborated in daily stand-up meetings, aided construction of back-health monitoring
            tools within the lab, presented findings at the research fair, and contributed work
            used in a successful grant application.
          </>,
        ],
        images: [],
      },
      // {
      //   company: "Volleyball Alberta",
      //   timeframe: "Jul. 2023 – Aug. 2025",
      //   role: "Head Coach",
      //   achievements: [
      //     <>
      //       Scaled camp interest by more than 160% (from 3 to 8 camps per summer), designing and
      //       executing targeted technical training plans for 400+ athletes.
      //     </>,
      //     <>
      //       Led large-group position-specific technical practices and structured court sessions.
      //     </>,
      //   ],
      //   images: [],
      // },
      {
        company: "TSN / Sportsnet",
        timeframe: "Jul. 2022 – Aug. 2025",
        role: "Broadcasting Assistant",
        achievements: [
          <>
            Managed critical technical infrastructure and camera equipment deployments for
            high-stakes live broadcasts, including the 2024 and 2025 NHL Stanley Cup Finals, UFC fight night, NHL
            games, and CFL games.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "University of Alberta",
        degree: "Honors Bachelor of Science in Computing Science",
        timeframe: "2023 – 2027",
        description: (
          <>
            Academic Profile: 3.9/4.0 GPA, Dean&apos;s Honor Roll, 3× Academic All-Canadian,
            Amdahl Academic Achievement Recipient, and Al Hamilton Recipient with a specialization
            in Artificial Intelligence. Varsity player for the Golden Bears Volleyball Team (U
            Sports National Championship: 1× Gold, 1× Silver; Canada West Championship: 1× Gold,
            1× Silver).
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Languages",
        description: (
          <>
            Core systems, scientific computing, database, and application programming languages.
          </>
        ),
        tags: [
          { name: "Python", icon: "python" },
          { name: "C / C++", icon: "cplusplus" },
          { name: "Java", icon: "java" },
          { name: "SQL (SQLite)", icon: "sqlite" },
          { name: "Bash", icon: "bash" },
          { name: "MATLAB", icon: "code" },
        ],
        images: [],
      },
      {
        title: "Libraries & Machine Learning",
        description: (
          <>
            Deep learning, data processing, numerical computation, and experiment visualization
            libraries.
          </>
        ),
        tags: [
          { name: "PyTorch", icon: "pytorch" },
          { name: "NumPy", icon: "numpy" },
          { name: "Pandas", icon: "pandas" },
          { name: "Matplotlib", icon: "chart" },
        ],
        images: [],
      },
      {
        title: "Developer Tools & Infrastructure",
        description: (
          <>
            Version control, virtualization, containerization, Linux server administration, and
            distributed HPC clusters.
          </>
        ),
        tags: [
          { name: "Git", icon: "git" },
          { name: "Docker", icon: "docker" },
          { name: "Linux", icon: "linux" },
          { name: "Ubuntu Server", icon: "ubuntu" },
          { name: "Proxmox", icon: "proxmox" },
          { name: "SSH", icon: "terminal" },
          { name: "Alliance Canada", icon: "cpu" },
          { name: "Slurm", icon: "layers" },
        ],
        images: [],
      },
    ],
  },
  awards: {
    display: true,
    title: "Awards",
    items: [
      {
        title: "U Sports National Champion",
        issuer: "U Sports — Golden Bears Volleyball",
        date: "2023 – 2025",
        highlight: true,
        description: (
          <>1× Gold, 1× Silver at the U Sports National Championship.</>
        ),
      },
      {
        title: "Dean's Honor Roll",
        issuer: "University of Alberta",
        date: "2023 – Present",
        description: (
          <>
            Awarded for maintaining a {'>'}= 3.5/4.0 GPA in Honors Bachelor of Science in Computing
            Science.
          </>
        ),
      },
      {
        title: "3× Academic All-Canadian",
        issuer: "U Sports",
        date: "2023 – 2026",
        description: (
          <>
            Recognized for achieving top academic standing while competing nationally as a varsity
            student-athlete.
          </>
        ),
      },
      {
        title: "Amdahl Academic Achievement Award",
        issuer: "University of Alberta",
        date: "2026",
        description: (
          <>Recipient of the Amdahl Academic Achievement Award for academic excellence.</>
        ),
      },
      {
        title: "Al Hamilton Award",
        issuer: "University of Alberta",
        date: "2023 – 2026",
        description: (
          <>Recipient of the Al Hamilton Award for combined academic and athletic achievement.</>
        ),
      },
      {
        title: "Canada West Championships",
        issuer: "Canada West — Golden Bears Volleyball",
        date: "2023 – 2025",
        description: (
          <>1× Gold, 1× Silver at the Canada West Championship.</>
        ),
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Thoughts & Notes",
  description:
    "Things I am thinking about — essays, reflections, and notes on AI, philosophy, and lessons learned along the way.",
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: "Projects & Systems",
  description:
    "Selected reinforcement learning research, robotics control architectures, and game-playing agent systems.",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Lab & Visual Archive",
  description: `Selected simulation renders, hardware experiments, and visual system benchmarks by ${person.name}.`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "Quadruped locomotion policy rollout across uneven terrain",
      orientation: "horizontal",
      caption: "Sim-to-Real Locomotion — Rough-terrain traversal benchmark",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "Dexterous robotic gripper contact sequence",
      orientation: "vertical",
      caption: "Contact-Rich Manipulation — Tactile grasp stabilization",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "Distributed rollout cluster and telemetry monitor",
      orientation: "horizontal",
      caption: "Vectorized Physics — Multi-GPU environment throughput bench",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "Actuator torque response calibration rig",
      orientation: "vertical",
      caption: "System Identification — Motor delay and friction sweep",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "Vision-based pose estimation camera mount",
      orientation: "vertical",
      caption: "Perception Pipeline — High-frequency state estimation setup",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "Multi-agent strategy evaluation arena",
      orientation: "horizontal",
      caption: "Self-Play Evaluation — Batched MCTS policy tournament",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "Reward shaping and policy convergence review",
      orientation: "horizontal",
      caption: "Experiment Diagnostics — Comparing value-head calibration",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "Embedded edge inference hardware module",
      orientation: "vertical",
      caption: "Edge Deployment — Real-time TensorRT policy runtime",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
