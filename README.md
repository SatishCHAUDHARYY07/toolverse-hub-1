# ToolVerse Hub (React + Vite)

A responsive, browser-based utility website built with React, Vite, CSS and JavaScript.

## Included tools (15)
- Calculators: BMI, Age, EMI, GST, Discount
- PDF: Merge PDF, Extract one page from PDF
- Images: Image Compressor, Image Resizer, JPG/PNG/WebP Converter
- Text: Word Counter, Case Converter, Remove Duplicate Lines
- Utilities: QR Code Generator, Password Generator

## Run locally
1. Install Node.js (LTS).
2. Extract this project.
3. Open the project folder in VS Code.
4. Open the terminal in that folder and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
```
The production website is created in the `dist` folder.

## Deploy to Vercel
- Push the project to your GitHub repository.
- In Vercel, import the repository.
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

If the Vercel project is already connected to this GitHub repository, pushing the updated files to the `main` branch will trigger a new deployment.

## Notes
- PDF processing uses `pdf-lib`.
- QR generation uses `qrcode`.
- Image processing and text tools run in the browser.
- The Contact link currently uses `hello@toolversehub.com`; change it in `src/App.jsx` to your preferred contact email.
- For production, add your real contact details and a privacy policy before applying for advertising programs.
