# Troubleshooting Guide

This document details the issues encountered during setup and general troubleshooting tips for the JobTracker application.

## Common Setup Issues

### 1. Node.js Version Issue

**Problem**: The system had an older version of Node.js that was incompatible with the project requirements.

**Solution**:

- Installed Node Version Manager (nvm)
- Installed Node.js v18.20.8 using nvm
- Verified the installation with `node --version` and `npm --version`

### 2. Database Setup Issues

**Problem**: The application requires a PostgreSQL database, but Docker wasn't working properly.

**Solution**:

- Used the existing PostgreSQL installation on the system
- Started the PostgreSQL service with `service postgresql start`
- Created a database user (`jobtracker_user`) with password (`jobtracker_password`)
- Created a database (`jobtracker`) owned by the user
- Granted all privileges on the database to the user
- Configured the database connection in `server/.env` file

### 3. Environment Configuration

**Problem**: The application needed proper environment variables to connect to the database.

**Solution**:

- Created `server/.env` file based on `server/.env.example`
- Set the `DATABASE_URL` to `postgresql://jobtracker_user:jobtracker_password@localhost:5432/jobtracker?schema=public`
- Verified the database connection and seeded the database with sample data

### 4. Vite Development Server Issue

**Problem**: The Vite development server failed with a `crypto.hash is not a function` error due to version incompatibility.

**Solution**:

- Identified that Vite v7.0.2 requires Node.js v20.19.0+, but we were using Node.js v18.20.8
- Instead of downgrading Vite or upgrading Node.js, took an alternative approach
- Used the existing built frontend files in the `dist` directory
- Copied the built files to `server/src/public` directory
- Configured the backend server to serve static files in production mode

### 5. Frontend-Backend Connection Issue

**Problem**: The frontend was trying to connect to `https://your-backend-api-url.onrender.com` instead of the local backend.

**Solution**:

- Located the hardcoded API URL in the JavaScript bundle file (`server/src/public/assets/index-CyPXO3eQ.js`)
- Replaced `https://your-backend-api-url.onrender.com` with `http://localhost:3001/api`
- Restarted the server with `NODE_ENV=production` to serve the static frontend files
- Verified that the frontend can now successfully communicate with the backend

### 6. Final Verification

**Verification Steps**:

- Confirmed the backend API is working by accessing `http://localhost:3001/api/health`
- Verified job data is accessible through `http://localhost:3001/api/jobs`
- Confirmed the frontend UI is accessible at `http://localhost:3001/`
- Verified that the frontend can successfully retrieve and display job data

## Running the Application

After all the above fixes, the application can be run with:

```bash
# Start the backend server in production mode
NODE_ENV=production npm run server:dev
```

Then access:

- Frontend UI: `http://localhost:3001/`
- API Endpoints: `http://localhost:3001/api/*`

## Alternative Development Setup

If you want to use the Vite development server, you would need to:

1. Upgrade Node.js to version 20+
2. Reinstall dependencies
3. Run `npm run dev` for the frontend and `npm run server:dev` for the backend separately

## General Troubleshooting Tips

### CSS Not Rendering

If you see the UI without styles, try a hard-refresh (Ctrl+Shift+R) or clear your browser cache to ensure the latest CSS bundle is loaded.

### Port in Use Errors

If you encounter an error like `Error: listen EADDRINUSE: address already in use`, it means a previous server instance is still running. Before starting the application, it's a good practice to ensure all old processes are stopped.

You can do this by running the following command from the project root:

```bash
# This command forcefully stops any lingering server or vite processes.
pkill -f "(concurrently|tsx|vite" || true
```

After running this, you can safely start the application again.

### Database Import Issues

If you encounter issues with importing jobs from `JOBS_SOURCE.md`:

1. **Check Database Connection**: Ensure the database is running and the connection string in `.env` is correct.
2. **Verify File Location**: The `JOBS_SOURCE.md` file should be in the project root directory.
3. **Check File Permissions**: Make sure the application has read access to the `JOBS_SOURCE.md` file.
4. **View Server Logs**: Check the server logs for any specific error messages during import.
5. **Manual Import**: As an alternative, you can manually populate the database through the application's web interface.
