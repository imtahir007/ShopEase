SHOPEASE — UPDATED FULL-STACK E-COMMERCE ASSIGNMENT

WHAT IS INCLUDED
- Refreshed responsive ShopEase frontend.
- Existing Express + SQL Server API retained.
- JWT signup/login and protected Cart, Checkout and Orders routes.
- Mock checkout that creates a real order record in the connected database (no real payment).
- Vitest + React Testing Library setup with 3 ProductCard tests.
- Vercel SPA rewrite and environment-variable support.

REQUIREMENTS
- Node.js 20 LTS recommended.
- VS Code.
- SQL Server + SSMS and Microsoft ODBC Driver 18 for local database use.

1) DATABASE (LOCAL DEVELOPMENT)
- Open backend/database.sql in SSMS and execute it.
- This creates ShopEaseDB and inserts sample products.

2) BACKEND (TERMINAL 1)
- Open a terminal in the backend folder.
- Run: npm install
- Copy .env.example to .env.
- Set DB_SERVER to your SQL Server instance name and set a long random JWT_SECRET. Keep DB_USER and DB_PASSWORD empty for local Windows Trusted Connection.
- Run: npm run dev
- Health check: http://localhost:5000/api/health

3) FRONTEND (TERMINAL 2)
- Open another terminal in the frontend folder.
- Run: npm install
- Copy .env.example to .env and keep VITE_API_URL=http://localhost:5000/api for local use.
- Run: npm run dev
- Open the Vite URL (normally http://localhost:5173).

4) TESTING (QUESTION 2)
- In the frontend folder run: npm test
- Expected: 3 ProductCard tests pass.

5) PRODUCTION BUILD (QUESTION 3)
- In the frontend folder run: npm run build
- Vite creates the dist folder.

6) GITHUB
- Create an empty GitHub repository.
- From the Lab12 root folder run:
    git init
    git add .
    git commit -m "Complete ShopEase assignment"
    git branch -M main
    git remote add origin YOUR_GITHUB_REPOSITORY_URL
    git push -u origin main
- If this folder already has a Git repository, do not run git init or add a second remote; use git status, then git add/commit/push.

7) VERCEL FRONTEND DEPLOYMENT
- Import the GitHub repository in Vercel.
- Set Root Directory to: frontend
- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist
- Add Environment Variable:
    VITE_API_URL = https://YOUR-PUBLIC-BACKEND-DOMAIN/api
- Deploy. The included vercel.json rewrites SPA routes to index.html.

IMPORTANT BACKEND / DATABASE DEPLOYMENT NOTE
The backend supports local Windows Trusted Connection and can also use SQL authentication when both DB_USER and DB_PASSWORD are set. For a Render deployment, the SQL Server itself must be publicly reachable from Render and allow that authentication method; a SQL Server instance running only on your personal PC will not work. A Vercel-hosted frontend cannot call localhost on your personal computer. Deploy the Express API separately, configure its DB connection, then set the frontend VITE_API_URL to the public API URL. Set CORS_ORIGIN to the exact Vercel domain, for example https://your-project.vercel.app. Do not publish .env files or database passwords to GitHub.

NOTES
- Checkout is an academic mock payment. No card is charged.
- Signup/login, product listing, cart and order history use the existing Express API and SQL Server database; they are not hard-coded frontend demo data.
- Product images use the imageUrl values stored in the Products table.
