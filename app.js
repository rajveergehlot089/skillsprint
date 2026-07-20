const topics = [
  {
    id: "java",
    title: "Java",
    group: "Programming",
    analogy: "Java is like a strict recipe book: it asks you to name every ingredient before cooking.",
    core: "Java is a compiled, object-oriented language used for apps, servers, and Android systems.",
    example: "A banking app can use Java classes for Account, Customer, and Transaction.",
    code: "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello\");\n  }\n}",
    challenge: "What word starts the main class in the example?",
    answers: ["class"],
    hint: "It is the keyword before Main.",
    quiz: {
      question: "Java code is usually organized around...",
      options: ["Objects and classes", "Only colors", "Spreadsheets"],
      correct: 0
    },
    trick: "Java likes structure: class first, action inside.",
    deeper: "A class is a blueprint. An object is one real thing made from that blueprint."
  },
  {
    id: "python",
    title: "Python",
    group: "Programming",
    analogy: "Python is like writing instructions in plain classroom English.",
    core: "Python is a beginner-friendly language for scripts, web apps, data, AI, and automation.",
    example: "A script can rename files, clean data, or train a small AI model.",
    code: "name = \"Raj\"\nprint(\"Hello\", name)",
    challenge: "Which command prints text in Python?",
    answers: ["print"],
    hint: "It starts with p and sends words to the screen.",
    quiz: {
      question: "Python is popular because it is...",
      options: ["Readable and flexible", "Only for CSS", "A database"],
      correct: 0
    },
    trick: "Python = plain steps first, fancy power later.",
    deeper: "Indentation matters in Python because spaces show which lines belong together."
  },
  {
    id: "c",
    title: "C",
    group: "Programming",
    analogy: "C is like building with raw tools: powerful, fast, and close to the machine.",
    core: "C is a low-level language used for operating systems, embedded devices, and performance-heavy code.",
    example: "A tiny sensor can run C code to read temperature and control a fan.",
    code: "#include <stdio.h>\nint main() {\n  printf(\"Hello\");\n  return 0;\n}",
    challenge: "Which function prints text in this C example?",
    answers: ["printf"],
    hint: "It ends with f.",
    quiz: {
      question: "C is often used when you need...",
      options: ["Speed and hardware control", "Page colors only", "Slides"],
      correct: 0
    },
    trick: "C = close to the computer.",
    deeper: "C makes you manage details like memory more directly than many modern languages."
  },
  {
    id: "cpp",
    title: "C++",
    group: "Programming",
    analogy: "C++ is C with a bigger toolbox for building large machines.",
    core: "C++ adds object-oriented and generic programming to fast system-level coding.",
    example: "Game engines use C++ for speed, graphics, physics, and memory control.",
    code: "#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"Hello\";\n}",
    challenge: "Which command sends output in this C++ example?",
    answers: ["cout"],
    hint: "It starts with c and uses double angle arrows.",
    quiz: {
      question: "C++ is commonly used for...",
      options: ["Game engines", "Only web page headings", "Image filters in CSS"],
      correct: 0
    },
    trick: "C++ = C plus classes plus speed.",
    deeper: "C++ supports classes, templates, pointers, and performance-focused design."
  },
  {
    id: "html",
    title: "HTML",
    group: "Web",
    analogy: "HTML is the skeleton of a webpage.",
    core: "HTML tells the browser what each part of a page is: heading, paragraph, image, link, or form.",
    example: "A portfolio page uses headings for your name, paragraphs for your bio, and links for projects.",
    code: "<h1>Hello</h1>\n<p>I love coding.</p>",
    challenge: "Which tag should you use for the biggest heading?",
    answers: ["h1", "<h1>"],
    hint: "Heading tags count from 1 to 6. The biggest is number 1.",
    quiz: {
      question: "HTML mainly controls the page...",
      options: ["Structure", "Colors only", "Server memory"],
      correct: 0
    },
    trick: "HTML = House frame.",
    deeper: "Most HTML elements have an opening tag, content, and a closing tag."
  },
  {
    id: "css",
    title: "CSS",
    group: "Web",
    analogy: "CSS is the outfit and decoration for a webpage.",
    core: "CSS changes how HTML looks: color, spacing, layout, fonts, borders, and responsiveness.",
    example: "A button can become blue, rounded, and easy to tap on mobile with CSS.",
    code: "button {\n  color: white;\n  background: blue;\n}",
    challenge: "Which CSS property changes text color?",
    answers: ["color"],
    hint: "The property name is exactly what you want to change.",
    quiz: {
      question: "CSS is mostly used for...",
      options: ["Styling", "Storing users", "Compiling Java"],
      correct: 0
    },
    trick: "CSS = Clothes, Skin, Style.",
    deeper: "Selectors choose elements. Properties say what to change. Values say the new setting."
  },
  {
    id: "javascript",
    title: "JavaScript",
    group: "Web",
    analogy: "JavaScript is the remote control that makes a webpage react.",
    core: "JavaScript adds behavior: clicks, forms, animations, data changes, and app logic.",
    example: "A quiz button checks your answer and updates your score using JavaScript.",
    code: "const score = 10;\nconsole.log(score);",
    challenge: "Which keyword creates the score variable here?",
    answers: ["const"],
    hint: "It means this variable should not be reassigned.",
    quiz: {
      question: "JavaScript mainly adds...",
      options: ["Interactivity", "Only headings", "SQL tables"],
      correct: 0
    },
    trick: "HTML is nouns, CSS is looks, JavaScript is verbs.",
    deeper: "JavaScript reads events, changes the DOM, and can request data from APIs."
  },
  {
    id: "react",
    title: "React",
    group: "Web",
    analogy: "React is like building a page from reusable LEGO blocks.",
    core: "React builds user interfaces with components that update when state changes.",
    example: "A cart icon updates when you add an item without reloading the page.",
    code: "function Button() {\n  return <button>Save</button>;\n}",
    challenge: "What is the reusable UI block called in React?",
    answers: ["component", "components"],
    hint: "It starts with c and can be reused.",
    quiz: {
      question: "React is best known for...",
      options: ["Components", "Database backups", "Docker images"],
      correct: 0
    },
    trick: "React reacts when state changes.",
    deeper: "Props pass data into components. State stores data that can change."
  },
  {
    id: "node",
    title: "Node.js",
    group: "Web",
    analogy: "Node.js lets JavaScript leave the browser and work in the kitchen.",
    core: "Node.js runs JavaScript on a server or computer, often for APIs and tools.",
    example: "A Node server can receive a login request and send back user data.",
    code: "console.log(\"Server starting\");",
    challenge: "Node.js lets which language run outside the browser?",
    answers: ["javascript", "js"],
    hint: "It is the language used for browser interactivity.",
    quiz: {
      question: "Node.js is commonly used for...",
      options: ["Backend APIs", "CSS colors", "Figma frames"],
      correct: 0
    },
    trick: "Node = JavaScript on the server.",
    deeper: "Node uses packages from npm to add server, database, and tooling features."
  },
  {
    id: "django",
    title: "Django",
    group: "Backend",
    analogy: "Django is a restaurant kit for building web apps fast.",
    core: "Django is a Python framework with routing, database models, templates, forms, and admin tools.",
    example: "A blog can use Django models for posts and views for showing pages.",
    code: "def home(request):\n    return render(request, \"home.html\")",
    challenge: "Django is built with which programming language?",
    answers: ["python"],
    hint: "It is the readable language from the Programming group.",
    quiz: {
      question: "A framework helps you...",
      options: ["Build with ready patterns", "Only pick colors", "Charge a battery"],
      correct: 0
    },
    trick: "Django = Python web toolkit.",
    deeper: "Django follows MTV: Model, Template, View."
  },
  {
    id: "pandas",
    title: "Pandas",
    group: "Data",
    analogy: "Pandas is like a smart spreadsheet inside Python.",
    core: "Pandas helps load, clean, filter, group, and analyze table-like data.",
    example: "You can find average sales per city from a CSV file.",
    code: "import pandas as pd\ndf = pd.read_csv(\"sales.csv\")",
    challenge: "What short alias is commonly used for pandas?",
    answers: ["pd"],
    hint: "It is two letters in the import line.",
    quiz: {
      question: "Pandas is mainly used for...",
      options: ["Data analysis", "CSS layout", "Mobile screens"],
      correct: 0
    },
    trick: "Pandas = Python tables.",
    deeper: "A DataFrame is the main pandas table object."
  },
  {
    id: "mysql",
    title: "MySQL",
    group: "Data",
    analogy: "MySQL is a neat cupboard with labeled shelves and rows.",
    core: "MySQL stores structured data in tables and uses SQL to query it.",
    example: "An online shop stores users, products, and orders in MySQL tables.",
    code: "SELECT name FROM users;",
    challenge: "Which SQL command reads data from a table?",
    answers: ["select"],
    hint: "It is the first word in the sample query.",
    quiz: {
      question: "MySQL is a...",
      options: ["Relational database", "CSS framework", "Phone app"],
      correct: 0
    },
    trick: "MySQL = rows, columns, relationships.",
    deeper: "Tables can connect with keys, such as user_id in an orders table."
  },
  {
    id: "mongodb",
    title: "MongoDB",
    group: "Data",
    analogy: "MongoDB is like storing flexible folders instead of fixed table rows.",
    core: "MongoDB stores data as document-like objects, often in JSON-style format.",
    example: "A product document can store name, price, tags, and reviews together.",
    code: "db.products.find({ price: 99 })",
    challenge: "MongoDB stores data mainly as what kind of records?",
    answers: ["document", "documents"],
    hint: "They are flexible JSON-like records.",
    quiz: {
      question: "MongoDB is often called a...",
      options: ["Document database", "CSS reset", "Compiler"],
      correct: 0
    },
    trick: "Mongo = flexible documents.",
    deeper: "Collections hold documents, similar to how tables hold rows."
  },
  {
    id: "git",
    title: "Git",
    group: "Tools",
    analogy: "Git is a time machine for your code.",
    core: "Git tracks file changes so you can save versions, compare work, and go back safely.",
    example: "Before trying a risky feature, commit your working version.",
    code: "git status\ngit add .\ngit commit -m \"first save\"",
    challenge: "Which Git command shows changed files?",
    answers: ["git status", "status"],
    hint: "It asks Git for the current situation.",
    quiz: {
      question: "A commit is like...",
      options: ["A saved checkpoint", "A CSS color", "A database row only"],
      correct: 0
    },
    trick: "Git = checkpoints for code.",
    deeper: "Branches let you try changes without disturbing the main line."
  },
  {
    id: "github",
    title: "GitHub",
    group: "Tools",
    analogy: "GitHub is a cloud notebook where teams share Git projects.",
    core: "GitHub hosts repositories, pull requests, issues, and collaboration tools.",
    example: "A team reviews a feature in a pull request before merging it.",
    code: "git push origin main",
    challenge: "GitHub stores code projects called what?",
    answers: ["repo", "repos", "repository", "repositories"],
    hint: "Short form: repo.",
    quiz: {
      question: "A pull request is used to...",
      options: ["Review and merge code", "Change font size only", "Format a hard drive"],
      correct: 0
    },
    trick: "Git is local memory. GitHub is shared memory.",
    deeper: "Issues track tasks and bugs. Pull requests track proposed code changes."
  },
  {
    id: "docker",
    title: "Docker",
    group: "Tools",
    analogy: "Docker packs your app into a lunchbox with everything it needs.",
    core: "Docker uses containers so apps run consistently across machines.",
    example: "A Node app can run with the same version of Node on every laptop and server.",
    code: "docker run hello-world",
    challenge: "Docker runs apps inside lightweight packages called what?",
    answers: ["container", "containers"],
    hint: "They hold the app and its environment.",
    quiz: {
      question: "Docker helps fix...",
      options: ["Works on my machine problems", "HTML headings", "Figma colors"],
      correct: 0
    },
    trick: "Docker = app in a box.",
    deeper: "Images are templates. Containers are running copies of images."
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    group: "Tools",
    analogy: "Kubernetes is a traffic manager for many containers.",
    core: "Kubernetes deploys, scales, restarts, and manages containerized apps.",
    example: "If one app container crashes, Kubernetes can start a replacement.",
    code: "kubectl get pods",
    challenge: "Kubernetes manages many Docker-like what?",
    answers: ["container", "containers"],
    hint: "Docker creates these app boxes.",
    quiz: {
      question: "Kubernetes is useful when apps need...",
      options: ["Scaling and recovery", "Only text color", "A single HTML file"],
      correct: 0
    },
    trick: "Kubernetes = conductor for containers.",
    deeper: "Pods are the smallest deployable units in Kubernetes."
  },
  {
    id: "dsa",
    title: "DSA",
    group: "Core Skills",
    kind: "dsa"
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    group: "Core Skills",
    analogy: "Problem solving is like finding the shortest path through a maze.",
    core: "Break the problem, spot the pattern, test small cases, then build the solution.",
    example: "For a missing number problem, test tiny lists first: [1, 2, 4].",
    code: "Understand -> Plan -> Try -> Test -> Improve",
    challenge: "What should you do before writing code?",
    answers: ["understand", "plan", "think"],
    hint: "Read the problem and make a small plan first.",
    quiz: {
      question: "A good first move is to...",
      options: ["Test a tiny example", "Write random code", "Skip the question"],
      correct: 0
    },
    trick: "UPTI: Understand, Plan, Try, Improve.",
    deeper: "Great solvers compare the new problem to patterns they already know."
  },
  {
    id: "figma",
    title: "Figma",
    group: "Design",
    analogy: "Figma is a shared whiteboard for designing screens.",
    core: "Figma helps design, prototype, and collaborate on UI layouts.",
    example: "A login screen can be designed in Figma before developers code it.",
    code: "Frame -> Components -> Prototype",
    challenge: "What is the main screen container called in Figma?",
    answers: ["frame", "frames"],
    hint: "It is like an artboard.",
    quiz: {
      question: "Figma is mainly for...",
      options: ["Interface design", "Database queries", "Server scaling"],
      correct: 0
    },
    trick: "Figma frames hold screens.",
    deeper: "Components let you reuse buttons, cards, nav bars, and form fields."
  },
  {
    id: "wireframing",
    title: "Wireframing",
    group: "Design",
    analogy: "A wireframe is the pencil sketch before painting a room.",
    core: "Wireframes show layout and flow before final colors, fonts, and images.",
    example: "A shopping app wireframe maps product cards, cart button, and checkout steps.",
    code: "Boxes -> Labels -> Flow",
    challenge: "Should a wireframe focus first on layout or final colors?",
    answers: ["layout"],
    hint: "Wireframes are early structure sketches.",
    quiz: {
      question: "Wireframes help you plan...",
      options: ["Structure and flow", "Only animations", "Server memory"],
      correct: 0
    },
    trick: "Wireframe = where things go.",
    deeper: "Low-fidelity wireframes stay rough so changes feel cheap."
  },
  {
    id: "android",
    title: "Android",
    group: "Mobile",
    analogy: "Android is the neighborhood where many phones run apps.",
    core: "Android development builds apps for Android phones, tablets, TVs, and devices.",
    example: "A notes app can store text, show lists, and send reminders on Android.",
    code: "MainActivity -> Layout -> App logic",
    challenge: "Android apps commonly have screens called what?",
    answers: ["activity", "activities"],
    hint: "MainActivity is one example.",
    quiz: {
      question: "Android development targets...",
      options: ["Android devices", "Only SQL tables", "Only Figma frames"],
      correct: 0
    },
    trick: "Android = app screens plus device features.",
    deeper: "Modern Android often uses Kotlin and Jetpack libraries."
  },
  {
    id: "flutter",
    title: "Flutter",
    group: "Mobile",
    analogy: "Flutter is one toolkit that can paint apps on many screens.",
    core: "Flutter uses Dart and widgets to build cross-platform mobile, web, and desktop apps.",
    example: "One Flutter codebase can create Android and iOS versions of a habit tracker.",
    code: "Text(\"Hello\")",
    challenge: "Flutter builds UI using reusable pieces called what?",
    answers: ["widget", "widgets"],
    hint: "Everything in Flutter UI is one of these.",
    quiz: {
      question: "Flutter uses which language?",
      options: ["Dart", "SQL", "HTML only"],
      correct: 0
    },
    trick: "Flutter = widgets everywhere.",
    deeper: "State controls what the widgets show at any moment."
  },
  {
    id: "ai-ml",
    title: "AI/ML",
    group: "Advanced",
    analogy: "AI/ML is teaching a computer by examples instead of exact rules.",
    core: "Machine learning finds patterns in data and uses them to make predictions.",
    example: "A model learns from house prices and predicts the price of a new house.",
    code: "data -> train model -> predict",
    challenge: "ML learns from rules typed by humans or from examples?",
    answers: ["examples", "data"],
    hint: "The model studies previous cases.",
    quiz: {
      question: "A trained ML model can...",
      options: ["Make predictions", "Style CSS only", "Create Git commits"],
      correct: 0
    },
    trick: "ML = examples in, predictions out.",
    deeper: "Training adjusts a model so its predictions get closer to correct answers."
  },
  {
    id: "blockchain",
    title: "Blockchain",
    group: "Advanced",
    analogy: "Blockchain is a notebook copied across many computers.",
    core: "A blockchain stores records in linked blocks that are hard to secretly change.",
    example: "A payment network can record transfers in a shared ledger.",
    code: "block -> hash -> next block",
    challenge: "Blockchain records are grouped into what?",
    answers: ["block", "blocks"],
    hint: "It is in the name.",
    quiz: {
      question: "A blockchain is often described as a...",
      options: ["Shared ledger", "CSS selector", "Phone sensor"],
      correct: 0
    },
    trick: "Blocks link into a chain.",
    deeper: "Hashes help connect blocks and reveal if old data changes."
  },
  {
    id: "iot",
    title: "IoT",
    group: "Advanced",
    analogy: "IoT is everyday objects getting tiny internet voices.",
    core: "IoT connects physical devices, sensors, and software so they can send and receive data.",
    example: "A smart thermostat senses temperature and adjusts heating automatically.",
    code: "sensor -> data -> cloud -> action",
    challenge: "IoT devices often collect data using what?",
    answers: ["sensor", "sensors"],
    hint: "They measure things like heat, light, or motion.",
    quiz: {
      question: "IoT connects...",
      options: ["Physical devices to software", "Only CSS files", "Only SQL rows"],
      correct: 0
    },
    trick: "IoT = internet for things.",
    deeper: "IoT systems often include sensors, networks, cloud services, and dashboards."
  },
  {
    id: "aws",
    title: "AWS",
    group: "Cloud",
    analogy: "AWS is renting computer power instead of buying a computer room.",
    core: "AWS provides cloud services for servers, storage, databases, networking, AI, and deployment.",
    example: "A website can run on EC2, store files in S3, and use RDS for a database.",
    code: "EC2 = servers\nS3 = files\nRDS = databases",
    challenge: "Which AWS service is commonly used for file storage?",
    answers: ["s3"],
    hint: "It has one letter and one number.",
    quiz: {
      question: "Cloud computing means...",
      options: ["Renting computing services", "Only editing HTML", "Drawing wireframes"],
      correct: 0
    },
    trick: "AWS = rent servers, storage, and services.",
    deeper: "Cloud apps scale by adding resources when demand grows."
  }
];

const dsaLevels = [
  ["Beginner", 500],
  ["Easy", 900],
  ["Medium", 1300],
  ["Hard", 900],
  ["Expert", 400]
];

const dsaPatterns = [
  {
    id: "sliding-window",
    title: "Sliding Window",
    simple: "Keep a moving section of an array or string instead of restarting every time.",
    examples: ["Max sum of subarray size k", "Longest substring without repeating characters"],
    practice: [
      "Maximum sum of k consecutive numbers",
      "Longest substring with at most two distinct characters",
      "Smallest subarray with sum at least target"
    ],
    challenge: "For max sum of k numbers, what should the moving window track?",
    answers: ["sum", "window sum"],
    hint: "Add the new number, remove the old number, keep one running value."
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    simple: "Use two positions that move through data to avoid checking every pair.",
    examples: ["Pair sum in sorted array", "Reverse a string in place"],
    practice: ["Two sum in sorted array", "Remove duplicates from sorted array", "Container with most water"],
    challenge: "In a sorted pair-sum problem, where do the two pointers usually start?",
    answers: ["start and end", "left and right", "both ends"],
    hint: "One pointer begins low, the other begins high."
  },
  {
    id: "recursion",
    title: "Recursion",
    simple: "Solve a smaller version of the same problem until you reach a stop point.",
    examples: ["Factorial", "Tree traversal"],
    practice: ["Print numbers from n to 1", "Reverse a linked list", "Generate subsets"],
    challenge: "What must every recursion have to stop safely?",
    answers: ["base case", "base"],
    hint: "It is the simplest case that returns directly."
  },
  {
    id: "dp",
    title: "Dynamic Programming",
    simple: "Remember answers to smaller problems so you do not solve them again.",
    examples: ["Climbing stairs", "0/1 knapsack"],
    practice: ["Fibonacci with memoization", "Coin change", "Longest common subsequence"],
    challenge: "DP avoids repeated work by storing what?",
    answers: ["answers", "results", "states", "subproblems"],
    hint: "Think saved results from earlier subproblems."
  },
  {
    id: "graphs",
    title: "Graphs",
    simple: "Model things as nodes connected by edges, like cities and roads.",
    examples: ["Shortest path", "Friend network traversal"],
    practice: ["Number of islands", "Clone graph", "Course schedule"],
    challenge: "In graph problems, what connects two nodes?",
    answers: ["edge", "edges"],
    hint: "Cities have roads; graphs have this."
  }
];

const storageKey = "skillsprint-progress-v1";
const state = loadState();

let selectedQuiz = null;

const topicList = document.querySelector("#topicList");
const topicSearch = document.querySelector("#topicSearch");
const lessonPanel = document.querySelector("#lessonPanel");
const lessonTitle = document.querySelector("#lessonTitle");
const xpValue = document.querySelector("#xpValue");
const levelValue = document.querySelector("#levelValue");
const streakValue = document.querySelector("#streakValue");
const progressValue = document.querySelector("#progressValue");
const progressBar = document.querySelector("#progressBar");
const difficultyValue = document.querySelector("#difficultyValue");
const weakList = document.querySelector("#weakList");
const skillMap = document.querySelector("#skillMap");
const recallPrompt = document.querySelector("#recallPrompt");

function loadState() {
  const fallback = {
    selectedTopic: "html",
    dsaPattern: "sliding-window",
    xp: 0,
    streak: 0,
    completed: [],
    weak: {},
    review: [],
    interactions: 0,
    difficulty: "Beginner",
    quizChoice: null,
    dsaAttempted: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...fallback, ...saved };
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function byId(id) {
  return topics.find((topic) => topic.id === id) || topics[0];
}

function activeDsaPattern() {
  return dsaPatterns.find((pattern) => pattern.id === state.dsaPattern) || dsaPatterns[0];
}

function normalize(value) {
  return value.toLowerCase().replace(/[<>(){}[\].,;:'"`]/g, "").replace(/\s+/g, " ").trim();
}

function answerMatches(value, answers) {
  const clean = normalize(value);
  return answers.some((answer) => clean.includes(normalize(answer)));
}

function addWeak(topicId) {
  state.weak[topicId] = (state.weak[topicId] || 0) + 1;
  state.streak = 0;
  state.difficulty = difficultyForStreak(state.streak);
  saveState();
  renderStats();
}

function completeTopic(topicId, amount) {
  state.xp += amount;
  state.streak += 1;
  state.interactions += 1;
  state.difficulty = difficultyForStreak(state.streak);

  if (!state.completed.includes(topicId)) {
    state.completed.push(topicId);
  }

  const topic = byId(topicId);
  if (!state.review.some((item) => item.topicId === topicId)) {
    state.review.push({
      topicId,
      prompt: `Explain ${topic.title} back in one short sentence.`,
      dueAt: state.interactions + 2
    });
  }

  saveState();
  renderAll(false);
}

function renderTopics() {
  const query = normalize(topicSearch.value || "");
  const groups = new Map();

  topics
    .filter((topic) => !query || normalize(`${topic.title} ${topic.group}`).includes(query))
    .forEach((topic) => {
      if (!groups.has(topic.group)) groups.set(topic.group, []);
      groups.get(topic.group).push(topic);
    });

  topicList.innerHTML = [...groups.entries()]
    .map(([group, groupTopics]) => {
      const buttons = groupTopics
        .map((topic) => {
          const classes = [
            "topic-button",
            topic.id === state.selectedTopic ? "active" : "",
            state.completed.includes(topic.id) ? "completed" : ""
          ]
            .filter(Boolean)
            .join(" ");
          return `<button class="${classes}" type="button" data-topic="${topic.id}"><span>${topic.title}</span></button>`;
        })
        .join("");
      return `<section class="topic-group"><h3>${group}</h3>${buttons}</section>`;
    })
    .join("");
}

function renderStats() {
  const progress = Math.round((state.completed.length / topics.length) * 100);
  xpValue.textContent = state.xp;
  levelValue.textContent = Math.max(1, Math.floor(state.xp / 100) + 1);
  streakValue.textContent = state.streak;
  difficultyValue.textContent = state.difficulty;
  progressValue.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;

  skillMap.innerHTML = topics
    .map((topic) => {
      const status = state.completed.includes(topic.id) ? "done" : state.weak[topic.id] ? "weak" : "";
      return `<span class="map-cell ${status}" title="${topic.title}"></span>`;
    })
    .join("");

  const weakEntries = Object.entries(state.weak)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  weakList.innerHTML = weakEntries.length
    ? weakEntries.map(([id, count]) => `<li>${byId(id).title}: ${count} nudge${count > 1 ? "s" : ""}</li>`).join("")
    : `<li class="empty-note">None yet.</li>`;

  const due = state.review.find((item) => item.dueAt <= state.interactions);
  recallPrompt.textContent = due ? due.prompt : "Complete a lesson to unlock review.";
}

function difficultyForStreak(streak) {
  if (streak >= 9) return "Hard";
  if (streak >= 6) return "Medium";
  if (streak >= 3) return "Easy";
  return "Beginner";
}

function renderLesson() {
  const topic = byId(state.selectedTopic);
  lessonTitle.textContent = topic.kind === "dsa" ? "DSA Pattern Trainer" : `${topic.title} Beginner`;

  if (topic.kind === "dsa") {
    renderDsa();
    return;
  }

  selectedQuiz = null;
  lessonPanel.innerHTML = `
    <div class="lesson-grid">
      <section class="module tint-teal">
        <h2>Explain Like I'm 10</h2>
        <p>${topic.analogy}</p>
        <h3>Core Concept</h3>
        <p>${topic.core}</p>
        <h3>Real-world Example</h3>
        <p>${topic.example}</p>
      </section>

      <section class="module">
        <h2>Mini Challenge</h2>
        <p>${topic.challenge}</p>
        <pre class="code-sample"><code>${escapeHtml(topic.code)}</code></pre>
        <div class="answer-row">
          <input class="answer-input" id="challengeAnswer" type="text" placeholder="Your answer" />
          <button class="small-btn" type="button" data-check="challenge"><span>&gt;</span>Check</button>
        </div>
        <div class="feedback" id="challengeFeedback">Try first. A hint appears if you need it.</div>
      </section>

      <section class="module tint-blue" id="quizBlock">
        <h2>Quick Quiz</h2>
        <p>${topic.quiz.question}</p>
        <div class="quiz-options">
          ${topic.quiz.options
            .map((option, index) => `<button class="choice-btn" type="button" data-choice="${index}">${option}</button>`)
            .join("")}
        </div>
        <div class="answer-row">
          <button class="small-btn" type="button" data-check="quiz"><span>?</span>Submit Quiz</button>
        </div>
        <div class="feedback" id="quizFeedback">Pick one option.</div>
      </section>

      <section class="module tint-coral">
        <h2>Memory Trick</h2>
        <p>${topic.trick}</p>
        <button class="small-btn" type="button" data-action="deeper"><span>+</span>Deeper</button>
        <div class="deeper" id="deeperBlock">
          <p>${topic.deeper}</p>
          <p><strong>Recall:</strong> How is ${topic.title} different from ${compareTarget(topic)}?</p>
        </div>
      </section>
    </div>
  `;
}

function compareTarget(topic) {
  if (topic.id === "html") return "CSS";
  if (topic.id === "css") return "HTML";
  if (topic.group === "Data") return "a spreadsheet";
  if (topic.group === "Tools") return "writing code by hand";
  return "a tool you already know";
}

function renderDsa() {
  const pattern = activeDsaPattern();
  lessonPanel.innerHTML = `
    <div class="lesson-grid">
      <section class="module tint-teal">
        <h2>4000 Question Roadmap</h2>
        <div class="dsa-levels">
          ${dsaLevels
            .map(([name, count]) => `<div class="level-pill"><strong>${name}</strong><span>${count} questions</span></div>`)
            .join("")}
        </div>
      </section>

      <section class="module">
        <h2>Pattern</h2>
        <select class="pattern-select" id="patternSelect" aria-label="DSA pattern">
          ${dsaPatterns
            .map((item) => `<option value="${item.id}" ${item.id === pattern.id ? "selected" : ""}>${item.title}</option>`)
            .join("")}
        </select>
        <h3>${pattern.title}</h3>
        <p>${pattern.simple}</p>
        <h3>Examples</h3>
        <ul class="compact-list">
          ${pattern.examples.map((example) => `<li>${example}</li>`).join("")}
        </ul>
      </section>

      <section class="module tint-blue">
        <h2>Practice Problems</h2>
        <ul class="practice-list">
          ${pattern.practice.map((item, index) => `<li>${index + 1}. ${item}</li>`).join("")}
        </ul>
      </section>

      <section class="module tint-coral">
        <h2>Solve First</h2>
        <p>${pattern.challenge}</p>
        <div class="answer-row">
          <input class="answer-input" id="dsaAnswer" type="text" placeholder="Your idea" />
          <button class="small-btn" type="button" data-check="dsa"><span>&gt;</span>Check</button>
        </div>
        <div class="answer-row">
          <button class="small-btn" type="button" data-action="dsa-hint"><span>?</span>Hint</button>
          <button class="small-btn" type="button" data-action="dsa-answer"><span>#</span>Show After Try</button>
        </div>
        <div class="feedback" id="dsaFeedback">Try the first move before opening the answer.</div>
      </section>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function checkChallenge() {
  const topic = byId(state.selectedTopic);
  const input = document.querySelector("#challengeAnswer");
  const feedback = document.querySelector("#challengeFeedback");

  if (!input || !feedback) return;

  if (answerMatches(input.value, topic.answers)) {
    feedback.className = "feedback good";
    feedback.textContent = "Correct. +10 XP. Next time, say it even faster from memory.";
    completeTopic(topic.id, 10);
  } else {
    feedback.className = "feedback nudge";
    feedback.textContent = `Hint: ${topic.hint}`;
    addWeak(topic.id);
  }
}

function checkQuiz() {
  const topic = byId(state.selectedTopic);
  const feedback = document.querySelector("#quizFeedback");
  const buttons = [...document.querySelectorAll("[data-choice]")];

  if (!feedback || selectedQuiz === null) {
    if (feedback) feedback.textContent = "Choose one option first.";
    return;
  }

  buttons.forEach((button) => button.classList.remove("correct", "wrong"));

  if (selectedQuiz === topic.quiz.correct) {
    buttons[selectedQuiz].classList.add("correct");
    feedback.className = "feedback good";
    feedback.textContent = "Nice. +6 XP. Your difficulty can move up a notch.";
    completeTopic(topic.id, 6);
  } else {
    buttons[selectedQuiz].classList.add("wrong");
    feedback.className = "feedback nudge";
    feedback.textContent = "Hint: match the topic to its main job.";
    addWeak(topic.id);
  }
}

function checkDsa() {
  const pattern = activeDsaPattern();
  const input = document.querySelector("#dsaAnswer");
  const feedback = document.querySelector("#dsaFeedback");

  if (!input || !feedback) return;

  state.dsaAttempted = true;
  if (answerMatches(input.value, pattern.answers)) {
    feedback.className = "feedback good";
    feedback.textContent = "Good pattern thinking. +12 XP. Now try problem 2 with the same lens.";
    completeTopic("dsa", 12);
  } else {
    feedback.className = "feedback nudge";
    feedback.textContent = `Hint: ${pattern.hint}`;
    addWeak("dsa");
  }
  saveState();
}

function showDsaHint() {
  const feedback = document.querySelector("#dsaFeedback");
  if (!feedback) return;
  feedback.className = "feedback nudge";
  feedback.textContent = `Hint: ${activeDsaPattern().hint}`;
}

function showDsaAnswer() {
  const feedback = document.querySelector("#dsaFeedback");
  if (!feedback) return;
  if (!state.dsaAttempted) {
    feedback.className = "feedback nudge";
    feedback.textContent = "Make one attempt first. Even a rough idea counts.";
    return;
  }
  feedback.className = "feedback good";
  feedback.textContent = `Answer idea: ${activeDsaPattern().answers[0]}. Keep the pattern, then code the details.`;
}

function showRevision() {
  const due = state.review.find((item) => item.dueAt <= state.interactions) || state.review[0];

  if (!due) {
    lessonPanel.innerHTML = `
      <section class="module tint-blue">
        <h2>Recall</h2>
        <p>Complete one mini-lesson first.</p>
      </section>
    `;
    return;
  }

  const topic = byId(due.topicId);
  lessonTitle.textContent = `Revise ${topic.title}`;
  lessonPanel.innerHTML = `
    <section class="module tint-blue">
      <h2>Recall Prompt</h2>
      <p>${due.prompt}</p>
      <div class="answer-row">
        <input class="answer-input" id="revisionAnswer" type="text" placeholder="Explain it back" />
        <button class="small-btn" type="button" data-check="revision"><span>R</span>Check</button>
      </div>
      <div class="feedback" id="revisionFeedback">Use your own words.</div>
    </section>
  `;
}

function checkRevision() {
  const input = document.querySelector("#revisionAnswer");
  const feedback = document.querySelector("#revisionFeedback");
  if (!input || !feedback) return;

  if (normalize(input.value).split(" ").length >= 4) {
    feedback.className = "feedback good";
    feedback.textContent = "Good recall. +5 XP.";
    state.xp += 5;
    state.streak += 1;
    state.interactions += 1;
    state.review.shift();
    saveState();
    renderStats();
  } else {
    feedback.className = "feedback nudge";
    feedback.textContent = "Hint: explain what it does and when you use it.";
  }
}

function goNextTopic() {
  const index = topics.findIndex((topic) => topic.id === state.selectedTopic);
  const next = topics[(index + 1) % topics.length];
  state.selectedTopic = next.id;
  state.quizChoice = null;
  state.dsaAttempted = false;
  saveState();
  renderAll();
}

function renderAll(lesson = true) {
  renderTopics();
  renderStats();
  if (lesson) renderLesson();
}

topicList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  state.selectedTopic = button.dataset.topic;
  state.quizChoice = null;
  state.dsaAttempted = false;
  saveState();
  renderAll();
});

topicSearch.addEventListener("input", renderTopics);

document.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-choice]");
  if (choice) {
    selectedQuiz = Number(choice.dataset.choice);
    document.querySelectorAll("[data-choice]").forEach((button) => button.classList.remove("selected"));
    choice.classList.add("selected");
    return;
  }

  const check = event.target.closest("[data-check]");
  if (check?.dataset.check === "challenge") checkChallenge();
  if (check?.dataset.check === "quiz") checkQuiz();
  if (check?.dataset.check === "dsa") checkDsa();
  if (check?.dataset.check === "revision") checkRevision();

  const action = event.target.closest("[data-action]");
  if (!action) return;

  if (action.dataset.action === "start") renderLesson();
  if (action.dataset.action === "next") goNextTopic();
  if (action.dataset.action === "quiz") document.querySelector("#quizBlock")?.scrollIntoView({ behavior: "smooth" });
  if (action.dataset.action === "practice") document.querySelector("#challengeAnswer, #dsaAnswer")?.focus();
  if (action.dataset.action === "revise") showRevision();
  if (action.dataset.action === "deeper") document.querySelector("#deeperBlock")?.classList.toggle("open");
  if (action.dataset.action === "dsa-hint") showDsaHint();
  if (action.dataset.action === "dsa-answer") showDsaAnswer();
});

document.addEventListener("change", (event) => {
  if (event.target.id !== "patternSelect") return;
  state.dsaPattern = event.target.value;
  state.dsaAttempted = false;
  saveState();
  renderLesson();
});

renderAll();
