// EDIT THIS FILE to change the site's content. No HTML needed.
window.SITE = {
  status: "Open to internships",

  contact: {
    email: "yuvraja2@illinois.edu",
    links: [
      { label: "GitHub", url: "https://github.com/Yuvraj-Agarwal-101" },
      { label: "LinkedIn", url: "https://linkedin.com/in/-yuvraj-agarwal-" }
    ]
  },

  // stat / statLabel show on the card until you add an image: "assets/x.jpg" (or .mp4).
  // Optional per project: links: [{ label: "Code", url: "..." }], learned: "..."
  projects: [
    {
      title: "Hybrid Swarm Control",
      tagline: "An APF–ADMM–MPC architecture for coordinating drone swarms. AIAA Project Lumyn.",
      tags: ["Python", "C++", "MPC", "Swarm"],
      stat: "70.4%", statLabel: "fewer collisions",
      problem: "Keep a swarm coordinated without drones colliding or hitting obstacles.",
      approach: "Designed a hybrid architecture combining artificial potential fields, ADMM and model predictive control.",
      result: "80% success across all trials, 70.4% fewer collisions than standalone APF and MPC, and 0 obstacle penetrations over 20+ simulation trials. Co-authored and presented at the AIAA Region III Student Conference, 2026."
    },
    {
      title: "Neptune: Underwater Inspection",
      tagline: "Autonomous underwater inspection of pipes, valves and flanges in simulation.",
      tags: ["Python", "ROS 2", "Stonefish"],
      stat: "6.7/s", statLabel: "fused observations",
      problem: "Inspect underwater infrastructure with an autonomous vehicle.",
      approach: "Built inspection environments with simulated cameras, lighting and actuation, and a dual-model perception pipeline with timestamp matching and stale-data rejection.",
      result: "Sustained 6.7 fused observations per second in a simulated benchmark, validated through 50 automated tests."
    },
    {
      title: "Anduril AI Grand Prix",
      tagline: "Autonomous drone racing with team SkySync.",
      tags: ["Python", "PyBullet", "Gym", "MPC"],
      stat: "VQ1", statLabel: "qualifier passed",
      problem: "Fly a drone through race gates as fast as possible with no pilot.",
      approach: "Designed the pipeline connecting perception, state estimation, inertial navigation and controls; implemented trajectory planning and an MPC controller.",
      result: "Passed VQ1 after iterative tuning of MPC and spline-based trajectory optimization."
    },
    {
      title: "PharmaX",
      tagline: "A medicine-shortage intelligence platform for hospitals.",
      tags: ["React", "TypeScript", "Python", "SQLite"],
      stat: "#44", statLabel: "of 600+ teams",
      problem: "See medicine shortages coming and decide how to respond.",
      approach: "Built a dashboard with geographic risk maps, inventory forecasts, hospital-level impact analysis and evidence-backed mitigation review.",
      result: "Redistribution cut projected unmet demand by 98.2% (342 to 6 bags) in a simulated 3-hospital network. Semifinalist at the Open Agent Hackathon 2026."
    }
  ],

  experience: [
    {
      role: "Controls Engineering Intern, SWA(R)AM Team",
      org: "Drogo Aerospace",
      when: "Jun – Aug 2026",
      points: [
        "Designed and coded the production onboard flight controller (C++/Python) for a 70+ drone decentralized fixed-wing swarm.",
        "Resolved ArduPilot TECS/consensus bandwidth conflicts that caused phugoid instabilities.",
        "Built virtual-leader formation control: convergence in under 1 minute, 5% collision rate.",
        "Created the simulation and telemetry pipeline (JSBSim, ArduPilot SITL, MAVLink) used to validate the full swarm."
      ]
    },
    {
      role: "Co-Lead, Project Lumyn",
      org: "AIAA at UIUC",
      when: "Aug 2025 – Present",
      points: [
        "Lead a 5-member subteam across computer vision, state estimation, trajectory planning and controls.",
        "Launched Talon, a hardware division building an AUV for underwater inspection and repair."
      ]
    }
  ],

  skills: {
    "Languages": ["C++", "Python", "C", "Java", "SQL", "MATLAB", "React", "LaTeX", "G-code"],
    "Controls & Autonomy": ["MPC", "RL / PPO", "State estimation", "EKF", "APF", "Consensus control", "PID", "Trajectory optimization", "Optimal assignment", "Flight dynamics", "Flight testing"],
    "Simulation": ["JSBSim", "ArduPilot SITL", "MAVLink", "MAVROS", "ROS 2", "QGroundControl", "Webots", "FlightGear"],
    "Software": ["Distributed systems", "P2P networking", "Software integration", "Automated testing", "DS&A"],
    "Tools": ["Git", "Docker", "CMake", "ctest", "Linux"]
  }
};
