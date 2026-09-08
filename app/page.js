const RESUME = "/Dhavalsinh_Patil_DevOps_Resume.pdf";
const EMAIL = "patildhaval55@gmail.com";
const PHONE = "+91 820-860-4955";
const LINKEDIN = "https://linkedin.com/in/dhavalsinhpatil";
const GITHUB = "https://github.com/dhavalsinhpatil";

const skills = [
  { label: "Cloud", items: ["AWS", "Microsoft Azure"] },
  { label: "Containers", items: ["Docker", "Kubernetes (EKS, AKS)", "Helm", "ArgoCD"] },
  { label: "CI/CD", items: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "Azure DevOps"] },
  {
    label: "IaC",
    items: ["Terraform", "Terraform Modules", "Remote State", "State Locking", "Ansible"],
  },
  {
    label: "Monitoring",
    items: ["CloudWatch", "Prometheus", "Grafana", "Azure Monitor", "Application Insights"],
  },
  {
    label: "Security",
    items: ["IAM", "RBAC", "Secrets Manager", "External Secrets", "Checkov", "SAST", "DAST"],
  },
  {
    label: "Networking",
    items: ["VPC", "Virtual Network", "Load Balancer", "Route53", "ALB", "DNS"],
  },
  { label: "Scripting", items: ["Bash", "Shell", "YAML", "JSON"] },
];

const experience = [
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
    stack:
      "Azure, AKS, Azure DevOps, Azure Monitor, Application Insights, Azure Key Vault, Azure App Service, Azure Container Registry, Azure Storage, Virtual Network, Load Balancer, Terraform, Docker, Kubernetes, Jenkins, GitLab CI/CD",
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
    stack:
      "AWS, EC2, EKS, IAM, VPC, S3, ALB, Route53, CloudWatch, Lambda, API Gateway, DynamoDB, SQS, SNS, CloudFront, Secrets Manager, Cognito, Step Functions, GuardDuty, Control Tower, Amplify, Terraform, Remote State, State Locking, Docker, Kubernetes, Helm, ArgoCD, ArgoCD Multi-Cluster, ApplicationSets, GitOps, Jenkins, GitHub Actions, External Secrets, Secret Rotation, Checkov, SAST, DAST, Kafka, Multi-account AWS, Multi-tenant Platform, Container Image Signing, Production Incident Response & RCA",
  },
];

const projects = [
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
  },
];

const certifications = [
  "Microsoft Certified: Azure Administrator Associate (AZ-104)",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Microsoft Certified: Azure Data Fundamentals (DP-900)",
];

export default function Page() {
  return (
    <>
      <nav className="nav">
        <div className="wrap">
          <div className="brand mono">
            dhaval<span>@</span>devops:~$
          </div>
          <div className="links">
            <a href="#skills">skills</a>
            <a href="#experience">experience</a>
            <a href="#projects">projects</a>
            <a href="#certifications">certs</a>
            <a href="#contact">contact</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <div className="kicker mono">$ whoami</div>
          <h1>Dhavalsinh Dhanaji Patil</h1>
          <div className="role">
            <b>DevOps Engineer</b> — AWS · Azure · Kubernetes · Terraform · GitOps · CI/CD
          </div>
          <p style={{ color: "var(--muted)", maxWidth: "70ch" }}>
            DevOps Engineer with 5+ years of experience across AWS and Azure, specializing
            in Infrastructure as Code, Kubernetes, CI/CD, GitOps, cloud automation and
            production platform engineering. Experienced designing secure, scalable cloud
            platforms, automating deployments, implementing monitoring and maintaining
            highly available enterprise applications.
          </p>
          <div className="cta">
            <a className="btn primary" href={RESUME} target="_blank" rel="noreferrer">
              Download Résumé (PDF)
            </a>
            <a className="btn" href={`mailto:${EMAIL}`}>
              Email
            </a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div className="meta mono">
            <span>📍 Pune, India</span>
            <span>✉ {EMAIL}</span>
            <span>✆ {PHONE}</span>
            <span>● Availability: Immediate</span>
          </div>
        </div>
      </header>

      <section id="skills">
        <div className="wrap">
          <h2>Core Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div className="skill" key={s.label}>
                <div className="label">{s.label}</div>
                <div className="tags">
                  {s.items.map((i) => (
                    <span className="tag" key={i}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          {experience.map((e) => (
            <div className="item" key={e.title + e.org}>
              <div className="top">
                <div>
                  <div className="title">{e.title}</div>
                  <div className="org">{e.org}</div>
                </div>
                <div className="date mono">{e.date}</div>
              </div>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="stack">
                <b>Stack:</b> {e.stack}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <h2>Key Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <div className="card" key={p.title}>
                <div className="title">{p.title}</div>
                <div className="sub">{p.sub}</div>
                <p>{p.desc}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications">
        <div className="wrap">
          <h2>Certifications &amp; Education</h2>
          <div className="cols">
            <div className="card">
              <div className="title">Certifications</div>
              <ul>
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="title">Education</div>
              <ul>
                <li>
                  B.E. Computer Science — Pune University (2017–2021)
                </li>
                <li>Languages: English, Hindi, Marathi</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <h2>Contact</h2>
          <p style={{ color: "var(--muted)", maxWidth: "60ch" }}>
            Open to DevOps / Platform / Cloud Engineering roles. Reach out for
            infrastructure, Kubernetes and CI/CD work.
          </p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn" href={RESUME} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="row mono">
            <span>© {new Date().getFullYear()} Dhavalsinh Patil</span>
            <span>Built with Next.js</span>
            <span>Deployed on Vercel</span>
          </div>
          <div>dhavalsinh.vercel.app</div>
        </div>
      </footer>
    </>
  );
}
