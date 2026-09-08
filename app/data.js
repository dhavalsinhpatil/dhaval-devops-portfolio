export const EMAIL = "patildhaval55@gmail.com";

// Compose links that work whichever mail service the reader uses
export function gmail({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams({ view: "cm", fs: "1", to: EMAIL });
  if (subject) p.set("su", subject);
  if (body) p.set("body", body);
  return `https://mail.google.com/mail/?${p.toString()}`;
}
export function outlook({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams({ to: EMAIL });
  if (subject) p.set("subject", subject);
  if (body) p.set("body", body);
  return `https://outlook.office.com/mail/deeplink/compose?${p.toString()}`;
}
export function mailto({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams();
  if (subject) p.set("subject", subject);
  if (body) p.set("body", body);
  const q = p.toString();
  return `mailto:${EMAIL}${q ? `?${q}` : ""}`;
}

export const PROFILE = {
  name: "Dhavalsinh Dhanaji Patil",
  role: "DevOps Engineer",
  tagline: "AWS · Azure · Kubernetes · Terraform · GitOps · CI/CD",
  location: "Pune, India",
  email: "patildhaval55@gmail.com",
  phone: "+91 820-860-4955",
  linkedin: "https://linkedin.com/in/dhavalsinhpatil",
  github: "https://github.com/dhavalsinhpatil",
  resume: "/Dhavalsinh_Patil_DevOps_Resume.pdf",
  summary:
    "DevOps Engineer with 5+ years across AWS and Azure, specializing in Infrastructure as Code, Kubernetes, CI/CD, GitOps, cloud automation and production platform engineering. I design secure, scalable cloud platforms, automate deployments, build monitoring and keep enterprise applications highly available.",
};

export const STATS = [
  { value: 5, suffix: "+", label: "Years in DevOps" },
  { value: 50, suffix: "%", label: "Faster release cycles" },
  { value: 10, suffix: "", label: "Enterprise apps shipped" },
  { value: 3, suffix: "", label: "Azure certifications" },
];

// pipeline framing — the whole page is one CI/CD run
export const RUN = {
  number: 142,
  branch: "main",
  sha: "2f9a1c7",
  trigger: "push",
  status: "passing",
};

export const STAGES = [
  { id: "top", key: "checkout", name: "Checkout", job: "clone profile", dur: "0.4s" },
  { id: "pipeline", key: "build", name: "Build", job: "compile experience", dur: "1m 12s" },
  { id: "skills", key: "toolchain", name: "Toolchain", job: "resolve dependencies", dur: "8s" },
  { id: "experience", key: "deploy-history", name: "Deploy history", job: "replay rollouts", dur: "44s" },
  { id: "projects", key: "pipelines", name: "Pipelines", job: "run integration suite", dur: "2m 03s" },
  { id: "extras", key: "quality-gates", name: "Quality gates", job: "verify certifications", dur: "3s" },
  { id: "contact", key: "release", name: "Release", job: "await approval", dur: "—" },
];

export const SKILLS = [
  { label: "Cloud", items: ["AWS", "Microsoft Azure"] },
  { label: "Containers", items: ["Docker", "Kubernetes (EKS, AKS)", "Helm", "ArgoCD"] },
  { label: "CI/CD", items: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "Azure DevOps"] },
  { label: "IaC", items: ["Terraform", "Terraform Modules", "Remote State", "State Locking", "Ansible"] },
  { label: "Monitoring", items: ["CloudWatch", "Prometheus", "Grafana", "Azure Monitor", "App Insights"] },
  { label: "Security", items: ["IAM", "RBAC", "Secrets Manager", "External Secrets", "Checkov", "SAST", "DAST"] },
  { label: "Networking", items: ["VPC", "Virtual Network", "Load Balancer", "Route53", "ALB", "DNS"] },
  { label: "Scripting", items: ["Python", "Bash", "Shell", "YAML", "JSON"] },
];

// major tech, shown with logos right after the intro
export const TECH_MAJOR = [
  "AWS",
  "Microsoft Azure",
  "Kubernetes",
  "Docker",
  "Terraform",
  "ArgoCD",
  "Helm",
  "Jenkins",
  "GitHub Actions",
  "GitLab CI/CD",
  "Prometheus",
  "Grafana",
  "Ansible",
  "Python",
  "Bash",
  "Kafka",
  "Linux",
];

export const MARQUEE = [
  "AWS", "Azure", "Kubernetes", "Terraform", "ArgoCD", "Helm", "Docker",
  "Jenkins", "GitHub Actions", "GitLab CI/CD", "Prometheus", "Grafana",
  "CloudWatch", "EKS", "AKS", "GitOps", "IAM", "Secrets Manager", "VPC",
  "Route53", "Lambda", "Kafka", "Ansible", "Checkov",
];

export const EXPERIENCE = [
  {
    title: "DevOps Engineer (Azure)",
    org: "PwC India, Pune",
    date: "Oct 2025 – Present",
    points: [
      "Managed Azure infrastructure for enterprise applications across Development, QA and Production environments.",
      "Provisioned Azure resources using reusable Terraform modules and Infrastructure as Code.",
      "Managed AKS clusters, Azure DevOps, GitLab CI/CD and Jenkins pipelines.",
      "Implemented blue-green deployment strategies for zero-downtime releases.",
      "Configured Azure Monitor, Application Insights and Azure Key Vault for monitoring and secure secret management.",
    ],
    stack: ["Azure", "AKS", "Azure DevOps", "Azure Monitor", "App Insights", "Key Vault", "App Service", "ACR", "Azure Storage", "VNet", "Load Balancer", "Terraform", "Docker", "Kubernetes", "Jenkins", "GitLab CI/CD", "Python", "Bash"],
  },
  {
    title: "DevOps Engineer (AWS)",
    org: "Tata Consultancy Services (PNC Bank), Pune",
    date: "Oct 2021 – Sep 2025",
    points: [
      "Built and managed AWS production infrastructure using Terraform and Infrastructure as Code.",
      "Managed Amazon EKS clusters and GitOps deployments using Helm and ArgoCD.",
      "Developed Jenkins and GitHub Actions pipelines reducing release cycle time by 50%.",
      "Implemented AWS security services including IAM, Secrets Manager and External Secrets.",
      "Supported production incident response, monitoring, cloud automation and root cause analysis.",
    ],
    stack: ["AWS", "EC2", "EKS", "IAM", "VPC", "S3", "ALB", "Route53", "CloudWatch", "Lambda", "API Gateway", "DynamoDB", "SQS", "SNS", "CloudFront", "Secrets Manager", "Cognito", "Step Functions", "GuardDuty", "Control Tower", "Amplify", "Terraform", "Helm", "ArgoCD", "ApplicationSets", "GitOps", "Jenkins", "GitHub Actions", "External Secrets", "Checkov", "SAST", "DAST", "Kafka", "Python", "Bash"],
  },
];

export const PROJECTS = [
  {
    title: "NMS — News Monitoring System",
    sub: "Microsoft / PwC India",
    desc: "Enterprise News Monitoring System of 10 integrated enterprise applications deployed on Microsoft Azure.",
    points: [
      "Automated CI/CD pipelines using Azure DevOps, GitLab CI/CD and Jenkins.",
      "Provisioned Azure infrastructure using reusable Terraform modules.",
      "Managed containerized workloads on Azure Kubernetes Service (AKS).",
      "Integrated Azure Monitor, Application Insights and Azure Key Vault.",
      "Implemented blue-green deployment for zero-downtime production releases.",
    ],
    tags: ["Azure", "AKS", "Terraform", "Azure DevOps", "Blue-Green"],
  },
  {
    title: "Liquidity Risk Management (LRM)",
    sub: "Tata Consultancy Services",
    desc: "Enterprise banking platform for liquidity risk calculations and reporting for a major American financial institution.",
    points: [
      "Built and maintained production AWS infrastructure using Terraform.",
      "Managed EKS deployments using Helm and ArgoCD GitOps workflows.",
      "Developed Jenkins and GitHub Actions pipelines reducing deployment time by 50%.",
      "Implemented External Secrets with AWS Secrets Manager for secure credentials.",
      "Configured CloudWatch monitoring, automated deployments and incident response.",
    ],
    tags: ["AWS", "EKS", "ArgoCD", "Helm", "Terraform", "GitOps", "Python"],
  },
];

export const CERTS = [
  "Microsoft Certified: Azure Administrator Associate (AZ-104)",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Microsoft Certified: Azure Data Fundamentals (DP-900)",
];

// ---- HR skill check: flat searchable index ----------------------------------
// synonyms so a recruiter's phrasing still resolves
const ALIASES = {
  aws: "AWS",
  "amazon web services": "AWS",
  azure: "Microsoft Azure",
  "microsoft azure": "Microsoft Azure",
  k8s: "Kubernetes (EKS, AKS)",
  kubernetes: "Kubernetes (EKS, AKS)",
  eks: "EKS",
  aks: "AKS",
  "ci/cd": "CI/CD pipelines",
  cicd: "CI/CD pipelines",
  iac: "Terraform",
  "infrastructure as code": "Terraform",
  tf: "Terraform",
  gha: "GitHub Actions",
  "github actions": "GitHub Actions",
  gitlab: "GitLab CI/CD",
  "gitlab ci": "GitLab CI/CD",
  "azure devops": "Azure DevOps",
  ado: "Azure DevOps",
  argo: "ArgoCD",
  argocd: "ArgoCD",
  prometheus: "Prometheus",
  grafana: "Grafana",
  observability: "Prometheus",
  monitoring: "CloudWatch",
  helm: "Helm",
  docker: "Docker",
  containers: "Docker",
  jenkins: "Jenkins",
  ansible: "Ansible",
  bash: "Bash",
  shell: "Shell",
  scripting: "Bash",
  python: "Python",
  py: "Python",
  linux: "Linux",
  kafka: "Kafka",
  terraform: "Terraform",
  gitops: "GitOps",
  vault: "Secrets Manager",
  "secrets manager": "Secrets Manager",
  "external secrets": "External Secrets",
  iam: "IAM",
  rbac: "RBAC",
  networking: "VPC",
  vpc: "VPC",
  "load balancer": "Load Balancer",
  alb: "ALB",
  route53: "Route53",
  dns: "DNS",
  lambda: "Lambda",
  serverless: "Lambda",
  checkov: "Checkov",
  sast: "SAST",
  dast: "DAST",
  "blue green": "Blue-Green deploys",
  "blue-green": "Blue-Green deploys",
  "zero downtime": "Blue-Green deploys",
};

function buildIndex() {
  const map = new Map();
  const add = (name, where) => {
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, { name, where: new Set() });
    if (where) map.get(key).where.add(where);
  };

  SKILLS.forEach((g) => g.items.forEach((i) => add(i, `${g.label} toolchain`)));
  EXPERIENCE.forEach((e) =>
    e.stack.forEach((s) => add(s, e.org.split(",")[0].replace(/\(.*\)/, "").trim()))
  );
  PROJECTS.forEach((p) => p.tags.forEach((t) => add(t, p.title.split("—")[0].trim())));
  ["CI/CD pipelines", "GitOps", "Blue-Green deploys", "Incident response & RCA", "Multi-account AWS", "Cost optimization"].forEach(
    (x) => add(x, "Production experience")
  );

  return Array.from(map.values()).map((v) => ({ name: v.name, where: Array.from(v.where) }));
}

export const SKILL_INDEX = buildIndex();
export const SKILL_ALIASES = ALIASES;
export const SKILL_COUNT = SKILL_INDEX.length;
export const CATEGORY_COUNT = SKILLS.length;
export const QUICK_QUERIES = ["AWS", "Kubernetes", "Terraform", "ArgoCD", "GitHub Actions", "Prometheus", "Azure DevOps", "Helm"];
