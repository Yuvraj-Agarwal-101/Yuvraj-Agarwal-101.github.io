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
      title: "Fixed-Wing Drone Swarm",
      tagline: "Formation flight in ArduPilot, monitored live in QGroundControl.",
      tags: ["ArduPilot", "SITL", "MAVLink", "C++", "Python"],
      image: "assets/swarm.mp4",
      problem: "Coordinate a large fixed-wing swarm for payload delivery without central control.",
      approach: "Onboard flight controller with virtual-leader formation control and collision avoidance (Drogo Aerospace internship).",
      result: "Formation convergence in under 1 minute with a 5% collision rate; 70+ drones validated in simulation."
    },
    {
      title: "Hybrid Swarm Control",
      image: "assets/hybrid.mp4",
      tagline: "An APF–ADMM–MPC architecture for coordinating drone swarms. AIAA Project Lumyn.",
      tags: ["Python", "C++", "MPC", "Swarm"],
      stat: "70.4%", statLabel: "fewer collisions",
      problem: "Keep a swarm coordinated without drones colliding or hitting obstacles.",
      approach: "Designed a hybrid architecture combining artificial potential fields, ADMM and model predictive control.",
      result: "80% success across all trials, 70.4% fewer collisions than standalone APF and MPC, and 0 obstacle penetrations over 20+ simulation trials. Co-authored and presented at the AIAA Region III Student Conference, 2026."
    },
    {
      title: "Neptune: Underwater Inspection",
      image: "assets/neptune.mp4",   // shown at 5x speed
      note: "Demo at 5× speed",
      tagline: "Autonomous underwater inspection of pipes, valves and flanges in simulation.",
      tags: ["Python", "ROS 2", "Stonefish"],
      stat: "6.7/s", statLabel: "fused observations",
      problem: "Inspect underwater infrastructure with an autonomous vehicle.",
      approach: "Built inspection environments with simulated cameras, lighting and actuation, and a dual-model perception pipeline with timestamp matching and stale-data rejection.",
      result: "Sustained 6.7 fused observations per second in a simulated benchmark, validated through 50 automated tests."
    },
    {
      title: "PharmaX",
      links: [{ label: "Code", url: "https://github.com/Yuvraj-Agarwal-101/PharmaX" }],
      image: "assets/pharmax.mp4",
      note: "Demo at 3× speed",
      tagline: "A medicine-shortage intelligence platform for hospitals.",
      tags: ["React", "TypeScript", "Python", "SQLite"],
      stat: "#44", statLabel: "of 600+ teams",
      problem: "See medicine shortages coming and decide how to respond.",
      approach: "Built a dashboard with geographic risk maps, inventory forecasts, hospital-level impact analysis and evidence-backed mitigation review.",
      result: "Redistribution cut projected unmet demand by 98.2% (342 to 6 bags) in a simulated 3-hospital network. Semifinalist at the Open Agent Hackathon 2026."
    },
    {
      title: "Vision-Guided Robot Arm",
      tagline: "A camera detects a box and the arm picks it up.",
      tags: ["Computer vision", "Robotic arm"],
      image: "assets/arm.mp4"
    },
    {
      title: "Parametric G-code Generator",
      links: [{ label: "Code", url: "https://github.com/Yuvraj-Agarwal-101/Parametric-CNC-Generator" }],
      tagline: "Python tool that automates CAM programming for precision aerospace parts. ASACO internship.",
      tags: ["Python", "G-code", "CAM", "Siemens / FANUC"],
      images: ["assets/gcode-1.jpg", "assets/gcode-2.jpg"],
      problem: "Programming each part by hand was repetitive and took 4+ hours.",
      approach: "A parametric generator that selects machine and tool automatically from part material and geometry, for Siemens and FANUC controllers.",
      result: "Programming time cut from 4+ hours to under 30 minutes per part."
    },
    {
      title: "Airbus A380 CAD Model",
      tagline: "Full A380 assembly modeled and rendered in Siemens NX.",
      tags: ["Siemens NX", "GD&T", "Assembly"],
      images: ["assets/a380-1.jpg", "assets/a380-2.jpg"],
      approach: "Modeled the assembly including movable landing gear, engine geometry and livery.",
      result: "Built to GD&T-compliant standards."
    },
    {
      title: "Anduril AI Grand Prix",
      tagline: "Autonomous drone racing with team SkySync.",
      tags: ["Python", "PyBullet", "Gym", "MPC"],
      stat: "VQ1", statLabel: "qualifier passed",
      problem: "Fly a drone through race gates as fast as possible with no pilot.",
      approach: "Designed the pipeline connecting perception, state estimation, inertial navigation and controls; implemented trajectory planning and an MPC controller.",
      result: "Passed VQ1 after iterative tuning of MPC and spline-based trajectory optimization."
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
      role: "Course Assistant, AE 140 Aerospace CAD",
      org: "University of Illinois",
      when: "Sep 2025 – Present",
      points: [
        "Taught 100+ students Siemens NX modeling and GD&T, with office hours twice a week."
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
    },
    {
      role: "Manufacturing Engineer Intern",
      org: "ASACO Pvt. Ltd",
      when: "May – Aug 2025",
      points: [
        "Aerospace parts manufacturing: programmed CAM toolpaths for 6+ precision components, with GD&T inspection and quality control across 10+ production runs.",
        "Built a parametric G-code generator in Python, cutting programming time per part by over 80%."
      ]
    },
    {
      role: "CFD Team, Future of Aviation Technology",
      org: "AIAA at UIUC",
      when: "Jan 2025 – Present",
      points: [
        "Designed and 3D printed 8 propeller variants and built a thrust test rig (BLDC motors, ESCs, Arduino).",
        "Found a blade-angle threshold where thrust reverses, confirmed by physical tests and Ansys Fluent."
      ]
    }
  ],

  skills: {
    "Languages": ["C++", "Python", "C", "Java", "SQL", "MATLAB", "React", "LaTeX", "G-code"],
    "Controls & Autonomy": ["MPC", "RL / PPO", "State estimation", "EKF", "APF", "Consensus control", "PID", "Trajectory optimization", "Optimal assignment", "Flight dynamics", "Flight testing"],
    "Simulation": ["JSBSim", "ArduPilot SITL", "MAVLink", "MAVROS", "ROS 2", "QGroundControl", "Webots", "FlightGear"],
    "Software": ["Distributed systems", "P2P networking", "Software integration", "Automated testing", "DS&A"],
    "Design & Fabrication": ["Siemens NX", "Fusion 360", "SolidWorks", "Fusion CAM", "CNC programming", "GD&T", "Ansys Fluent"],
    "Tools": ["Git", "Docker", "CMake", "ctest", "Linux"]
  }
};
