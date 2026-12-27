(() => {
  "use strict";
  const projectData = {
    "modal-cardioshift": {
      title: "CardioShift · Health Risk Prediction",
      tags: ["Completed", "Distribution Shift", "Python", "scikit-learn"],
      github:
        "https://github.com/JudyAbuquta/CS4082_health-prediction-distribution-shift",
      live: "https://judyabuquta.github.io/CS4082_health-prediction-distribution-shift/",
      what: "Can a model trained on one patient population generalize to another? This four-person CS4082 project compares UCI Heart Disease with the Framingham Heart Study.",
      how: [
        {
          label: "Distribution shift",
          desc: "Compared feature distributions and positive rates, then tested seven classifiers on the same Framingham patients.",
        },
        {
          label: "Five strategies",
          desc: "Compared hyperparameter tuning, class weighting, SMOTE-NC, decision thresholds and pooled training.",
        },
        {
          label: "External check",
          desc: "Tested a separate angiography cohort to explore transfer when the outcome is closer to the UCI diagnosis.",
        },
      ],
      highlight:
        "The pooled model missed many positive cases at the default cutoff. The interactive study shows how lowering that cutoff changes recall and false alarms without changing how the model ranks patients.",
    },
    "modal-1": {
      title: "Edge-Native Agentic NLP for Traffic Coordination",
      tags: [
        "NLP",
        "Multi-Agent",
        "RAG",
        "Knowledge Graph",
        "LLM",
        "Edge Computing",
      ],
      github: "https://github.com/JudyAbuquta/edge-native-agentic-nlp",
      what: "A smart-city traffic simulation where three cooperative AI agents communicate entirely in natural language to coordinate traffic flow — no rigid rule-based logic, just semantic reasoning.",
      how: [
        {
          label: "VehicleAgent",
          desc: "Reads edge sensor data (speed, weather, congestion) and uses RAG + LLM to produce a natural-language situation report.",
        },
        {
          label: "IncidentDetectionAgent",
          desc: "Reads the vehicle's message, classifies incidents using zero-shot LLM reasoning, and retrieves similar past cases via RAG.",
        },
        {
          label: "TrafficLightAgent",
          desc: "Uses a Knowledge Graph of roads and hospitals + policy RAG to decide actions: extend green, route ambulance, rebalance timing, or monitor.",
        },
      ],
      highlight:
        "NLP classifiers (TF-IDF + Logistic Regression / SVM) reached 80% accuracy on synthetic incident text, proving severity is learnable from language alone.",
      role: "Solo · Built the full NLP pipeline, RAG system (ChromaDB + sentence-transformers), Knowledge Graph (NetworkX), and Streamlit dashboard.",
    },
    "modal-2": {
      title: "ML for Student Placement & Salary Prediction",
      tags: [
        "Classification",
        "Regression",
        "Random Forest",
        "Python",
        "Scikit-learn",
      ],
      github:
        "https://github.com/JudyAbuquta/student-employability-salary-prediction",
      what: 'A dual ML framework answering two questions every CS student asks: "Will I get hired?" and "What salary should I expect?" — using academic records, work experience, and market data in a Saudi Arabian context.',
      how: [
        {
          label: "Placement Model",
          desc: "Random Forest classifier trained on integrated campus + survey data. Predicts hired / not hired with 84% accuracy.",
        },
        {
          label: "Salary Model",
          desc: "Random Forest regressor predicting expected salary in SAR with only 7.5% relative error (RMSE: 3,234 SAR).",
        },
        {
          label: "Key Finding",
          desc: "Work experience raises placement probability by 31 percentage points. Academic performance drives hiring; experience drives salary.",
        },
      ],
      highlight:
        "89.2% of salary predictions fell within ±5,000 SAR of actual values. First comprehensive employability study benchmarked to the Saudi market.",
      role: "Team of 4 · Led feature engineering, model evaluation across 10+ ML algorithms, and the comparative analysis write-up.",
    },
    "modal-3": {
      title: "Linear Regression via the Normal Equation",
      tags: ["Linear Algebra", "Mathematics", "JavaScript", "Chart.js"],
      github:
        "https://github.com/JudyAbuquta/linear-algebra-regression-project",
      what: "Instead of using a library, this project derives and implements linear regression from scratch using the closed-form Normal Equation — pure matrix math, no gradient descent needed.",
      how: [
        {
          label: "Normal Equation",
          desc: "Computes θ = (XᵀX)⁻¹Xᵀy entirely in JavaScript using hand-coded matrix operations: multiplication, transposition, and inversion.",
        },
        {
          label: "Visualization",
          desc: "Chart.js renders the fitted regression line over the dataset in real time as the user inputs data points.",
        },
        {
          label: "No dependencies",
          desc: "Intentionally avoids ML libraries to demonstrate deep understanding of the underlying linear algebra.",
        },
      ],
      highlight:
        "Demonstrates that a regression model can be computed analytically in a browser — no server, no training loop, just math.",
      role: "Solo · Full implementation from matrix operations to interactive chart rendering.",
    },
    "modal-4": {
      title: "Data Structures & Algorithms Project",
      tags: [
        "Union-Find",
        "Fenwick Trees",
        "Euler Tour",
        "Binary Lifting",
        "Optimization",
      ],
      github:
        "https://github.com/JudyAbuquta/data-structures-algorithms-project",
      what: "A collection of highly optimized algorithmic solutions tackling problems that require advanced data structures — going well beyond standard coursework.",
      how: [
        {
          label: "Union-Find",
          desc: "Efficient disjoint set operations with path compression and union by rank for near O(1) amortized queries.",
        },
        {
          label: "Fenwick Trees",
          desc: "Range sum queries and point updates in O(log n), applied to dynamic frequency problems.",
        },
        {
          label: "Euler Tour + Binary Lifting",
          desc: "Flattens tree hierarchy for LCA (Lowest Common Ancestor) queries and subtree range updates in O(log n).",
        },
      ],
      highlight:
        "The combination of Euler Tour + Binary Lifting reduces what would be O(n) ancestor queries to O(log n) — critical for large tree inputs.",
      role: "Solo · Designed, implemented, and optimized all solutions independently.",
    },
    "modal-5": {
      title: "Hajj Companion AI Chatbot",
      tags: ["LLM", "RAG", "Supabase", "React", "TypeScript"],
      github: "https://github.com/JudyAbuquta/hajj-companion-ai",
      live: "https://hajjbuddy-ai.lovable.app",
      what: "An AI-powered chatbot that guides pilgrims through Hajj and Umrah — answering ritual questions, logistics, health guidelines, and spiritual preparation in real time.",
      how: [
        {
          label: "RAG System",
          desc: "Retrieves answers from a curated knowledge base of authentic Islamic sources, ensuring responses are grounded rather than hallucinated.",
        },
        {
          label: "Backend",
          desc: "Supabase handles the vector database, user sessions, and real-time data retrieval for the assistant.",
        },
        {
          label: "Frontend",
          desc: "Built with React + TypeScript via Lovable, fully responsive for mobile pilgrims on the go.",
        },
      ],
      highlight:
        "Combines LLM fluency with RAG grounding to provide answers that are both conversational and religiously accurate — a critical balance for this use case.",
      role: "Team of 5 · Responsible for frontend development and UI design. Live at hajjbuddy-ai.lovable.app.",
    },
    "modal-6": {
      title: "Restaurant Ordering System in Java",
      tags: ["Java", "OOP", "Inheritance", "Polymorphism", "Software Design"],
      github: "https://github.com/JudyAbuquta/java-oop-ordering-system",
      what: "A console-based restaurant system that models a real ordering workflow using clean OOP design — menus, orders, items, and receipts all as properly structured objects.",
      how: [
        {
          label: "Class Hierarchy",
          desc: "MenuItem base class extended by Food, Drink, and Combo subclasses, with polymorphic price and description methods.",
        },
        {
          label: "Order Management",
          desc: "Order class tracks items, quantities, and computes totals. Supports adding, removing, and modifying items.",
        },
        {
          label: "Receipt Generation",
          desc: "Formatted console output with itemized breakdown, subtotal, tax, and total — mimicking a real POS system.",
        },
      ],
      highlight:
        "Every design decision prioritizes extensibility — adding a new menu category requires only a new subclass, not changes to existing code (Open/Closed Principle).",
      role: "Solo · Full design and implementation.",
    },
    "modal-7": {
      title: "Discover Dubai: A Trip Planner",
      tags: [
        "Frontend",
        "Bootstrap",
        "JavaScript",
        "LocalStorage",
        "Responsive",
      ],
      github: "https://github.com/JudyAbuquta/dubai-trip-planner",
      what: "A fully responsive travel planning website for Dubai, letting users browse attractions, filter by category, build a personal moodboard, and save their itinerary across sessions.",
      how: [
        {
          label: "Filtering System",
          desc: "Dynamic category filters (beaches, culture, food, adventure) instantly update the attraction grid without page reloads.",
        },
        {
          label: "Moodboard",
          desc: "Users can add/remove attractions to a personal moodboard — a visual shortlist of places they want to visit.",
        },
        {
          label: "Persistence",
          desc: "LocalStorage saves the moodboard between sessions so users can return and continue planning.",
        },
      ],
      highlight:
        "Built without any JS framework — all interactivity is vanilla JS, proving strong DOM fundamentals before moving to React.",
      role: "Solo · Full design, layout, and implementation.",
    },
    "modal-8": {
      title: "String Reversal in x86 Assembly",
      tags: [
        "x86 Assembly",
        "Low-Level",
        "Memory Management",
        "Stack",
        "Python Bridge",
      ],
      github: "https://github.com/JudyAbuquta/x86-string-reversal",
      what: "A low-level implementation of string reversal in 16-bit x86 Assembly, directly manipulating memory registers and the stack — with a conceptual Python interface for demonstration.",
      how: [
        {
          label: "Stack-Based Reversal",
          desc: "Characters are pushed onto the stack one by one, then popped in reverse order — exploiting LIFO to reverse the string without extra memory.",
        },
        {
          label: "Register Operations",
          desc: "SI and DI registers traverse the string in memory; AX/BX hold intermediate characters during the swap.",
        },
        {
          label: "Python Bridge",
          desc: "A conceptual Python wrapper demonstrates how high-level languages interface with low-level routines.",
        },
      ],
      highlight:
        "This project required understanding exactly what happens at the hardware level — no abstractions, no garbage collection, just raw memory and registers.",
      role: "Solo · Full assembly implementation and documentation.",
    },
    "modal-bickerbench": {
      title: "BickerBench",
      tags: [
        "LLM Evaluation",
        "Multi-Agent",
        "Adversarial AI",
        "Python",
        "Flask",
      ],
      what: "An adversarial evaluation framework for stress-testing language models. Feed it a prompt, and a multi-agent loop takes over — one agent attacks, models respond, another judges — iterating until it has a clear picture of where each model breaks.",
      how: [
        {
          label: "Multi-Agent Loop",
          desc: "An attacker agent generates and refines adversarial prompts across rounds. A separate judge agent evaluates each model response, feeding back into the next attack iteration.",
        },
        {
          label: "Parallel Model Testing",
          desc: "Multiple target models run simultaneously, so you can compare how different models hold up under the same adversarial pressure in a single session.",
        },
        {
          label: "Scoring and Review",
          desc: "Each model gets a scored vulnerability profile at the end of a run, with a human review layer for ambiguous verdicts and exportable results.",
        },
      ],
      highlight:
        "The attack isn't static — it evolves based on what the judge flags, making the pressure adaptive rather than just a fixed prompt list.",
      role: "Graduation Project · Python · Flask · Vanilla JS",
    },
  };

  const root = document.getElementById("ja-starlight"),
    q = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));
  const view = document.documentElement,
    page = q("#ja-scrollpage"),
    sky = q(".sky"),
    canvas = q("#ja-nets"),
    ctx = canvas.getContext("2d"),
    svg = q("#ja-path .trail"),
    glint = q(".glint-tip");
  const nav = all(".links > a[data-to]"),
    parts = all("[data-part]"),
    nodes = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    opts = {
      weight: 1.2,
      orb: 6,
      pace: 4.8,
      peach: "#d9967c",
      blue: "#819fa9",
    };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const position = (el) => {
    const r = el.getBoundingClientRect(),
      p = page.getBoundingClientRect();
    return {
      x: r.left - p.left + r.width / 2,
      y: r.top - p.top + r.height / 2,
      b: r.bottom - p.top,
      t: r.top - p.top,
    };
  };
  let w,
    h,
    H,
    limit,
    origin,
    records = [],
    points = [],
    activeStage = 0,
    markers = [],
    stages = [],
    lastSection = -1;
  let netFrame = 0,
    visible = true,
    pointer = null,
    drawn = 0;
  function make(el, name, attrs = {}) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    el.append(e);
    return e;
  }
  const builds = [
    ["BickerBench", "Evaluating language models with AI agents"],
    ["Smart City Traffic Coordination", "Coordinating traffic with edge AI"],
  ];
  const films = [
    ["Kill Bill: Vol. 1", "2003", "killbill", "chapter one"],
    ["The Princess and the Frog", "2009", "bayou", "New Orleans"],
    ["Little Miss Sunshine", "2006", "sunshine", "on the road"],
    ["Good Will Hunting", "1997", "chalk", "Cambridge, MA"],
    ["Dead Poets Society", "1989", "poets", "carpe diem"],
    ["Avatar: The Last Airbender", "2005", "elements", "animated series"],
    ["Wake Up Dead Man", "2025", "gothic", "Knives Out · Case 03"],
    ["Ocean’s Eleven", "2001", "ocean", "Las Vegas, NV"],
    ["Top Gun", "1986", "flight", "Miramar, CA"],
    ["Spider-Man: Into the Spider-Verse", "2018", "print", "Brooklyn, NY"],
    ["Knives Out", "2019", "mystery", "Case 01"],
    ["Glass Onion", "2022", "glass", "Knives Out · Case 02"],
  ];
  const jeddah = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  function ageInJeddah(date = new Date()) {
    const { year, month, day } = Object.fromEntries(
      jeddah.formatToParts(date).map((p) => [p.type, Number(p.value)]),
    );
    return year - 2007 - Number(month < 3 || (month === 3 && day < 21));
  }
  function updateAge() {
    const text = ageInJeddah() + " years old";
    for (const el of all("[data-age]"))
      if (el.textContent !== text) el.textContent = text;
  }
  function scheduleBirthdayCheck() {
    if (!root.isConnected) return;
    updateAge();
    setTimeout(scheduleBirthdayCheck, 60000 - (Date.now() % 60000) + 25);
  }
  scheduleBirthdayCheck();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateAge();
  });
  const memories = [
    [15, 24, "building"],
    [85, 24, "movie"],
    [85, 77, "current"],
  ];
  const hint = q(".whisper"),
    decks = { building: builds, movie: films };
  const turns = { building: 0, movie: 0 };
  let initialScroll = 0;
  let openHint = null,
    openedAt = 0,
    pending = 0,
    linger = 0,
    vanish = 0,
    hovered = null,
    tipSize = [0, 0],
    pinned = false;
  function cancelPending() {
    clearTimeout(pending);
    pending = 0;
  }
  function hideHint(soft = false) {
    cancelPending();
    clearTimeout(linger);
    clearTimeout(vanish);
    pinned = false;
    if (openHint) {
      openHint.classList.remove("showing");
      openHint.setAttribute("aria-expanded", "false");
    }
    openHint = null;
    if (soft === true && !reduce.matches && !hint.hidden) {
      hint.animate(
        [{ opacity: getComputedStyle(hint).opacity }, { opacity: 0 }],
        { duration: 370, easing: "ease-in", fill: "forwards" },
      );
      vanish = setTimeout(() => (hint.hidden = true), 370);
    } else hint.hidden = true;
  }
  function showWords(tag, words) {
    const line = document.createElement(tag);
    line.textContent = words;
    hint.append(line);
  }
  function placeHint() {
    if (!openHint) return;
    const i = nodes.indexOf(openHint),
      p = points[i];
    if (!p) return;
    const X = p.u,
      Y = p.v,
      [box, high] = tipSize;
    const current = i === 2;
    let top = current ? Math.max(Y + 11, h * 0.77 + 26) : Y - high - 12,
      left = X - box / 2;
    if (!current && top < 5) {
      left = i === 0 ? X + 15 : X - box - 15;
      top = 5;
    }
    if (current && X - box - 15 > w / 2 + 88) {
      left = X - box - 15;
      top = Y - high / 2;
    }
    if (current && top + high > h + 35 && X - box - 15 <= w / 2 + 88)
      top = h * 0.77 + 26;
    hint.style.left = clamp(left, 8, w - box - 8) + "px";
    hint.style.top = clamp(top, 5, h - high + 44) + "px";
  }
  function revealHint(i, advance = false) {
    const btn = nodes[i];
    if (openHint === btn && !advance) return;
    hideHint();
    hint.getAnimations().forEach((a) => a.cancel());
    openHint = btn;
    openedAt = performance.now();
    initialScroll = view.scrollTop;
    btn.classList.add("showing");
    btn.setAttribute("aria-expanded", "true");
    const kind = memories[i][2],
      list = decks[kind],
      num = list ? turns[kind]++ % list.length : 0,
      chosen = list?.[num];
    hint.replaceChildren();
    hint.className = "whisper " + kind;
    if (kind === "building") {
      showWords("small", "Building");
      showWords("strong", chosen[0]);
      showWords("span", chosen[1]);
    } else if (kind === "movie") {
      const [title, year, style, extra] = chosen;
      hint.classList.add(style);
      const frame = document.createElement("div");
      frame.className = "frame";
      const label = document.createElement("strong");
      label.textContent = title;
      const line = document.createElement("span");
      line.textContent = extra + "  /  " + year;
      frame.append(label, line);
      hint.append(frame);
    } else {
      showWords("small", "Currently");
      showWords("strong", "AI Engineer Intern at Ting");
      showWords("span", "BSc Computer Science · Effat University");
      showWords("span", "Specializing in Artificial Intelligence");
      showWords("span", "");
      hint.lastElementChild.dataset.age = "";
      updateAge();
    }
    hint.hidden = false;
    tipSize = [hint.offsetWidth, hint.offsetHeight];
    placeHint();
    if (!reduce.matches) {
      hint.animate(
        [
          { opacity: 0, translate: "0 3px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 290, easing: "ease-out" },
      );
    }
  }
  memories.forEach(([x, y, kind], i) => {
    const btn = document.createElement("button");
    btn.className = "speck";
    btn.style.left = x + "%";
    btn.style.top = y + "%";
    const labels = {
      movie: "Cinema",
      building: "Building",
      current: "Currently",
    };
    btn.setAttribute("aria-label", labels[kind]);
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "ja-memory");
    btn.onpointerenter = (e) => {
      if (e.pointerType !== "mouse") return;
      hovered = btn;
      cancelPending();
      pending = setTimeout(() => {
        if (hovered === btn && pointer && performance.now() - lastScroll > 280)
          revealHint(i);
      }, 340);
    };
    btn.onpointerleave = (e) => {
      if (e.pointerType !== "mouse") return;
      hovered = null;
      cancelPending();
      if (openHint === btn && !pinned) hideHint(true);
    };
    btn.onfocus = () => {
      if (btn.matches(":focus-visible") && !btn.matches(":active"))
        revealHint(i);
    };
    btn.onblur = () => {
      if (openHint === btn && !pinned) hideHint(true);
    };
    btn.onclick = (e) => {
      const advance =
        kind !== "current" &&
        openHint === btn &&
        performance.now() - openedAt > 180;
      revealHint(i, advance);
      if (e.detail > 0) {
        pinned = true;
        clearTimeout(linger);
        linger = setTimeout(() => {
          pinned = false;
          if (hovered !== btn) hideHint(true);
        }, 4200);
      }
    };
    sky.append(btn);
    nodes.push(btn);
  });
  let lastScroll = -Infinity;
  root.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".speck")) hideHint();
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideHint();
  });
  window.addEventListener(
    "scroll",
    () => {
      lastScroll = performance.now();
      pointer = null;
      if (pending || (openHint && Math.abs(view.scrollTop - initialScroll) > 1)) hideHint();
    },
    { passive: true },
  );
  let motionClock = 0,
    prevPaint = 0;
  function network() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    points = [];
    const colors = [opts.peach, opts.blue, "#b5a4aa", "#c9a995"];
    let seed = 128;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    function put(x, y, button = null) {
      const a = rnd() * Math.PI * 2,
        speed = 8 + 10 * rnd();
      points.push({
        x,
        y,
        u: x,
        v: y,
        button,
        c: colors[Math.floor(rnd() * 4)],
        r: 1 + rnd() * 1.1,
        a,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        rx: 0,
        ry: 0,
      });
    }
    nodes.forEach((n, i) => {
      const [x, y] = memories[i];
      put((w * x) / 100, (h * y) / 100, n);
      n.style.setProperty("--dot", [opts.peach, opts.blue, "#759b91"][i]);
      n.style.setProperty("--pin", opts.orb + "px");
      n.style.setProperty("--pace", opts.pace + "s");
      n.style.setProperty("--phase", -opts.pace * [0.12, 0.78, 0.45][i] + "s");
    });
    for (
      let i = 0;
      i < 300 && points.length < Math.min(135, 24 + (w * h) / 7500);
      i++
    ) {
      const x = rnd() * w,
        y = rnd() * h;
      if (
        x > w * 0.24 &&
        x < w * 0.76 &&
        y > h * 0.23 &&
        y < h * 0.64 &&
        rnd() > 0.25
      )
        continue;
      if (Math.abs(x - w / 2) < 80 && Math.abs(y - h * 0.77) < 22) continue;
      if (
        points.some(
          (p) => Math.hypot(x - p.x, y - p.y) < Math.min(w * 0.047, 29),
        )
      )
        continue;
      put(x, y);
    }
    prevPaint = 0;
    paintNet(0);
    startNet();
  }
  function paintNet(t) {
    const dt =
      reduce.matches || !prevPaint
        ? 0
        : clamp((t - prevPaint) / 1000, 0, 0.052);
    prevPaint = t;
    motionClock += dt;
    ctx.clearRect(0, 0, w, h);
    const reach = Math.min(141, Math.max(89, w * 0.173)),
      radius = Math.min(142, w * 0.27);
    for (const p of points) {
      const dx = pointer ? p.u - pointer.x : 0,
        dy = pointer ? p.v - pointer.y : 0,
        dist = pointer ? Math.hypot(dx, dy) : Infinity;
      if (p.button) {
        const still = p.button === openHint || p.button === hovered;
        const sx = Math.min(45, w * 0.045),
          sy = h * 0.054;
        const u = p.x + sx * Math.sin(motionClock * 0.36 + p.a),
          v = p.y + sy * Math.cos(motionClock * 0.51 + p.a);
        const k =
          (clamp((dist - 17) / 50) * clamp(1 - dist / radius) * 12) /
          Math.max(1, dist);
        const ease = still ? 0 : 1 - Math.exp(-dt * (dist < 32 ? 0.42 : 3.4));
        p.u += (u + dx * k - p.u) * ease;
        p.v += (v + dy * k - p.v) * ease;
        p.button.style.transform =
          "translate(-50%,-50%) translate(" +
          (p.u - p.x).toFixed(2) +
          "px," +
          (p.v - p.y).toFixed(2) +
          "px)";
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 1 || p.x > w - 1) {
          p.vx *= -1;
          p.x = clamp(p.x, 1, w - 1);
        }
        if (p.y < 1 || p.y > h - 1) {
          p.vy *= -1;
          p.y = clamp(p.y, 1, h - 1);
        }
        const k =
          (clamp(1 - dist / radius) ** 1.6 * radius * 0.94) / Math.max(1, dist);
        const ease = 1 - Math.exp(-dt * (dist < radius ? 8 : 3.1));
        p.rx += (dx * k - p.rx) * ease;
        p.ry += (dy * k - p.ry) * ease;
        p.u = p.x + p.rx;
        p.v = p.y + p.ry;
      }
    }
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j],
          dx = a.u - b.u,
          dy = a.v - b.v,
          l2 = dx * dx + dy * dy;
        if (l2 >= reach * reach) continue;
        ctx.beginPath();
        ctx.moveTo(a.u, a.v);
        ctx.lineTo(b.u, b.v);
        ctx.strokeStyle = "#849ba5";
        ctx.lineWidth = 0.81;
        ctx.globalAlpha =
          (a.button || b.button ? 0.27 : 0.22) * (1 - Math.sqrt(l2) / reach);
        ctx.stroke();
      }
    }
    const start = points[2];
    ctx.beginPath();
    ctx.moveTo(start.u, start.v);
    // Meet the first section of the trail vertically as the hero dot drifts.
    const handle = (origin.y - start.v) / 3;
    ctx.bezierCurveTo(
      start.u, start.v + handle,
      origin.x, origin.y - handle,
      origin.x, origin.y,
    );
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = opts.peach;
    ctx.globalAlpha = 0.28;
    ctx.stroke();
    ctx.setLineDash([]);
    points.forEach((p) => {
      if (p.button) return;
      ctx.beginPath();
      ctx.arc(p.u, p.v, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = 0.63;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    placeHint();
  }
  function startNet() {
    if (reduce.matches || netFrame || !visible || view.scrollTop >= h) return;
    function tick(t) {
      netFrame = 0;
      if (
        reduce.matches ||
        !visible ||
        view.scrollTop >= h ||
        !root.isConnected
      )
        return;
      // Leave the frame budget for scrolling. Resume full speed for pointer input.
      const interval = pointer ? 15 : 1000 / 30 - 1;
      if (performance.now() - lastScroll > 100 && t - drawn >= interval) {
        paintNet(t);
        drawn = t;
      }
      netFrame = requestAnimationFrame(tick);
    }
    netFrame = requestAnimationFrame(tick);
  }
  sky.addEventListener("pointermove", (e) => {
    const r = sky.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  sky.addEventListener("pointerleave", () => (pointer = null));
  sky.addEventListener("pointerup", (e) => {
    if (e.pointerType === "touch") pointer = null;
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) startNet();
    else cancelPending();
  }).observe(sky);
  function build() {
    const resizeNetwork =
      w !== page.clientWidth || h !== sky.clientHeight || !points.length;
    w = page.clientWidth;
    h = sky.clientHeight;
    H = page.clientHeight;
    limit = document.documentElement.scrollHeight - view.clientHeight;
    if (!w || limit <= 0) return;
    origin = { x: w * 0.84, y: h * 0.92, t: h * 0.92 };
    records = parts.map((part, i) => {
      const title = i ? position(part.querySelector("h2")) : origin;
      return {
        y: title.y,
        top: i ? title.t : 0,
        end: position(part).b,
        id: part.dataset.part,
        label: nav[i].textContent,
      };
    });
    if (resizeNetwork) {
      hideHint();
      network();
    }
    svg.replaceChildren();
    markers = [];
    const defs = make(svg, "defs"),
      grad = make(defs, "linearGradient", {
        id: "ja-inks",
        gradientUnits: "userSpaceOnUse",
        x1: 0,
        x2: 0,
        y1: origin.y,
        y2: H,
      });
    for (const [y, c] of [
      [origin.y, opts.peach],
      [records[2].y, opts.peach],
      [records[3].y, opts.blue],
      [records[5].y, opts.peach],
      [records[7].y, opts.blue],
      [H, opts.peach],
    ])
      make(grad, "stop", {
        offset: (y - origin.y) / (H - origin.y),
        "stop-color": c,
      });
    const ink = "url(#ja-inks)",
      base = make(svg, "path", {
        stroke: ink,
        "stroke-opacity": 0.32,
        "stroke-dasharray": "3 5",
        "stroke-linecap": "round",
        "stroke-width": 1.4,
        fill: "none",
      });
    // Each curve has its own stroke so scrolling updates only the active segment.
    let d = "M " + origin.x + " " + origin.y;
    let start = d;
    stages = [{ y: origin.y, len: 0 }];
    activeStage = 0;
    let knot = { x: origin.x, y: origin.y, dx: 0, dy: 31 };
    const add = (s, y) => {
      d += " " + s;
      const segment = make(svg, "path", {
        d: start + " " + s,
        stroke: ink,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": opts.weight,
        fill: "none",
        "stroke-dasharray": "0 100000",
      });
      const length = segment.getTotalLength();
      const len = stages.at(-1).len + length;
      start = "M " + knot.x + " " + knot.y;
      stages.push({ y, len, segment, length });
    };
    // A knot stores the outgoing handle. Reflect it for the incoming handle
    // so the two curves share a tangent, even across separate scroll stages.
    function bend(x, y, dx, dy) {
      const curve = "C " + [
        knot.x + knot.dx, knot.y + knot.dy,
        x - dx, y - dy, x, y,
      ].join(" ");
      knot = { x, y, dx, dy };
      return curve;
    }
    const left = w * 0.072;
    const right = w * 0.948;
    const ring = (x, y, c, r = 4) => {
      const g = make(svg, "g", { transform: "translate(" + x + " " + y + ")" });
      make(g, "circle", { r, fill: "#fffaf7", stroke: c, "stroke-width": 1.6 });
      const fill = make(g, "circle", { r: r * 0.54, fill: c });
      markers.push({ len: stages.at(-1).len, fill });
    };

    // A rounded loop with an open crossing. The horizontal sweep changes
    // with the available width while the loop stays inside the section gap.
    function crossTo(target, end) {
      const direction = Math.sign(target - knot.x);
      const gap = end - knot.y;
      const cx = (knot.x + target) / 2;
      const cy = knot.y + gap * 0.55;
      const rx = Math.min(42, w * 0.065) * direction;
      const ry = Math.min(31, gap * 0.21);
      const sweep = rx * 0.75;
      const corner = Math.min(72, gap * 0.35, w * 0.095) * direction;
      const startX = knot.x;
      const approach = bend(
        startX + corner, cy - ry * 0.32, corner * 0.65, ry * 0.26,
      );
      const entry = bend(cx - rx * 1.8, cy + ry * 0.55, sweep, -ry * 0.1);
      const crossing = bend(cx, cy, rx * 0.56, -ry * 0.48);
      const loop = [
        bend(cx + rx, cy - ry, 0, -ry * 0.58),
        bend(cx, cy - 2 * ry, -rx * 0.56, 0),
        bend(cx - rx, cy - ry, 0, ry * 0.58),
        bend(cx, cy, rx * 0.56, ry * 0.48),
      ];
      const exit = bend(cx + rx * 1.8, cy + ry * 0.55, sweep, -ry * 0.1);
      const departure = bend(
        target - corner, cy + ry * 0.18, corner * 0.65, ry * 0.13,
      );
      const finish = bend(target, end, 0, 32);
      add([approach, entry, crossing, ...loop, exit, departure, finish].join(" "), end);
    }

    // Return to the same margin with a wider, sideways loop.
    function returnToLeft(end) {
      const gap = end - knot.y;
      const cy = knot.y + gap * 0.48;
      const cx = left + Math.min(w * 0.12, 118);
      const radius = Math.min(w * 0.12, 94);
      const height = Math.min(31, gap * 0.21);
      add([
        bend(cx, cy, radius * 0.35, height * 0.54),
        bend(cx + radius * 0.55, cy + height, radius * 0.32, 0),
        bend(cx + radius, cy, 0, -height * 0.56),
        bend(cx + radius * 0.55, cy - height, -radius * 0.32, 0),
        bend(cx, cy, -radius * 0.35, height * 0.54),
        bend(left, end, 0, 32),
      ].join(" "), end);
    }

    const about = records[1];
    const education = records[2];
    crossTo(left, about.y);
    ring(left, about.y, opts.peach);
    const aboutSpan = about.end - about.y;
    const aboutDrift = Math.min(w * 0.03, 35);
    add([
      bend(left - aboutDrift, about.y + aboutSpan * 0.55, 0, aboutSpan * 0.17),
      bend(left, about.end, 0, 32),
    ].join(" "), about.end);
    returnToLeft(education.y);
    ring(left, education.y, opts.peach);
    const schools = all(".education .paper").map((el) => position(el).t + 30);
    const ex = parts[2].offsetLeft;
    for (const [i, y] of schools.entries()) {
      add(bend(ex, y, 0, 32), y);
      ring(ex, y, i ? opts.blue : opts.peach, 5.1);
    }
    add(bend(left, education.end, 0, 32), education.end);
    returnToLeft(records[3].y);
    ring(left, records[3].y, opts.blue);
    let side = left;
    for (let i = 3; i < records.length; i++) {
      const curr = records[i];
      const next = records[i + 1];
      const direction = side === left ? -1 : 1;
      const span = curr.end - curr.y;
      const drift = Math.min(w * 0.033, 38) * direction;
      add([
        bend(side + drift, curr.y + span * 0.45, 0, span * 0.15),
        bend(side, curr.end, 0, 32),
      ].join(" "), curr.end);
      if (!next) break;
      if (i === 3 || i === 7) {
        side = side === left ? right : left;
        crossTo(side, next.y);
      } else {
        add(bend(side, next.y, 0, 32), next.y);
      }
      ring(side, next.y, i % 2 ? opts.peach : opts.blue);
    }
    const finalDot = position(q(".home-neuron"));
    const turn = Math.min(w * 0.1, 70);
    add([
      bend(side + turn, finalDot.y - 8, turn * 0.6, 7),
      bend(finalDot.x, finalDot.y, Math.min(w * 0.13, 130), 0),
    ].join(" "), finalDot.y);
    base.setAttribute("d", d);
    // Keep the tip in view as the first and last sections enter the viewport.
    const travel = stages.at(-1).y - origin.y;
    for (const s of stages) s.at = (limit * (s.y - origin.y)) / travel;
    lastSection = -1;
    drawMap();
    render();
  }
  function render() {
    if (stages.length < 2) return;
    const scroll = clamp(view.scrollTop, 0, limit),
      f = scroll / limit;
    let i = 1;
    while (i < stages.length - 1 && scroll > stages[i].at) i++;
    const a = stages[i - 1],
      b = stages[i],
      k = clamp((scroll - a.at) / (b.at - a.at)),
      len = a.len + (b.len - a.len) * k;
    if (i !== activeStage) {
      for (let j = 1; j < stages.length; j++) {
        if (j === i) continue;
        const segment = stages[j].segment;
        segment.style.strokeDasharray = j < i ? "none" : "0 100000";
      }
      activeStage = i;
    }
    const distance = k * b.length;
    const pos = b.segment.getPointAtLength(distance);
    b.segment.style.strokeDasharray = distance + " " + (b.length + 1);
    const tilt = reduce.matches ? 0 : 8 * Math.sin(len / 95);
    glint.style.transform =
      "translate3d(" + pos.x + "px," + pos.y + "px,0) rotate(" + tilt + "deg)";
    glint.style.opacity = clamp((stages.at(-1).len - len) / 26);
    const blue =
      clamp((pos.y - records[2].y) / 160) *
        clamp((records[3].end - pos.y) / 160) +
      clamp((pos.y - records[5].y) / 160) * clamp((records[7].y - pos.y) / 160);
    glint.style.color =
      "color-mix(in srgb,#be7254 " +
      Math.round(100 - 100 * blue) +
      "%,#58808d)";
    for (const marker of markers) {
      const opacity = clamp((len - marker.len + 5) / 10);
      if (marker.opacity !== opacity) {
        marker.fill.setAttribute("opacity", opacity);
        marker.opacity = opacity;
      }
    }

    const idx =
      f > 0.985
        ? records.length - 1
        : records.reduce(
            (n, r, j) => (r.top < scroll + view.clientHeight * 0.39 ? j : n),
            0,
          );
    if (lastSection !== idx) {
      for (const links of [nav, menu.children]) {
        for (const link of links) {
          if (link.hash === nav[idx].hash) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
      lastSection = idx;
      const directLink = idx === 0 || idx === nav.length - 1;
      const label = directLink ? "Sections" : nav[idx].textContent;
      menuBtn.querySelector("span").textContent = label;
      menuBtn.setAttribute("aria-label", directLink ? "All sections" : label + " · All sections");
      menuBtn.classList.toggle("current", !directLink);
    }
    startNet();
  }
  // Native anchors keep section links shareable and support browser history.
  const menu = q(".menu"),
    menuBtn = q(".indexbtn");
  function toggleMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  nav.forEach((a) => {
    const copy = a.cloneNode(true);
    copy.removeAttribute("aria-current");
    menu.append(copy);
  });
  menuBtn.onclick = () => toggleMenu(menu.hidden);
  root.querySelector(".links").addEventListener("focusout", (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
  });
  root.addEventListener("click", (e) => {
    if (!menu.hidden && !menuBtn.contains(e.target)) toggleMenu(false);
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      toggleMenu(false);
      menuBtn.focus();
    }
  });
  let scrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      render();
    });
  }, { passive: true });
  reduce.addEventListener("change", () => {
    network();
    render();
  });
  // One accessible dialog serves the cards and the Skills constellation.
  const modal = q("#overview"),
    content = modal.querySelector("article");
  function openProject(id) {
    const project = projectData[id];
    if (!project) return;
    content.replaceChildren();
    function add(tag, text, parent = content) {
      const el = document.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    }
    add("h2", project.title).id = "project-title";
    const tags = add("div", "");
    tags.className = "tags";
    project.tags.forEach((tag) => add("span", tag, tags));
    add("h3", "What it does");
    add("p", project.what);
    add("h3", "How it works");
    const list = add("dl", "");
    project.how.forEach((step) => {
      add("dt", step.label, list);
      add("dd", step.desc, list);
    });
    add("h3", "What makes it interesting");
    add("p", project.highlight);
    const links = add("div", "");
    links.className = "actions";
    for (const [href, label] of [
      [project.github, "View on GitHub"],
      [project.live, id === "modal-cardioshift" ? "View study" : "Live demo"],
    ]) {
      if (!href) continue;
      const a = add("a", label + " ↗", links);
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
    }
    modal.showModal();
    modal.scrollTop = 0;
  }
  all("[data-project]").forEach(
    (btn) => (btn.onclick = () => openProject(btn.dataset.project)),
  );
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  });
  all(".copy").forEach((btn) => {
    let timer;
    btn.onclick = async () => {
      clearTimeout(timer);
      const value = btn.querySelector("b"),
        msg = btn.querySelector("em");
      let done = false;
      try {
        await navigator.clipboard.writeText(value.textContent);
        done = true;
      } catch {
        const sel = window.getSelection(),
          r = document.createRange();
        r.selectNodeContents(value);
        sel.removeAllRanges();
        sel.addRange(r);
        try {
          done = document.execCommand("copy");
        } catch {}
        if (done) sel.removeAllRanges();
      }
      btn.classList.add("copied");
      msg.textContent = done ? "Copied" : "Selected · use Copy";
      timer = setTimeout(() => {
        btn.classList.remove("copied");
        msg.textContent = "click to copy";
      }, 2400);
    };
  });
  function toggleList(btn, sel, n) {
    const label = btn.textContent;
    btn.onclick = () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Show fewer ↑" : label;
      const before = btn.getBoundingClientRect().top;
      all(sel).forEach((el, i) => (el.hidden = !open && i >= n));
      build();
      if (!open)
        window.scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: "instant" });
    };
  }
  const expand = q("#ja-expand");
  expand.hidden = false;
  all(".project").forEach((card, i) => (card.hidden = i >= 3));
  toggleList(expand, ".project", 3);
  // Categories reference project IDs, so reordering cards cannot change the links.
  const skills = [
    [
      "AI",
      [
        "Machine learning",
        "Deep learning",
        "Data science",
        "NLP",
        "LLMs",
        "AI agents",
        "RAG",
        "Model evaluation",
      ],
      ["modal-1", "modal-5", "modal-bickerbench"],
    ],
    [
      "Data science",
      [
        "Data Analysis",
        "Statistics",
        "Mathematics",
        "Regression",
        "Data visualization",
        "Research",
      ],
      ["modal-2", "modal-3", "modal-cardioshift"],
    ],
    [
      "Languages",
      ["Python", "Java", "C++", "SQL", "HTML/CSS", "JavaScript", "PHP"],
      ["modal-2", "modal-6", "modal-7"],
    ],
    [
      "Tools & frameworks",
      [
        "Git",
        "Pandas",
        "NumPy",
        "Jupyter Notebook",
        "Matplotlib",
        "Cisco Packet Tracer",
        "Scikit-learn",
        "n8n",
        "Seaborn",
      ],
      ["modal-2", "modal-cardioshift"],
    ],
    [
      "Engineering",
      [
        "Data Structures",
        "Algorithm Design",
        "Software Engineering",
        "Problem Solving",
        "Critical Thinking",
        "Frontend",
      ],
      ["modal-4", "modal-6", "modal-7"],
    ],
    [
      "Collaboration",
      ["Communication", "Teamwork", "Project Coordination", "Time Management"],
      ["modal-1", "modal-bickerbench"],
    ],
  ];
  const map = q(".skillmap"),
    wires = map.querySelector("svg"),
    uses = q(".uses"),
    dots = [],
    leaves = [];
  let currentSkill = -1,
    branchDelay = 0;
  function showSkill(i, animate = true) {
    if (currentSkill === i) return;
    currentSkill = i;
    const [name, topics, items] = skills[i];
    dots.forEach((btn, n) => btn.setAttribute("aria-pressed", String(n === i)));
    leaves.forEach((el) => el.remove());
    leaves.length = 0;
    topics.forEach((topic, n) => {
      const leaf = document.createElement("span");
      leaf.className = "sprout";
      const label = document.createElement("span");
      label.textContent = topic;
      leaf.append(label);
      map.append(leaf);
      leaves.push(leaf);
      if (animate && !reduce.matches)
        leaf.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 280,
          delay: 100 + 35 * n,
          fill: "backwards",
        });
    });
    uses.replaceChildren();
    const title = document.createElement("span");
    title.className = "minilabel";
    title.textContent = name + "  /  Related projects";
    uses.append(title);
    items.forEach((id) => {
      const b = document.createElement("button");
      b.textContent = projectData[id].title.split(" · ")[0] + " ↗";
      b.onclick = () => openProject(id);
      uses.append(b);
    });
    drawMap(animate);
  }
  skills.forEach(([s], i) => {
    const b = document.createElement("button");
    b.className = "star-key";
    const label = document.createElement("span");
    label.textContent = s;
    b.append(label);
    b.onpointerenter = (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(branchDelay);
      branchDelay = setTimeout(() => showSkill(i), 115);
    };
    b.onpointerleave = () => clearTimeout(branchDelay);
    b.onfocus = () => {
      clearTimeout(branchDelay);
      showSkill(i);
    };
    b.onclick = () => {
      showSkill(i);
    };
    map.append(b);
    dots.push(b);
  });
  function drawMap(animate = false) {
    wires.replaceChildren();
    const p = map.getBoundingClientRect(),
      compact = root.clientWidth <= 632;
    if (!p.width || currentSkill < 0) return;
    const locate = (el, x, y) => {
      el.style.setProperty("--x", x + "%");
      el.style.setProperty("--y", y + "%");
      return [(x * p.width) / 100, (y * p.height) / 100];
    };
    const roots = dots.map((el, i) =>
      compact
        ? locate(el, [16, 50, 84][i % 3], i < 3 ? 4 : 20)
        : locate(el, [7, 12, 6, 14, 7, 11][i], 4 + i * 15.7),
    );
    const cols = leaves.length === 4 ? 2 : 3,
      rows = Math.ceil(leaves.length / cols);
    const tips = leaves.map((el, i) => {
      const r = Math.floor(i / cols),
        col = i % cols,
        k = Math.min(cols, leaves.length - r * cols);
      const x = compact
        ? 50 + (col - (k - 1) / 2) * (k === 2 ? 44 : 33)
        : 64 + (col - (k - 1) / 2) * (k === 2 ? 34 : 26);
      const y = compact
        ? (rows === 3 ? 40 + r * 22 : 43 + r * 32) + (col % 2 ? 3 : 0)
        : (rows === 3 ? 12 + r * 32 : 23 + r * 48) +
          [1, -7, 4, -5, 4, -3, 6, 0, 5][i];
      return locate(el, x, y);
    });
    const m = make(make(wires, "defs"), "mask", {
      id: "ja-name-gaps",
      maskUnits: "userSpaceOnUse",
      x: 0,
      y: 0,
      width: p.width,
      height: p.height,
    });
    make(m, "rect", {
      x: 0,
      y: 0,
      width: p.width,
      height: p.height,
      fill: "white",
    });
    for (const el of [...dots, ...leaves]) {
      const rect = el.querySelector("span").getBoundingClientRect();
      make(m, "rect", {
        x: rect.left - p.left - 3,
        y: rect.top - p.top - 2,
        width: rect.width + 6,
        height: rect.height + 4,
        rx: 3,
        fill: "black",
      });
    }
    const lines = make(wires, "g", {
      mask: "url(#ja-name-gaps)",
      fill: "none",
      "stroke-linecap": "round",
    });
    function wire(a, b, active = false, n = 0) {
      const [x1, y1] = a,
        [x2, y2] = b;
      const line = make(lines, "line", {
        x1,
        y1,
        x2,
        y2,
        stroke: active ? "#c28468" : "#819da7",
        "stroke-width": active ? 1.24 : 0.9,
        opacity: active ? 0.72 : 0.37,
        pathLength: 1,
      });
      if (active && animate && !reduce.matches) {
        line.setAttribute("stroke-dasharray", "1 1");
        line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: 325,
          delay: n * 35,
          easing: "ease-out",
          fill: "backwards",
        });
      }
    }
    roots.forEach((a, i) => {
      if (i && (!compact || i !== 3)) wire(roots[i - 1], a);
      if (compact && i >= 3) wire(roots[i - 3], a);
    });
    const hub = compact
      ? [p.width * 0.5, p.height * 0.325]
      : [p.width * 0.26, p.height * (0.28 + 0.073 * currentSkill)];
    roots.forEach((a, i) => {
      if (i !== currentSkill) wire(a, hub);
    });
    wire(roots[currentSkill], hub, true);
    make(lines, "circle", { cx: hub[0], cy: hub[1], r: 3.4, fill: "#d39b81" });
    tips.forEach((pt, i) => {
      const first = compact ? i < cols : i % cols === 0;
      wire(first ? hub : tips[i - (compact ? cols : 1)], pt, true, i + 1);
      if (!first && i >= cols && i % cols > 0) wire(tips[i - cols - 1], pt);
    });
  }
  showSkill(0, false);
  build();
  let layoutFrame = 0;
  function scheduleLayout() {
    if (layoutFrame) return;
    layoutFrame = requestAnimationFrame(() => {
      layoutFrame = 0;
      build();
    });
  }
  const ro = new ResizeObserver(scheduleLayout);
  ro.observe(page);
  window.addEventListener("resize", scheduleLayout);
  document.fonts.ready.then(scheduleLayout);
})();
