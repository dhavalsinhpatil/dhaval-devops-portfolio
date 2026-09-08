import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://dhavalsinh.vercel.app"),
  title: "Dhavalsinh Patil — DevOps Engineer",
  description:
    "DevOps Engineer with 5+ years across AWS and Azure. Infrastructure as Code, Kubernetes, CI/CD, GitOps, cloud automation and production platform engineering.",
  keywords: [
    "DevOps Engineer",
    "AWS",
    "Azure",
    "Kubernetes",
    "Terraform",
    "GitOps",
    "CI/CD",
    "ArgoCD",
    "Dhavalsinh Patil",
  ],
  authors: [{ name: "Dhavalsinh Dhanaji Patil" }],
  openGraph: {
    title: "Dhavalsinh Patil — DevOps Engineer",
    description:
      "5+ years across AWS and Azure. IaC, Kubernetes, CI/CD, GitOps, production platform engineering.",
    url: "https://dhavalsinh.vercel.app",
    siteName: "Dhavalsinh Patil Portfolio",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0b0f17",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
