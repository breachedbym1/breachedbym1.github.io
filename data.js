window.SITE = {
  baseUrl: "https://breachedbym1.github.io",
  repoUrl: "https://github.com/breachedbym1/breachedbym1.github.io",

  name: "Diego Reed",
  location: "Ashburn, VA",
  timeZone: "America/New_York",
  school: "Finance · James Madison University",
  tagline: "Finance Student",
  intro:
    "I'm a finance junior at JMU. I like building models in Excel and Python and working with the data behind them. Lately I've been reading about how aerospace and hardware companies forecast production and manage their supply chains.",
  lookingFor:
    "Looking for Summer 2027 internships",

  about: [
    { icon: "chart", text: "{b}I'm Diego, a finance junior at JMU{/b} who likes digging into numbers and building models to make sense of them." },
    { icon: "receipt", text: "{b}At CarMax I worked in the business office,{/b} auditing sales paperwork, working with finance companies and keeping records in Excel. I also trained new associates." },
    { icon: "key", text: "{b}Now I manage residential properties{/b} while I'm in school: tenants, vendors, scheduling and the admin that keeps it all running." },
    { icon: "chip", text: "{b}I play poker,{/b} which is where my first model came from: how much money does a winning player need to survive a bad run?" },
    { icon: "calc", text: "{b}My current project is a drone program cost model:{/b} what one costs to build, and what a startup should bid on a 500-unit contract." },
    { icon: "code", text: "{b}Right now I'm learning SQL and getting better at Python{/b} so my models can do more than a spreadsheet can." }
  ],

  links: [
    { label: "LinkedIn", handle: "diego-reed", url: "https://www.linkedin.com/in/diego-reed-625485384/", icon: "linkedin" },
    { label: "GitHub", handle: "@breachedbym1", url: "https://github.com/breachedbym1", icon: "github" },
    { label: "Email", handle: "reed2dt@dukes.jmu.edu", url: "mailto:reed2dt@dukes.jmu.edu", icon: "mail", copy: "reed2dt@dukes.jmu.edu" },
    { label: "Resume", handle: "PDF", url: "resume.pdf", icon: "file" }
  ],

  projects: [
    {
      title: "Drone Program Finance Model",
      year: 2026,
      status: "In progress",
      summary:
        "What does it cost to build a small surveillance drone, and what should a startup bid on a 500-unit government contract? So far I've priced the parts list and modeled the cost of the first drone. The company and contract are hypothetical.",
      thumbnail: "drone-cost.png",
      thumbnailAlt:
        "Cost of the first drone, $11,158, split into parts, labor and overhead, company overhead and ground equipment",
      tools: ["SQL", "DuckDB", "Python"],
      page: "https://github.com/breachedbym1/drone-fin-program"
    },
    {
      title: "Monte Carlo Bankroll Risk Model",
      year: 2026,
      status: "In progress",
      summary:
        "How much capital does a winning poker player need so bad luck doesn't wipe them out first? I simulated 10,000 players in Python and 500 in Excel to find out.",
      thumbnail: "bankroll-risk-model/assets/poster.jpg",
      thumbnailAlt:
        "Split-screen replay of two simulated poker players with the same skill and opposite bankroll paths",
      tools: ["Excel", "Python", "NumPy", "pandas", "SciPy", "Matplotlib"],
      page: "bankroll-risk-model/",
      code: "tree/main/bankroll-risk-model",
      video: "bankroll-risk-model/Poker_Bankroll_Simulation.mp4"
    }
  ],

  reads: [
    { title: "Zero to One", author: "Peter Thiel", about: "I like reading about how companies get off the ground.", progress: 62, cover: "rocket" },
    { title: "Dune", author: "Frank Herbert", about: "Needed a break from business books.", progress: 35, cover: "dunes" },
    { title: "The Outsiders", author: "William N. Thorndike", about: "Wanted to see good capital allocation outside of a textbook.", progress: 10, cover: "capital" }
  ],

  updates: [
    { date: "2026-12-25", project: "Portfolio", text: "Added the drone project and rewrote my intro." },
    { date: "2026-12-25", project: "Drone model", text: "Added labor, benefits and overhead using BLS wage data to get the cost of the first drone." },
    { date: "2026-12-25", project: "Drone model", text: "Priced a 19-line parts list from supplier pages and loaded it into a SQL database." },
    { date: "2026-11-15", project: "Portfolio", text: "Launched this site on GitHub Pages with the bankroll model as the first project." },
    { date: "2026-11-11", project: "Bankroll model", text: "Made an animated replay of two simulated players with the same edge and opposite outcomes." },
    { date: "2026-11-11", project: "Bankroll model", text: "Rebuilt the model in Python with 10,000 paths and validated it against the closed-form math." },
    { date: "2026-11-11", project: "Bankroll model", text: "Built the first version of the bankroll risk model in Excel." }
  ],

  skills: [
    { group: "Finance", items: ["Financial analysis", "Financial statement analysis", "Capital budgeting", "Time value of money"] },
    { group: "Modeling", items: ["Data modeling", "Monte Carlo simulation", "Risk modeling", "Sensitivity analysis", "Forecasting", "Regression"] },
    { group: "Data & tools", items: ["Data analysis", "Microsoft Excel", "Python", "NumPy", "pandas", "SciPy", "Matplotlib", "Jupyter"] },
    { group: "Web", items: ["HTML", "CSS", "GitHub Pages"] }
  ]
};
