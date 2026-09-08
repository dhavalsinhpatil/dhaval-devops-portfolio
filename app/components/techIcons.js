import {
  SiKubernetes,
  SiDocker,
  SiTerraform,
  SiArgo,
  SiHelm,
  SiJenkins,
  SiGithubactions,
  SiGitlab,
  SiPrometheus,
  SiGrafana,
  SiAnsible,
  SiApachekafka,
  SiGnubash,
  SiPython,
  SiLinux,
  SiYaml,
  SiJson,
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";

export const TECH_ICONS = {
  "AWS": FaAws,
  "Microsoft Azure": FaMicrosoft,
  "Azure": FaMicrosoft,
  "Kubernetes": SiKubernetes,
  "Kubernetes (EKS, AKS)": SiKubernetes,
  "Docker": SiDocker,
  "Terraform": SiTerraform,
  "Terraform Modules": SiTerraform,
  "ArgoCD": SiArgo,
  "GitOps": SiArgo,
  "Helm": SiHelm,
  "Jenkins": SiJenkins,
  "GitHub Actions": SiGithubactions,
  "GitLab CI/CD": SiGitlab,
  "Prometheus": SiPrometheus,
  "Grafana": SiGrafana,
  "Ansible": SiAnsible,
  "Kafka": SiApachekafka,
  "Python": SiPython,
  "Bash": SiGnubash,
  "Shell": SiGnubash,
  "Linux": SiLinux,
  "YAML": SiYaml,
  "JSON": SiJson,
};

export function TechIcon({ name, ...props }) {
  const Cmp = TECH_ICONS[name];
  if (!Cmp) return null;
  return <Cmp aria-hidden {...props} />;
}
