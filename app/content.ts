import {
  SiDocker,
  SiKubernetes,
  SiLinux,
  SiGit,
  SiFirebase,
  SiPython,
  SiReact,
  SiGithubactions,
  SiFastapi,
  SiUbuntu,
  SiGnubash,
  SiTypescript,
  SiJenkins,
} from "react-icons/si";
import { FaAws, FaGithub } from "react-icons/fa6";
import {
  Cloud,
  Network,
  PackageOpen,
  UserRound,
  AppWindow,
  Database,
  Container,
  Server,
  Boxes,
  Cpu,
  Radio,
  BrainCircuit,
} from "lucide-react";
export const github = "https://github.com/Sumitgujar",
  linkedin = "https://www.linkedin.com/in/sumit-gujar-318229289/",
  email = "sumitgujar1604@gmail.com";
export const skills = [
  {
    title: "Linux & scripting",
    level: "Hands-on",
    icons: [SiLinux, SiUbuntu, SiGnubash],
    items: "Linux, Ubuntu, Bash",
    note: "I use the shell to inspect processes, read logs and troubleshoot services.",
  },
  {
    title: "Containers",
    level: "Hands-on basics",
    icons: [SiDocker, Network],
    items: "Docker, Docker Compose, Docker networking",
    note: "I connect services across Compose projects and keep data on the host.",
  },
  {
    title: "Orchestration",
    level: "Hands-on basics",
    icons: [SiKubernetes],
    items: "Kubernetes, Pods, Deployments, Services, Namespaces",
    note: "I run replicated applications locally and debug selectors and port forwarding.",
  },
  {
    title: "Version control & CI/CD",
    level: "Foundational",
    icons: [SiGit, FaGithub, SiJenkins, SiGithubactions],
    items: "Git, GitHub, Jenkins, GitHub Actions",
    note: "I’ve configured Jenkins jobs on EC2. I’m learning to automate checks with GitHub Actions.",
  },
  {
    title: "AWS fundamentals",
    level: "Currently learning",
    icons: [FaAws, Cloud],
    items: "EC2, Lambda, S3, DynamoDB, API Gateway, CloudFront",
    note: "I’ve deployed to EC2. I’m studying how the serverless services work together.",
  },
  {
    title: "Development & APIs",
    level: "Project use",
    icons: [SiPython, SiFastapi, SiReact, SiTypescript],
    items: "Python, FastAPI, REST APIs, React, TypeScript",
    note: "I work with the API and dashboard code that connects sensor data to predictions.",
  },
  {
    title: "Data & devices",
    level: "Project use",
    icons: [SiFirebase, Cpu],
    items: "Firebase, machine learning integration, IoT integration",
    note: "My current focus is keeping the sensor, backend and model input formats consistent.",
  },
];
export const projects = [
  {
    title: "Kubernetes application deployment",
    category: "Local deployment",
    color: "#56caff",
    icon: SiKubernetes,
    problem:
      "The shop needed one address that would keep working when its Pods changed.",
    solution:
      "I ran two replicas behind a ClusterIP Service in a dedicated namespace.",
    stack: ["Kubernetes", "Docker", "kubectl", "YAML"],
    detail:
      "I deployed the existing shop image, sumitgujar/online-app:latest, in online-shop-app. I set the Deployment to two replicas and matched the Service selector to the Pod label app=online-app.",
    challenge:
      "A malformed apps/v1 manifest and a port-forward command targeting a nonexistent Service blocked access. I corrected selector.matchLabels and checked the Service name before forwarding port 5173.",
    limit:
      "For ImagePullBackOff, I would inspect Pod events and check the image tag and registry access. The earlier missing kind node image was a separate cluster setup issue. I’d pin an immutable image for repeatable releases.",
    command: "kubectl -n online-shop-app port-forward svc/online-app 5173:5173",
    url: github + "/online_shop",
    link: "Shop source on GitHub",
    nodes: [
      [
        "Client",
        AppWindow,
        "The client uses localhost:5173 during testing. Port forwarding to a Service selects a backing Pod directly.",
      ],
      [
        "Service",
        Network,
        "In-cluster traffic to online-app:5173 goes to ready Pods with matching labels.",
      ],
      [
        "Pods × 2",
        Boxes,
        "Two replicas run the same Docker image and listen on port 5173.",
      ],
      [
        "Deployment",
        SiKubernetes,
        "The Deployment manages a ReplicaSet that keeps two Pods running. It is outside the request path.",
      ],
    ] as const,
  },
  {
    title: "AutoClip & FreeLLMAPI",
    category: "Integration",
    color: "#53e5cd",
    icon: SiDocker,
    problem:
      "AutoClip could not reach an API running in a separate Docker Compose project through localhost.",
    solution:
      "I connected both containers to a shared Docker network and used the API’s service name.",
    stack: ["Docker Compose", "Networking", "REST API"],
    detail:
      "I configured two existing open-source applications. I set the OpenAI-compatible base URL to http://freellmapi:3001/v1, supplied the API key through the environment and kept AutoClip data, logs and uploads in bind mounts.",
    challenge:
      "Inside AutoClip, localhost points back to AutoClip. I tested the /v1/models endpoint across the bridge network to separate connectivity problems from authentication and model selection errors.",
    limit:
      "My work covered deployment, configuration and troubleshooting. The upstream developers built both applications. The link below points to AutoClip’s original source.",
    command: "OPENAI_BASE_URL=http://freellmapi:3001/v1",
    url: "https://github.com/zhouxiaoka/autoclip",
    link: "Upstream AutoClip on GitHub",
    nodes: [
      [
        "AutoClip",
        Container,
        "AutoClip reads its base URL and token from the runtime configuration.",
      ],
      [
        "Network",
        Network,
        "Both services share a Docker bridge network. Docker DNS resolves freellmapi.",
      ],
      [
        "FreeLLMAPI",
        Server,
        "The API listens on port 3001 and exposes an OpenAI-compatible /v1 endpoint.",
      ],
    ] as const,
  },
  {
    title: "Rift-Rewind",
    category: "AWS architecture study",
    color: "#ffc269",
    icon: FaAws,
    problem:
      "How could a match recap load quickly without repeating the same requests to the Riot Games API?",
    solution:
      "This design caches match summaries in DynamoDB and serves a static React client through CloudFront.",
    stack: ["AWS Lambda", "Bedrock", "DynamoDB", "TypeScript"],
    detail:
      "GitHub Actions could build the React and TypeScript frontend for S3. CloudFront would serve those files, and API Gateway would route requests to Lambda.",
    challenge:
      "Repeated lookups can hit Riot API limits. The proposed Lambda checks DynamoDB first, requests missing data from Riot and asks Amazon Bedrock to summarize it. A match ID and expiry time control reuse.",
    limit:
      "This is a proposed design. It illustrates a possible request path and has no deployment or benchmark claims.",
    nodes: [
      [
        "Web app",
        SiReact,
        "CloudFront serves the React build from S3. The client calls API Gateway.",
      ],
      [
        "Lambda",
        FaAws,
        "Lambda handles requests and keeps the Riot API key on the server.",
      ],
      [
        "Cache",
        Database,
        "On a cache miss the function fetches Riot data and passes match facts to Bedrock. DynamoDB stores the summary.",
      ],
    ] as const,
  },
  {
    title: "AI-based smart hygiene monitoring",
    category: "AI & IoT prototype",
    color: "#b5a0ff",
    icon: Radio,
    problem:
      "Moving to a new sensor board changed the readings expected by the prediction model.",
    solution:
      "The project separates the new NodeMCU data format from legacy records and exposes predictions through FastAPI.",
    stack: ["ESP8266", "Firebase", "FastAPI", "Python", "React"],
    detail:
      "I worked on the transition to an ESP8266 NodeMCU and the data contract between firmware, backend and dashboard. The design pairs an MQ-135 on A0 with a BME680/BME68x on I²C and a digital PIR motion sensor.",
    challenge:
      "Mixing the original ESP32 records with the revised inputs would give the model incompatible features. The repository keeps separate versioned pipelines and validates the sensor payload before prediction.",
    limit:
      "The repository includes firmware, a Python ML pipeline, API routes and a React dashboard. Inference requires POST /predict. Automatic inference on database writes and field validation remain future work.",
    url: github + "/Ai-powered-realtime-odor-detection-system",
    link: "Project on GitHub",
    nodes: [
      [
        "Sensors",
        Cpu,
        "The NodeMCU packages gas, environmental and motion readings as schema v2.",
      ],
      [
        "Firebase",
        SiFirebase,
        "The firmware writes readings to Firebase Realtime Database over Wi-Fi.",
      ],
      [
        "Inference",
        BrainCircuit,
        "A request to FastAPI runs the Python model and stores predictions and alerts.",
      ],
      [
        "Dashboard",
        AppWindow,
        "The React dashboard reads the results through the backend API.",
      ],
    ] as const,
  },
];
export const workflow = [
  [
    "Developer",
    UserRound,
    "A developer tests the change locally and opens a pull request.",
  ],
  [
    "GitHub",
    FaGithub,
    "GitHub stores the commits and sends a pull request event to the workflow.",
  ],
  [
    "CI/CD pipeline",
    SiGithubactions,
    "The runner installs locked dependencies, runs checks and builds the application.",
  ],
  [
    "Docker image",
    SiDocker,
    "A multi-stage build packages the production files and server in a runtime image.",
  ],
  [
    "Registry",
    PackageOpen,
    "A release job pushes a versioned image. The registry stores it under a content digest.",
  ],
  [
    "Kubernetes",
    SiKubernetes,
    "A Deployment rolls out the image. Readiness probes keep traffic away from starting Pods.",
  ],
  [
    "Application",
    AppWindow,
    "A Service routes traffic to ready Pods. An ingress or gateway can expose the application externally.",
  ],
] as const;
export const repos = [
  [
    "online_shop",
    "JavaScript",
    "React storefront used for my container and Kubernetes deployment practice.",
  ],
  [
    "two-tier-flask-app",
    "Python",
    "A Flask and MySQL deployment lab with Docker Compose and a Jenkins pipeline.",
  ],
  [
    "Ai-powered-realtime-odor-detection-system",
    "Python · TypeScript",
    "Versioned sensor data, FastAPI prediction routes and a React dashboard.",
  ],
  [
    "90DaysOfDevops",
    "Markdown",
    "My Linux command notes and shell scripting exercises.",
  ],
];
export const steps = [
  [
    "Linux & the command line",
    "Hands-on",
    "I learned to inspect processes, permissions and logs on Ubuntu.",
  ],
  [
    "Git & GitHub",
    "Hands-on",
    "I keep my shell exercises and project changes in version control.",
  ],
  [
    "Docker",
    "Hands-on",
    "I built images and ran a Flask application with MySQL on EC2.",
  ],
  [
    "Compose & networking",
    "Hands-on",
    "I connected two Compose projects using Docker DNS and a shared network.",
  ],
  [
    "Kubernetes",
    "Hands-on basics",
    "I deployed two replicas, fixed YAML errors and tested a Service locally.",
  ],
  [
    "AWS fundamentals",
    "Learning",
    "I’m building on EC2 practice by tracing requests through serverless services.",
  ],
  [
    "CI/CD automation",
    "Learning",
    "After configuring Jenkins builds, I’m working on automated checks in GitHub Actions.",
  ],
  [
    "Infrastructure as Code & monitoring",
    "Next",
    "I plan to define infrastructure with Terraform and monitor applications with Prometheus and Grafana.",
  ],
];
