# Akshay Ghavale — Software Engineer Portfolio

Recruiter-facing portfolio covering production applied AI, Java/Spring Boot backend engineering, and Google Cloud delivery. The frontend displays curated case studies, accurate career history, selected projects, and public CV downloads.

**Live portfolio:** https://akshay-ghavale-portfolio.vercel.app/

The frontend is self-contained: content lives in `frontend/src/portfolio.ts` and public CVs in `frontend/public/cv/`. Email and LinkedIn links work without a backend, and the previous backend remains available in the repository as an optional project. The public CV copies omit private phone details.

## 🚀 Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Java, Spring Boot, Spring Data JPA, Hibernate
- **Database**: MySQL
- **Cloud/DevOps**: (Configured for) Google Cloud Run, Docker, GitHub Actions

## 📦 Project Structure

- `frontend/`: React application (Vite)
- `backend/`: Spring Boot REST API
- `schema.sql`: MySQL database initialization script

## 🛠️ Local Setup

### Optional backend: Database (MySQL)
- Create a database named `portfolio_db`.
- Run the script in `schema.sql` to create the `contact_messages` table.
- Update `backend/src/main/resources/application.properties` with your MySQL credentials.

### Optional backend: Spring Boot
- Navigate to `backend/`.
- Run using Maven:
  ```bash
  mvn spring-boot:run
  ```
- The API will be available at `http://localhost:8080`.

### Frontend (React) — no backend required
- Navigate to `frontend/`.
- Install dependencies:
  ```bash
  npm install
  ```
- Start development server:
  ```bash
  npm run dev
  ```
- Open `http://localhost:5173`.

## 🚢 Deployment Guide (Free & Worldwide)

### Option 1: Google Cloud Run (Free Tier)
Deploy highly-scalable containers directly to `europe-west3` (Frankfurt) for ultra-low latency.

1. **Authenticate**: Open your terminal and run `gcloud auth login`.
2. **Deploy Backend**:
   ```bash
   cd backend
   gcloud run deploy portfolio-backend --source . --region europe-west3 --allow-unauthenticated --max-instances 1 --set-env-vars="spring.mail.password=YOUR_APP_PASSWORD,spring.datasource.url=jdbc:h2:mem:portfolio_db;MODE=MySQL"
   ```
3. **Deploy Frontend**:
   The recruiter-facing frontend requires no backend URL. Deploy it with:
   ```bash
   cd frontend
   gcloud run deploy portfolio-frontend --source . --region europe-west3 --allow-unauthenticated --max-instances 1
   ```

### Option 2: Render & Vercel (Automated CI/CD)
Push this repository securely to GitHub to unlock automated deployments:
1. **Backend ([Render.com](https://render.com))**: Create a New Web Service, connect your Repo, and Render will auto-detect the provided `Dockerfile`. Add the environment variables from Option 1.
2. **Frontend ([Vercel.com](https://vercel.com))**: Import your Repo, set the Root Directory to `frontend/`, use `npm run build` and output directory `dist`, and click Deploy. The public portfolio requires no backend environment variables.

---
Original implementation by Antigravity (Google Deepmind); portfolio content and recruiter experience refreshed.
