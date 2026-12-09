/**
 * Current workshops and the archive of past ones.
 *
 * Content comes from each workshop's own Day 1 slides and outline. Keep it that way:
 * only publish what the leads have written down, and label future lessons as planned.
 * Room numbers and leads are the details students check most, so update them first.
 */

export type WorkshopSlug =
  | "intro-to-python"
  | "finance-quantitative-computing"
  | "making-music-with-python"
  | "competitive-programming-algorithms"
  | "intro-to-control-systems";

/** open = no experience needed, some = a little Python helps, experienced = needs prior coding */
export type LevelTone = "open" | "some" | "experienced";

export interface WorkshopLink {
  label: string;
  href: string;
  kind: "slides" | "code" | "practice" | "tool";
  note?: string;
}

export interface LessonStep {
  title: string;
  points: string[];
}

export interface Workshop {
  slug: WorkshopSlug;
  name: string;
  /** One-word label for small tiles */
  short: string;
  room: string;
  level: { label: string; tone: LevelTone; detail: string };
  /** Names as written in the club's board announcement */
  leads: string[];
  /** One plain-language sentence for overviews */
  summary: string;
  /** Longer explanation for the detail page */
  intro: string[];
  day1: string[];
  lessons: LessonStep[];
  lessonsNote?: string;
  build: { title: string; description: string };
  tools: string[];
  /** Real logos of the tools the workshop uses, files in public/assets/icons (fetched with the kit's icons.mjs) */
  icons: { file: string; name: string }[];
  /** A few lines in the spirit of the Day 1 material, shown in the homepage code preview and on the workshop page */
  snippet: { file: string; code: string };
  /** The crew's colour: its shield, card and team header */
  color: string;
  links: WorkshopLink[];
  caution?: string;
  /** Which materials this page was written from (shown in small print) */
  basedOn: string;
}

export const workshopsYear = "2026–27";

export const workshops: Workshop[] = [
  {
    slug: "intro-to-python",
    name: "Intro to Python",
    short: "Python",
    room: "DLC / Annex 311",
    level: {
      label: "No experience needed",
      tone: "open",
      detail: "Made for first-time coders. Every lesson starts from the basics, and you code along with the leads.",
    },
    leads: ["Ishanya M.", "Parasme K.", "Darsh S.", "Rohan P."],
    summary:
      "Write your first Python programs one idea at a time, and grow them into a project you present with your group.",
    intro: [
      "Each meeting starts with a short lesson you code along with, then a practice problem, then time on your project.",
      "On Day 1 you join a small group. Everyone writes their own program, but the group shares a theme and helps each other out. On the last day, each group demos its programs and explains how they work.",
    ],
    day1: [
      "Set up an online Python editor, so there's nothing to install",
      "Printing, math operations, variables, and data types",
      "A practice problem, then a few students share their code for feedback",
      "Meet your group and get your project theme",
    ],
    lessons: [
      {
        title: "Meeting 1 · Setup and basics",
        points: [
          "Printing and math operations",
          "Variables and data types",
          "Checkpoint: print a labeled report from a list of numbers (count, total, average, highest, lowest)",
        ],
      },
      {
        title: "Meeting 2 · Conditionals and loops",
        points: [
          "if / elif / else",
          "A while loop that keeps asking for values until you type done",
          "A for loop that prints every entry, numbered",
          "Checkpoint: reject bad input and add a twist for your theme",
        ],
      },
      {
        title: "Meeting 3 · Functions",
        points: [
          "Functions that take inputs and return values",
          "A main() function that runs everything",
          "Checkpoint: the same program, reorganized into at least four functions",
        ],
      },
      {
        title: "Meetings 4–5 · Finish and present",
        points: [
          "Test with real input and fix bugs",
          "If there's time, add an extension: a menu, a sorted top 3, or a second category",
          "Present in 3–5 minutes: what it does, a live demo, and one bug you fixed",
        ],
      },
    ],
    build: {
      title: "A stats program with a real-life theme",
      description:
        "Your group gets one theme: budget tracker, grade calculator, score keeper, run tracker, or fitness log. The program grows each meeting, from printing stats for a fixed list to taking input, checking it, and splitting the work into functions. Example twists: the grade calculator turns an average into a letter grade, and the budget tracker warns you when you go over your limit.",
    },
    tools: ["A browser-based Python editor (Programiz)", "Google Classroom, to turn in your code"],
    icons: [{ file: "python.svg", name: "Python" }],
    color: "#2f8f9d",
    snippet: {
      file: "stats.py",
      code: "scores = [88, 92, 79, 95, 84]\n\nprint(\"Count:\", len(scores))\nprint(\"Total:\", sum(scores))\nprint(\"Average:\", sum(scores) / len(scores))\nprint(\"Highest:\", max(scores))\nprint(\"Lowest:\", min(scores))",
    },
    links: [
      { label: "Meeting 1 slides", href: "https://canva.link/w8elokk374vswpn", kind: "slides", note: "Canva" },
      {
        label: "Programiz online Python editor",
        href: "https://www.programiz.com/python-programming/online-compiler/",
        kind: "tool",
      },
    ],
    basedOn: "the leads' 2026–27 workshop outline",
  },
  {
    slug: "finance-quantitative-computing",
    name: "Finance + Quantitative Computing",
    short: "Finance",
    room: "Room 301",
    level: {
      label: "Beginner-friendly",
      tone: "some",
      detail: "Planned for beginners. You'll write Python to work with data, so having seen a little Python helps.",
    },
    leads: ["Gowri S.", "Arham J.", "Namrata P."],
    summary: "Use Python to read real stock-price data, calculate statistics, and graph what happened.",
    intro: [
      "Quantitative computing means using code, math, and statistics to find patterns in data. Here the data comes from the stock market: prices, trading volume, and how they change over time.",
      "This is a coding and data-analysis workshop. You'll learn how people measure and test ideas with data. It isn't investment advice, and nothing you build can predict what a stock will do.",
    ],
    day1: [
      "What quantitative computing is",
      "What a stock is, and the terms in price data: open, high, low, close, and volume",
      "Loading a CSV file of stock prices into Python",
      "Exercise: print the latest closing price and the average trading volume",
    ],
    lessons: [
      {
        title: "Meeting 1 · Stock prices",
        points: ["Reading stock data from a CSV", "Basic statistics with pandas"],
      },
      { title: "Meeting 2 · Returns and volatility", points: ["How much a price changes, and how much it swings"] },
      { title: "Meeting 3 · Technical indicators", points: ["Signals calculated from past prices and volume"] },
      {
        title: "Meeting 4 · Algorithmic trading and backtesting",
        points: ["Writing rules a program can follow, then testing them on past data"],
      },
      { title: "Meeting 5 · Final project", points: ["Bring the pieces together in a project"] },
    ],
    lessonsNote: "Meeting 1 has published slides. Later topics come from the workshop's overview slide.",
    build: {
      title: "Mini-project: one company, about 20 trading days",
      description:
        "Pick a company you're curious about and get a CSV with about 20 trading days of prices. Your code finds the highest, lowest, and average closing price and graphs the closing prices with a title and labeled axes. Then you answer a few questions in comments, including whether the graph can tell you what the stock will do next.",
    },
    tools: ["Python with pandas"],
    icons: [{ file: "python.svg", name: "Python" }, { file: "pandas-icon.svg", name: "pandas" }],
    color: "#2a9d6a",
    snippet: {
      file: "prices.py",
      code: "import pandas as pd\n\nprices = pd.read_csv(\"prices.csv\")\n\nlatest = prices[\"Close\"].iloc[-1]\nvolume = prices[\"Volume\"].mean()\n\nprint(\"Latest close:\", latest)\nprint(\"Average volume:\", round(volume))",
    },
    links: [],
    caution: "Educational only. This workshop teaches coding and data analysis, not investing.",
    basedOn: "the Day 1 slides and the workshop's five-meeting overview",
  },
  {
    slug: "making-music-with-python",
    name: "Making Music with Python",
    short: "Music",
    room: "Room 304",
    level: {
      label: "A little Python helps",
      tone: "some",
      detail: "The workshop proposal recommends some Python, about the level of an intro CS class. Day 1 walks through installing everything.",
    },
    leads: ["Daksh G.", "Haripranav Y."],
    summary: "Write Python that plays notes, melodies, and scales, then render a short tune of your own as an audio file.",
    intro: [
      "Code is a quick way to sketch music: change one line and you hear a different melody. You'll write Python using SBMusic, the music library the workshop uses, with SuperCollider, free software that turns code into sound.",
      "Day 1 covers the music theory you need: what a note name like C4 means, how a melody is built, and what makes a scale major or minor.",
    ],
    day1: [
      "Install Python 3, SuperCollider, and SBMusic",
      "Your first note: C4 is middle C, and length is counted in beats",
      "Turn a sequence of notes into a melody",
      "Scales: C major and the whole-step / half-step pattern",
      "Make a short tune starting from C4, E4, G4, and C5",
    ],
    lessons: [
      {
        title: "Meeting 1 · Notes, melodies, and scales",
        points: ["Setup", "Notes and durations", "Melodies", "Major and minor scales", "Your first tune"],
      },
    ],
    lessonsNote: "Later lessons haven't been published yet.",
    build: {
      title: "Your first tune, saved as a .wav file",
      description:
        "Start with four notes (C4, E4, G4, C5). Change the order and the lengths until you like what you hear, then render the song to an audio file you can play anywhere.",
    },
    tools: ["Python 3", "SuperCollider (free)", "SBMusic"],
    icons: [{ file: "python.svg", name: "Python" }],
    color: "#7b5ce0",
    snippet: {
      file: "first_tune.py",
      code: "# C4 is middle C. Length is counted in beats.\nnotes = [\"C4\", \"E4\", \"G4\", \"C5\"]\nbeats = [1, 1, 1, 2]\n\nfor note, length in zip(notes, beats):\n    print(note, \"for\", length, \"beat(s)\")",
    },
    links: [
      { label: "Download Python", href: "https://www.python.org/downloads/", kind: "tool" },
      { label: "Download SuperCollider", href: "https://supercollider.github.io", kind: "tool" },
    ],
    basedOn: "the Day 1 slides",
  },
  {
    slug: "competitive-programming-algorithms",
    name: "Competitive Programming & Algorithms",
    short: "Algorithms",
    room: "Room 300",
    level: {
      label: "Some coding experience",
      tone: "experienced",
      detail: "You should be comfortable with loops and arrays. Demos use Java and build on what AP Computer Science A covers.",
    },
    leads: ["Abhiram D.", "Nikhil G.", "Aarush S.", "Arav B."],
    summary:
      "Learn to read a problem, spot its limits, and pick an approach fast enough to pass, then try it in a mini-contest.",
    intro: [
      "Competitive programming means solving clearly defined problems with code, often against a clock and with strict limits on how long your program can run. Contests like USACO work this way.",
      "Most meetings include a live demo: a slow, brute-force solution rewritten into a fast one so you can see the difference. Then you practice on LeetCode, which accepts many languages.",
    ],
    day1: [
      "What competitive programming is, and where to practice",
      "How to read a problem: inputs, outputs, examples, and constraints",
      "Time complexity, O(1) vs. O(n) vs. O(n²), explained with a shelf of books",
      "Two pointers and prefix sums",
      "Practice: LeetCode 167 and 1480",
    ],
    lessons: [
      {
        title: "Meeting 1 · Complexity and array tricks",
        points: [
          "Big-O and time limits (roughly 10⁸ simple operations per second)",
          "Two pointers on a sorted array",
          "Prefix sums for instant range totals",
          "Practice: LeetCode 167, 1480",
        ],
      },
      {
        title: "Meeting 2 · HashSets and HashMaps",
        points: [
          "Checking whether you've seen something in O(1)",
          "Frequency counting",
          "The complement trick for pair problems",
          "Practice: LeetCode 217, 1",
        ],
      },
      {
        title: "Meeting 3 · Graphs on a grid",
        points: [
          "Nodes, edges, and 2D grids as graphs",
          "Breadth-first search (BFS) for shortest paths",
          "Depth-first search (DFS) and backtracking",
          "Practice: LeetCode 733, 200",
        ],
      },
      {
        title: "Meeting 4 · Fast input and output in Java",
        points: [
          "BufferedReader and StringTokenizer instead of Scanner",
          "StringBuilder for large outputs",
          "Practice: USACO Bronze “Word Processor” and “Censoring”",
        ],
      },
      {
        title: "Meeting 5 · Mini-contest",
        points: ["Reading a full problem set and managing your time", "30 minutes, three problems, rising difficulty"],
      },
    ],
    build: {
      title: "Finale: a three-problem mini-contest",
      description:
        "In the last meeting you join a custom HackerRank contest with 30 minutes for three problems: find the largest number in an array, use a HashMap to count or match items, and get through a 2D maze with BFS or DFS.",
    },
    tools: ["Java (used in demos)", "A free LeetCode account", "HackerRank, for the final contest"],
    icons: [{ file: "java.svg", name: "Java" }],
    color: "#d4472f",
    snippet: {
      file: "TwoSum.java",
      code: "int lo = 0, hi = nums.length - 1;\n\nwhile (lo < hi) {\n    int sum = nums[lo] + nums[hi];\n    if (sum == target) return new int[]{lo + 1, hi + 1};\n    if (sum < target) lo++;\n    else hi--;\n}",
    },
    links: [
      { label: "LeetCode 167 · Two Sum II", href: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", kind: "practice" },
      { label: "LeetCode 1480 · Running Sum of 1D Array", href: "https://leetcode.com/problems/running-sum-of-1d-array/", kind: "practice" },
      { label: "LeetCode 217 · Contains Duplicate", href: "https://leetcode.com/problems/contains-duplicate/", kind: "practice" },
      { label: "LeetCode 1 · Two Sum", href: "https://leetcode.com/problems/two-sum/", kind: "practice" },
      { label: "LeetCode 733 · Flood Fill", href: "https://leetcode.com/problems/flood-fill/", kind: "practice" },
      { label: "LeetCode 200 · Number of Islands", href: "https://leetcode.com/problems/number-of-islands/", kind: "practice" },
      {
        label: "USACO Bronze · Word Processor (Jan 2020)",
        href: "http://www.usaco.org/index.php?page=viewproblem2&cpid=987",
        kind: "practice",
      },
      {
        label: "USACO Bronze · Censoring (Feb 2015)",
        href: "http://www.usaco.org/index.php?page=viewproblem2&cpid=526",
        kind: "practice",
      },
    ],
    basedOn: "the Day 1 slides and the leads' five-meeting outline",
  },
  {
    slug: "intro-to-control-systems",
    name: "Intro to Control Systems",
    short: "Control",
    room: "Room 309",
    level: {
      label: "Programming experience needed",
      tone: "experienced",
      detail: "Planned for students at about the AP Computer Science A level or beyond. The math is explained as you go, with no advanced matrix math.",
    },
    leads: ["Shubh K.", "Samuel A.", "Raghuram D."],
    summary:
      "Learn how machines sense, decide, and correct themselves: filter noisy sensor data, tune a cruise-control simulation, and try it on a real robot.",
    intro: [
      "Control systems are the loop behind cruise control, anti-lock brakes, and robot arms: read a sensor, compare it with the goal, adjust, repeat.",
      "You'll write Python simulations first. Later meetings use a Pololu 3pi+ 32U4, a small robot with motion, line, and bump sensors, so you can watch the same ideas run on hardware.",
    ],
    day1: [
      "What control systems engineering is, and why it's used",
      "Real examples: adaptive cruise control, anti-lock brakes, ventilators, greenhouse temperature control, a rocket booster caught by its launch tower, and lane centering in cars",
      "Set up VS Code, Python, numpy, and matplotlib",
      "Mini project: clean up a noisy sensor with a moving average",
    ],
    lessons: [
      {
        title: "Meeting 1 · Sensors and noise",
        points: ["Sense, compute, act, repeat", "Simulate sensor readings, add noise, and smooth them with a moving average"],
      },
      {
        title: "Meeting 2 · Better filters",
        points: [
          "Where moving averages fall short",
          "Savitzky–Golay filtering, which fits small curves to keep the signal's shape",
          "Project: tune a filter on real heart-signal (ECG) data from an MIT dataset",
        ],
      },
      {
        title: "Meeting 3 · PID control",
        points: [
          "Open-loop vs. closed-loop control",
          "Proportional, integral, and derivative terms; tuning, overshoot, and stability",
          "Project: build your own cruise control in a car simulation",
          "Demo: the Pololu 3pi+ 32U4 robot",
        ],
      },
      {
        title: "Meeting 4 · Sensor fusion and the Kalman filter",
        points: [
          "Combining several noisy measurements",
          "Predict, then correct",
          "Project: track a simulated robot, and start programming the real one",
        ],
      },
      {
        title: "Meeting 5 · Autonomous robot challenge",
        points: [
          "A quick review of earlier meetings, so everyone can take part",
          "Program a simulated robot to follow a path or hold a speed",
          "Test your program on the physical robot",
        ],
      },
    ],
    build: {
      title: "Cruise control with a PID controller",
      description:
        "Program a car in a graphical simulation to reach a target speed and hold it. You tune the P, I, and D terms and watch how each change affects overshoot and how fast the speed settles.",
    },
    tools: ["VS Code", "Python with numpy and matplotlib", "Pololu 3pi+ 32U4 robot (used in class)"],
    icons: [{ file: "python.svg", name: "Python" }, { file: "numpy.svg", name: "NumPy" }, { file: "visual-studio-code.svg", name: "VS Code" }],
    color: "#e0a100",
    snippet: {
      file: "smooth.py",
      code: "import numpy as np\n\nt = np.linspace(0, 10, 200)\nnoisy = np.sin(t) + np.random.normal(0, 0.3, t.size)\n\nwindow = np.ones(5) / 5\nsmooth = np.convolve(noisy, window, mode=\"same\")",
    },
    links: [
      {
        label: "Workshop code on GitHub",
        href: "https://github.com/sbcsclub/Intro-To-Control-Systems-26-27",
        kind: "code",
        note: "Includes the Savitzky–Golay filter starter code",
      },
    ],
    basedOn: "the Day 1 slides and the leads' five-meeting outline",
  },
];

export function getWorkshop(slug: string): Workshop | undefined {
  return workshops.find((w) => w.slug === slug);
}

export interface PastWorkshop {
  name: string;
  topics?: string[];
  projects?: string[];
  link?: { label: string; href: string };
}

export interface PastYear {
  year: string;
  workshops: PastWorkshop[];
}

/** Past workshops by school year. Source: board planning doc and the previous year's workshop slides. */
export const pastWorkshops: PastYear[] = [
  {
    year: "2025–26",
    workshops: [
      { name: "Python", topics: ["Variables and operators", "Loops", "Functions", "Classes"], projects: ["Tic-tac-toe", "Hangman", "Guess the number", "Battleship"] },
      { name: "Intro to C", topics: ["Conditionals", "Loops", "Arrays", "Pointers", "Strings"] },
      { name: "AI & Machine Learning", topics: ["Neural networks", "Prompt engineering", "LLM wrappers"] },
      { name: "Blender", topics: ["Sculpting", "Shaders", "Procedural animation", "Geometry nodes"], projects: ["Mesh animation", "Jellyfish generation"] },
      { name: "Circuits & Electronics" },
    ],
  },
  {
    year: "2024–25",
    workshops: [
      { name: "UI/UX + Web Development" },
      { name: "Go" },
      { name: "Cybersecurity" },
      { name: "Art + Animation" },
      { name: "Music + Games" },
    ],
  },
  {
    year: "2023–24",
    workshops: [
      { name: "Web Scraping" },
      { name: "Intro to Rust" },
      { name: "Roblox Game Dev" },
      { name: "Flutter App Development" },
      {
        name: "Cloud Services",
        link: { label: "Demo code", href: "https://github.com/sbcsclub/cloud-functions-demo" },
      },
    ],
  },
];
