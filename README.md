# Sourav Mondal — Developer Portfolio

![Portfolio Preview](./public/og-image.png)

A full-stack, terminal-inspired developer portfolio designed to showcase backend engineering depth, enterprise modernization experience, and cloud-native capabilities.

## 🚀 Architecture

This repository is a monorepo containing both the frontend client and the backend API services:

- **Frontend (`/`)**: A fast, responsive Single Page Application built with React.js and Vite. It utilizes code-splitting (`React.lazy`) for performance and custom CSS variables for a sleek dark mode theme.
- **Backend (`/portfolio-backend`)**: A robust Spring Boot (Java 17) application handling live API interactions (Contact Form and Guestbook) connected to a PostgreSQL database.

## ✨ Key Features

- **Terminal-Inspired Design**: Custom CSS providing a unique, developer-focused aesthetic without relying on massive UI libraries.
- **Live GitHub Integration**: Dynamically fetches and displays recent public repositories using the GitHub API.
- **Full-Stack Guestbook**: Visitors can leave messages that are persisted in a PostgreSQL database via the Spring Boot API.
- **Code-Split Routing**: Optimized for performance with React Router and Suspense.
- **CI/CD Ready**: Configured with GitHub Actions to automatically verify frontend and backend builds on every push/PR.
- **Accessible & SEO Optimized**: Semantic HTML, Open Graph tags, Twitter Cards, and high-visibility keyboard focus states.

---

## 🛠️ Local Development Setup

### 1. Frontend (React / Vite)

Ensure you have Node.js (v20+) installed.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```
The frontend will run at `http://localhost:5173`.

### 2. Backend (Spring Boot)

Ensure you have Java 17+ and a running instance of PostgreSQL.

1. Create a PostgreSQL database named `portfolio_db`.
2. Update the credentials in `portfolio-backend/src/main/resources/application.yml` if necessary.
3. Run the application:

```bash
cd portfolio-backend

# Run using the Gradle wrapper
./gradlew bootRun
```
The backend API will run at `http://localhost:8080`. 

## 📝 License

Designed and engineered by [Sourav Mondal](https://github.com/sou060). All rights reserved.
