# dhaval-devops-portfolio

Personal portfolio of **Dhavalsinh Dhanaji Patil** — DevOps Engineer (AWS · Azure · Kubernetes · Terraform · GitOps · CI/CD).

Built with [Next.js](https://nextjs.org/) (App Router) and deployed on [Vercel](https://vercel.com/).

**Live:** https://dhavalsinh.vercel.app/

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at https://vercel.com/new.
3. Framework preset is auto-detected as **Next.js** — no config needed.
4. In **Project Settings → Domains**, the default domain is `dhavalsinh.vercel.app` (set the project name to `dhavalsinh`).

## Structure

```
app/
  layout.js      metadata, fonts, global styles
  page.js        single-page portfolio (data + sections)
  globals.css    dark DevOps theme
public/
  Dhavalsinh_Patil_DevOps_Resume.pdf
```
