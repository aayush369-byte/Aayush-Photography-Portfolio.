# Aayush Photography Portfolio

A responsive React + Vite photography portfolio inspired by the reference design: dark editorial styling, large hero image, curated galleries, About section, albums and contact.

## 1. Requirements
- Install Node.js (LTS): https://nodejs.org/
- Install Visual Studio Code: https://code.visualstudio.com/

## 2. Open and run in VS Code
1. Extract this project ZIP.
2. In VS Code, choose **File → Open Folder** and select `aayush-photography-portfolio`.
3. Open **Terminal → New Terminal**.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL Vite prints (usually `http://localhost:5173`).

## 3. Add your photographs
Put your image files into the folders under `public/images/`. Suggested categories:
- `portraits`
- `weddings`
- `landscapes`
- `wildlife`
- `lifestyle`

Also add:
- `public/images/hero.jpg` — a wide, dramatic image for the homepage.
- `public/images/about.jpg` — a behind-the-scenes or camera portrait of you.

Then open `src/data/photos.js` and change the example file paths, titles and alt text to match your actual images. The browser cannot automatically read folder contents, so every gallery photo must be listed in that file.

Use lowercase filenames without spaces, e.g. `portrait-01.jpg`. For fast loading, export images as WebP or optimised JPEG (roughly 200–700 KB each where quality permits). Keep original RAW files backed up elsewhere.

## 4. Personalise
Open `src/App.jsx` and update:
- `INSTAGRAM_URL`
- `FACEBOOK_URL`
- `EMAIL`
- hero and about image paths if you use different filenames
- Your name / location / introduction text

## 5. Build check
```bash
npm run build
```
The production website is created in `dist/`.

## 6. GitHub
Create a new **empty** repository on GitHub. In VS Code terminal, from the project folder:

```bash
git init
git add .
git commit -m "Build Aayush photography portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/aayush-photography-portfolio.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to authenticate, complete the browser sign-in.

## 7. Deploy on Vercel
1. Sign in at https://vercel.com/ using GitHub.
2. Click **Add New → Project** and import your repository.
3. Vercel should detect Vite. Use:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Vercel will provide a public URL.
5. Future pushes to the GitHub `main` branch trigger new deployments automatically.

## Folder structure
```text
aayush-photography-portfolio/
├── public/
│   └── images/
│       ├── hero.jpg
│       ├── about.jpg
│       ├── portraits/
│       ├── weddings/
│       ├── landscapes/
│       ├── wildlife/
│       └── lifestyle/
├── src/
│   ├── data/
│   │   └── photos.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── .gitignore
└── README.md
```

**Important:** This starter includes sample image paths, not licensed sample photographs. Add your own images before publishing. A missing image path will show a broken image until you replace it.
