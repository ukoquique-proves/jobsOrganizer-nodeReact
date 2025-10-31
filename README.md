# JobTracker - Job Application Assistant

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.0+-339933.svg)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791.svg)](https://www.postgresql.org/)

A full-stack application for managing job applications with a modern React frontend and Node.js/Express backend with PostgreSQL database.

## ✨ Features

- **Modern Dashboard**: Clean, responsive interface with key metrics and statistics
- **Job Management**: Track all job applications with detailed information
- **Status Tracking**: Visual indicators for application status (applied, interviewing, offer, etc.)
- **Notes & Communication**: Track all interactions with potential employers
- **Responsive Design**: Works on desktop and mobile devices
- **Data Import/Export**: Easily import job listings and export your data
- **Partial Updates**: Update job status, notes, or priority via a single PATCH endpoint `/api/jobs/:id` with a partial JSON payload.
- **Robust Validation & Error Handling**: Schema-based validation with Zod and centralized error handling.

## Tech Stack

### Frontend

- ⚛️ React 18 with TypeScript
- 🎨 Tailwind CSS for styling
- 🔍 React Router for navigation
- 📊 Recharts for data visualization
- 🎯 React Context API for state management
- ⚡ Vite for fast development and building
- 🛣️ TypeScript path aliases (`@hooks/*`, `@services/*`, `@api/*`, etc.) for simplified imports

### Backend

- 🚀 Node.js with Express.js
- 🐘 PostgreSQL database with Docker
- 🔑 Prisma ORM for database operations
- 🔒 Zod for request validation
- 📦 TypeScript for type safety
- 🔄 RESTful API design

## 🚀 Getting Started

This project uses a monorepo structure with a single command to set up and run both frontend and backend services.

### Prerequisites

- **Node.js**: v18 or higher
- **Docker**: Docker and Docker Compose must be installed and running.
- **npm**: Included with Node.js.

### 1. Clone the Repository

First, clone the repository to your local machine:

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Configure the Environment

Next, create the environment file for the server. This only needs to be done once.

```bash
# From the project root, navigate to the server directory
cd server

# Copy the example environment file
cp .env.example .env
```

Open the newly created `server/.env` file and ensure the `DATABASE_URL` is set correctly. You can also adjust the `PORT` (default 3001) and `FRONTEND_URL` (default http://localhost:5173) variables in this file as needed:

```env
DATABASE_URL="postgresql://jobtracker_user:jobtracker_password@localhost:5432/jobtracker?schema=public"
```

### 3. Start the Application

**Prerequisite**: Ensure the PostgreSQL database is running:

```bash
docker-compose up -d db
```

With the setup complete, you can now start the entire application with a single command from the **project root**.

```bash
npm run start:app
```

This command will automatically:

1.  **Install all dependencies** for both the frontend and backend.
2.  **Set up the database schema** with Prisma.
3.  **Start the backend server**, automatically finding a free port if the default is busy.
4.  **Start the frontend server**, which waits for the backend to be ready before launching.

The application will be available at the URL shown in the terminal (usually `http://localhost:5173` or the next available port).

### Utility: Interactive Run Script

You can use the provided `run.sh` script to interactively choose which services to start:

```bash
./run.sh
```

Options:

- `1` or `all`: Start database, backend, and frontend
- `2` or `db`: Start only the database
- `3` or `server`: Start only the backend server
- `4` or `client`: Start only the frontend server
- `5` or `app`: Start backend and frontend
- `6` or `docker`: Build and run Docker containers

Alternatively, to run everything non-interactively:

```bash
./run.sh all
```

Or via npm:

```bash
npm run run:all
```

### Individual Component Scripts

For more granular control, you can start individual components:

- `npm run dev`: Start only the frontend development server
- `npm run server:dev`: Start only the backend server in development mode
- `npm run dev:full`: Start both frontend and backend servers concurrently

### 4. Run Tests

To run the test suite, from the project root execute:

```bash
npm run test
```

This command will run the tests for both the frontend and backend.

### 5. Populate the Database (Optional)

After starting the application, you can populate the database with the sample job data from `JOBS_SOURCE.md`. Use the following method:

```bash
cd server
npm run db:seed
```

---

## 🐳 Docker Usage

This application is designed to run using Docker Compose, which orchestrates both the application and database containers (including installing the required `openssl` library), ensuring they can communicate correctly.

Docker scripts include:

- `npm run start:docker`: Builds and starts both `app` and `db` services.
- `npm run stop:docker`: Stops and removes containers.

### Start the Application

To build the images and start both the application and database services in the background, run the following command from the project root:

```bash
npm run start:docker
```

This command will:

1. Build the `jobtracker` Docker image (with Tailwind/PostCSS config) if it has changed.
2. Install `openssl` in the production image for Prisma compatibility.
3. Start the `app` and `db` services.

The application will be available at `http://localhost:3001`.

> Note: In Docker mode, the frontend is served by the backend at the same URL. In development mode, the frontend runs on `http://localhost:5173` and proxies API requests to the backend.

### Stop the Application

To stop the running containers, use:

```bash
npm run stop:docker
```

## Running Without Docker

If you prefer to run the application without Docker, you can do so by directly starting the backend server in production mode. This approach requires a local PostgreSQL installation.

### Prerequisites

- **Node.js**: v18 or higher
- **PostgreSQL**: Installed and running locally
- **npm**: Included with Node.js

### Steps to Run Without Docker

1. Ensure PostgreSQL is running:

   ```bash
   service postgresql start
   ```

2. Set up the database with the correct user and database as specified in `server/.env`:
   - Database user: `jobtracker_user`
   - Database password: `jobtracker_password`
   - Database name: `jobtracker`

3. Start the backend server in production mode:

   ```bash
   NODE_ENV=production npm run server:dev
   ```

4. Access the application:
   - Frontend UI: `http://localhost:3001/`
   - API Endpoints: `http://localhost:3001/api/*`

> Note: In this mode, the backend serves the frontend static files directly. The application will be available entirely at `http://localhost:3001/`.

## 📚 Documentation

All project docs are under the [`docs/`](./docs) directory:

- [Architecture](./docs/ARCHITECTURE.md)
- [Changelog](./docs/CHANGELOG.md)
- [CV Architecture](./docs/CV_ARCH.md)
- [Python Notes](./docs/ORGANIZER_PY.md)
- [Web Guide](./docs/WEB.md)

Additional documentation:

- [Clean Code Improvements](./CLEAN_CODE.md) - Pending clean code improvements and refactoring tasks

For troubleshooting common issues during setup and deployment, see [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## 📦 Deployment

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- Git

### Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/JobsOrganizer-BOLT.git
   cd JobsOrganizer-BOLT
   ```

2. Set up environment variables:

   ```bash
   # Navigate to the server directory
   cd server
   # Copy the example environment file
   cp .env.example .env
   # Edit .env with your configuration
   ```

   Make sure your `.env` file contains the correct database URL:

   ```env
   DATABASE_URL="postgresql://jobtracker_user:jobtracker_password@localhost:5432/jobtracker?schema=public"
   ```

3. Start the development environment from the project root:

   ```bash
   # Install dependencies and start the application
   npm run start:app
   ```

4. The application will be available at [http://localhost:5173](http://localhost:5173) (or the next available port if 5173 is in use).

5. To import sample data, in a new terminal run:
   ```bash
   curl -X POST http://localhost:3001/api/import/markdown
   ```

### Production Deployment

1. Build the application:

   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

### Docker Deployment

```bash
# Build and start containers
docker-compose up --build

# Stop containers
docker-compose down
```

The application will be available at:

- Frontend (Development): http://localhost:5173
- Backend API: http://localhost:3001
- Frontend (Docker/Production): http://localhost:3001

### API Reference

The API provides the following endpoints:

#### Jobs

- `GET /api/jobs` - List all jobs with optional filtering.
- `GET /api/jobs/:id` - Get job details by ID.
- `POST /api/jobs` - Create a new job application.
- `PUT /api/jobs/:id` - Update all job details.
- `DELETE /api/jobs/:id` - Delete a job application.
- `PATCH /api/jobs/:id` - Partially update job fields (e.g., status, notes, priority).

#### Responses

- `POST /api/responses` - Create a new response for a job.
- `GET /api/responses/job/:jobId` - Get all responses for a specific job.
- `DELETE /api/responses/:id` - Delete a response.

#### Import/Export

- `POST /api/import/markdown` - Import jobs from the `JOBS_SOURCE.md` file.

## 🗄 Database Schema

The application uses a PostgreSQL database with the following main entities:

- **Job**: Core job application data (title, company, status, etc.)
- **Response**: Communication history for each job
- **Note**: Additional notes for jobs
- **User**: Application users (for future authentication)

See `server/prisma/schema.prisma` for the complete schema definition.

### Migrations

To create and apply database migrations:

```bash
# Create a new migration
npx prisma migrate dev --name your_migration_name

# Apply pending migrations
npx prisma migrate deploy
```

## 🏗 Project Structure

```
├── src/                 # Frontend source code (React)
│   ├── components/      # Reusable React components
│   ├── context/         # React context providers
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   └── types/           # TypeScript type definitions
├── server/              # Backend source code (Node.js)
│   ├── prisma/          # Database schema and migrations
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── middleware/  # Express middleware
│   │   ├── routes/      # API route definitions
│   │   ├── services/    # Business logic
│   │   └── utils/       # Utility functions
│   └── .env             # Environment configuration
├── public/              # Static assets
├── .github/             # GitHub workflows and templates
├── .vscode/             # VS Code settings
├── docs/                # Project documentation
├── e2e/                 # End-to-end tests
├── .eslintrc.cjs        # ESLint configuration
├── .prettierrc          # Prettier configuration
├── docker-compose.yml   # Docker Compose configuration
├── Dockerfile           # Dockerfile for the application
├── package.json         # Project dependencies and scripts
├── run.sh               # Interactive run script
└── tsconfig.json        # TypeScript configuration
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
