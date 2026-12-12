# Nguyen Anh Tuan — Portfolio

A personal portfolio website based on the open-source [DeveloperFolio](https://github.com/saadpasta/developerFolio) React template. The template is distributed under the MIT License; see [LICENSE](LICENSE).

## Run locally

```bash
npm install
npm start
```

The development server runs at `http://localhost:3000`.

## Personalize

- Update the introduction, links, and section visibility in `src/portfolio.js`.
- Add your own PDF resume at `public/resume.pdf` and set `resumeLink: "/resume.pdf"` in `src/portfolio.js`.
- Update page title and search/social metadata in `public/index.html`.
- Replace the icons in `public/` if you want a custom brand.

Sections that contain the template author's sample content are hidden until you add your own details.

## Deploy on Vercel

Import `nattuan298/portfolio` in Vercel and keep the detected Create React App settings:

- Build command: `npm run build`
- Output directory: `build`
- Install command: `npm install`

The repository includes `vercel.json` for the build output and client-side route fallback. No environment variables are needed for the default configuration.

GitHub profile and Medium content fetching are optional. If you enable them, configure the required variables in Vercel Project Settings and keep access tokens out of the source code.
