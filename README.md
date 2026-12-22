# pratik-jadhav-portfolio

Portfolio of **Pratik Jadhav** — Software Engineer II, frontend (React.js · Next.js · TypeScript · JavaScript).

Built with [Next.js](https://nextjs.org/) (App Router). All content comes from `app/data.js`, which mirrors the resume in `public/`.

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

## Configuration

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so canonical URLs, the sitemap and structured data use the real address. It falls back to `http://localhost:3000`.

## Structure

```
app/
  data.js        profile, experience, projects, skills, FAQ
  layout.js      metadata, fonts
  page.js        single-page layout
  components/    sections, nav, skill search
public/
  Pratik_Jadhav_SWE_II_Resume.pdf
```
