const cards = [
  // ── FRAMEWORKS ──────────────────────────────────────────────────────────────
  {
    statement: "We are not going to start something unless we can see the end from the beginning.",
    answer: "framework",
    source: "Ryan Singer — Shape Up (37signals)",
    explanation: "The foundation of Shape Up: no work begins until the problem is shaped enough to see the finish line. Clarity before commitment, every time."
  },
  {
    statement: "The heart of good product work is getting comfortable in the problem space — really taking the time to frame a problem well before jumping to solutions.",
    answer: "framework",
    source: "Teresa Torres — Continuous Discovery Habits",
    explanation: "The Opportunity Solution Tree method. Most teams skip this and write solutions disguised as opportunities. The discipline is staying in the problem longer than feels comfortable."
  },
  {
    statement: "Weak positioning gets you all the way across the pipeline — it hurts everywhere, but in different ways.",
    answer: "framework",
    source: "April Dunford — Obviously Awesome",
    explanation: "Dunford's diagnostic: bad positioning shows up as slow pipeline entry, confused sales conversations, and churn after purchase. Each stage has a different symptom but one root cause."
  },
  {
    statement: "If you're selling a deeply technical thing to deeply technical buyers, it's okay if your grandmother doesn't understand what it is.",
    answer: "framework",
    source: "April Dunford — Obviously Awesome",
    explanation: "Positioning should resonate with your actual buyer, not a universal audience. Clarity for the wrong person is still bad positioning."
  },
  {
    statement: "The most interesting careers are winding — with starts and stops and failures and successes. Control is usually not the name of the game.",
    answer: "framework",
    source: "Molly Graham — Glue Club",
    explanation: "Graham's J-Curve model: the careers with the highest upside require jumping off a cliff, falling for 6–9 months, and climbing out somewhere stairs never reach."
  },
  {
    statement: "When your sleep suffers, relationships are strained, and physical health fails — your body is telling you something needs to change. That's not a hard week. That's a signal.",
    answer: "framework",
    source: "Andy Johns — Clues.Life",
    explanation: "Johns's four-signal framework for distinguishing burnout from a busy season: sleep, relationships, physical health, and loss of playfulness. All four together mean something is broken."
  },
  {
    statement: "When you find something that works really well, don't just stop — find ways to build on that learning and run more experiments in the same zone.",
    answer: "framework",
    source: "Albert Cheng — growth lead at Duolingo, Chess.com, Grammarly",
    explanation: "The exploit phase of the explore/exploit framework. Most teams find a winner and move on. The best teams generalize the insight across the product before switching mountains."
  },
  {
    statement: "Win the problem space first. If platform exists, use it. If not, hack it — test with customers — then platformize later.",
    answer: "framework",
    source: "Tanguy Crusson — Atlassian (Jira Product Discovery)",
    explanation: "Crusson's sequencing for internal product innovation: prove the problem is real before you build infrastructure around the solution. Platformizing a bad idea just makes it bigger."
  },
  {
    statement: "You can't be the chief tastemaker without participating in creating the soup. You have to taste it as you build it.",
    answer: "framework",
    source: "Howie Liu — CEO, Airtable",
    explanation: "Product leadership in the AI era requires hands-on building, not observation. Liu's view: if you're not experimenting with the tools yourself daily, you can't develop taste for what's possible."
  },
  {
    statement: "Assumption testing and delivery are the same work. I don't know where one starts and the other ends.",
    answer: "framework",
    source: "Teresa Torres — Continuous Discovery Habits",
    explanation: "Torres collapses the traditional discovery/delivery pipeline. Every delivery is also an assumption test. Treating them as separate phases is where teams slow down."
  },

  // ── HOT TAKES ───────────────────────────────────────────────────────────────
  {
    statement: "Every software product has to be refounded. AI is such a paradigm shift that new models imply entirely novel form factors and UX patterns.",
    answer: "hottake",
    source: "Howie Liu — CEO, Airtable",
    explanation: "Liu's provocative claim: incremental AI feature additions won't cut it. The underlying model changes what software can be — which means rethinking the product from the ground up."
  },
  {
    statement: "Products are now living organisms that get better with more interactions. This is the new IP of every company.",
    answer: "hottake",
    source: "Asha Sharma — Microsoft AI Platform",
    explanation: "A reframe of what a product is: not a static artifact you ship, but a system that ingests usage signals and improves. The feedback loop is the moat, not the feature set."
  },
  {
    statement: "Great positioning feels obvious. You pitch it and people say: 'Well of course that's it — what else could it be?'",
    answer: "hottake",
    source: "April Dunford — Obviously Awesome",
    explanation: "The paradox of great positioning: once you find it, it seems inevitable. Which means when you're still searching, nothing will feel quite right. That discomfort is the work."
  },
  {
    statement: "If you prove to people you're good, they'll believe you can do things you're completely unqualified for — and that can take you places you never imagined.",
    answer: "hottake",
    source: "Molly Graham — Glue Club",
    explanation: "At scaling companies, demonstrated competence earns latitude to take on roles that technically require more experience. The credential gap gets forgiven by a track record."
  },
  {
    statement: "If you're worried about what everybody else is thinking, you're harming yourself and your organization — because you're not doing what you were hired to do.",
    answer: "hottake",
    source: "Jeffrey Pfeffer — 7 Rules of Power",
    explanation: "Pfeffer's uncomfortable argument: reputation anxiety is a performance problem, not a social sensitivity. The people who move organizations forward are too focused on the work to manage perceptions."
  },
  {
    statement: "You're hired to get a job done. Prioritize competence and respect — not being liked.",
    answer: "hottake",
    source: "Jeffrey Pfeffer — 7 Rules of Power",
    explanation: "Pfeffer separates likability from effectiveness. In his research, the leaders who drive real change are trusted, not popular. Optimizing for likability often means avoiding the hard calls."
  },
  {
    statement: "When you break the rules, you stand out and become memorable. The rules were made by people favored by the current rules.",
    answer: "hottake",
    source: "Jeffrey Pfeffer — 7 Rules of Power",
    explanation: "A structural argument about rule-following: existing conventions preserve the advantage of whoever established them. Disruption requires stepping outside them — which is exactly why it's uncomfortable."
  },
  {
    statement: "With AI, you can't look at screenshots or pre-recorded demos. You have to play with it yourself to understand what's possible.",
    answer: "hottake",
    source: "Howie Liu — CEO, Airtable",
    explanation: "Liu's challenge to executives and PMs who observe AI from a distance: taste requires firsthand experience. A demo doesn't give you the intuition to make product decisions."
  },
  {
    statement: "At 50 to 60 percent of tech employees with five or more years in the industry are experiencing some form of psychological and emotional distress.",
    answer: "hottake",
    source: "Andy Johns — Clues.Life",
    explanation: "Johns treats tech burnout as a structural, systemic problem — not a personal failing. The role selects for people who run hot, then acts surprised when they break down."
  },
  {
    statement: "I learned early that if I wanted to feel good, I needed to achieve. Achievement became my identity — and eventually, that catches up with you.",
    answer: "hottake",
    source: "Andy Johns — Clues.Life",
    explanation: "Johns's personal reckoning: achievement-based self-worth creates a fragile foundation. When performance slips — or the role changes — the whole identity collapses. It's common in high-performing PM careers."
  }
];
