# Simple React CI/CD Demo

This is a very small ReactJS one-page website used for practicing a simple
GitHub + Jenkins CI/CD pipeline.

## How to use

1. Push this project to a GitHub repository.
2. In Jenkins, create a new Pipeline job and point it to your GitHub repo.
3. Make sure your Jenkins agent has Node.js and npm installed.
4. The included `Jenkinsfile` will:
   - Checkout code
   - Run `npm install`
   - Run `npm run build`
   - Archive the `build/` folder as an artifact

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.
