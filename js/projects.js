/* Verified project case-study data sourced strictly from Vineet's resume and public EcoRoute repository. */
window.PORTFOLIO_PROJECTS = {
  ecoroute: {
    id: "ecoroute",
    kicker: "Featured Case Study · Java & Full-Stack",
    title: "EcoRoute – Intelligent Waste Collection & Resource Optimization System",
    image: "assets/projects/ecoroute.jpg",
    imageAlt: "Illustration of the EcoRoute dashboard showing a road network node graph, shortest-path route line, and operational summary bars.",
    problem:
      "Municipal waste workflows often rely on disconnected tracking for areas, fleet vehicles, drivers, and pickup requests. Without structured prioritization or capacity-aware dispatching, teams risk overloaded vehicles, inefficient routes, and delayed handling of hazardous or high-volume waste.",
    solution:
      "EcoRoute centralizes waste operations in a lightweight, zero-dependency Java application using an embedded SQLite database via JDBC, built-in HTTP REST APIs (com.sun.net.httpserver.HttpServer), and a responsive web dashboard.",
    features: [
      "REST API endpoints covering CRUD operations for collection areas, vehicles, drivers, workers, and waste records, plus summary stats, analytics, and CSV report export.",
      "Weighted multi-criteria PriorityEngine scoring requests into HIGH, MEDIUM, and LOW urgency using waste category, payload volume, and waiting duration.",
      "Dijkstra's shortest-path RouteOptimizer over an illustrative Dehradun road network graph, estimating transit time and diesel usage.",
      "VehicleAssignmentEngine evaluating payload capacity utilization, vehicle body-type compatibility, and active driver availability.",
      "Clean MVC/DAO package layout (api, service, dao, model, db, menu) using JDBC PreparedStatement queries.",
      "Core functionality validated with automated tests (as documented in my resume and project report)."
    ],
    role:
      "Designed and built the Java backend, SQLite/JDBC persistence layer, algorithmic engines (priority scoring, vehicle assignment, Dijkstra routing), REST API server, and responsive single-page dashboard as an MCA academic project.",
    note:
      "Note: The Dehradun road distances in EcoRoute use an illustrative connected sample graph built to demonstrate Dijkstra's algorithm—not live municipal GPS telemetry.",
    tech: ["Java (JDK 21)", "SQLite", "JDBC", "REST APIs", "HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/vineetsinghbutola/EcoRoute",
    repoLabel: "View Source on GitHub",
    statusNote: "Public GitHub repository"
  },
  "smart-travel-planner": {
    id: "smart-travel-planner",
    kicker: "Case Study · Java & Web Frontend",
    title: "Smart Travel Planner",
    image: "assets/projects/travel-planner.jpg",
    imageAlt: "Illustration of a topographic route planner map connecting two location pins with a curved shortest-path route and a minimal weather card.",
    problem:
      "Comparing inter-city routes alongside local weather conditions typically forces users to jump between separate mapping and weather utilities.",
    solution:
      "Smart Travel Planner combines shortest-route calculation in Java using Dijkstra's algorithm with an interactive, responsive web frontend integrated with the Google Maps API and Weather API.",
    features: [
      "Shortest-path route calculation between cities powered by Dijkstra's algorithm implemented in Java.",
      "Integration with Google Maps API for route context and Weather API for destination weather information.",
      "Interactive, responsive web interface supporting desktop and mobile screen sizes.",
      "Built-in dark and light theme switching for comfortable viewing."
    ],
    role:
      "Developed the Java shortest-route calculation logic using Dijkstra's algorithm and built the responsive frontend with dark and light modes.",
    note:
      "This project's source code is not yet published in a public GitHub repository. I am happy to walk through the implementation during an interview.",
    tech: ["Java", "HTML5", "CSS3", "JavaScript", "Google Maps API", "Weather API"],
    repoUrl: null,
    repoLabel: null,
    statusNote: "Academic project · Repository not yet public"
  },
  "voice-stress-detection": {
    id: "voice-stress-detection",
    kicker: "Case Study · Web Frontend & Dataset",
    title: "Voice Stress Detection System",
    image: "assets/projects/voice-stress.jpg",
    imageAlt: "Illustration of an acoustic waveform interface alongside frequency bars and a circular stress-classification gauge.",
    problem:
      "An audio stress-classification workflow needs well-organized labelled speech samples for training and a straightforward web interface where users can submit audio and read classification outputs.",
    solution:
      "A Python and Flask web application connecting an SVM-based stress classification workflow with an accessible HTML, CSS, and JavaScript frontend for uploading audio and viewing results.",
    features: [
      "Web frontend enabling audio submission and clear presentation of stress-classification results.",
      "Structured, labelled RAVDESS audio samples prepared to support feature extraction and model training.",
      "Flask web integration connecting the submission interface with the Python/SVM classification pipeline."
    ],
    role:
      "Developed the frontend for audio submission and display of stress-classification results, and collected and organised labelled RAVDESS audio samples to support feature extraction and model training.",
    note:
      "Source code is not currently published on GitHub. My listed contributions reflect the specific frontend and dataset-preparation work stated on my resume.",
    tech: ["Python", "Flask", "HTML5", "CSS3", "JavaScript", "SVM", "RAVDESS Dataset"],
    repoUrl: null,
    repoLabel: null,
    statusNote: "Academic project · Repository not yet public"
  }
};
