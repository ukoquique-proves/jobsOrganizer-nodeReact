#!/usr/bin/env bash
set -e

# Function to kill a process running on a specific port
kill_process_on_port() {
  PORT=$1
  echo "Checking for process on port $PORT..."
  # Use `lsof` to find PIDs. The output can be multiple lines if multiple processes are found.
  PIDS=$(lsof -t -i:$PORT 2>/dev/null || true)
  if [ -n "$PIDS" ]; then
    echo "Processes found on port $PORT with PIDs: $PIDS. Terminating them."
    # No quotes around $PIDS to allow word splitting by the shell.
    # This ensures that all PIDs are passed as separate arguments to kill.
    kill -9 $PIDS
    echo "Processes terminated."
  else
    echo "No process found on port $PORT. Continuing."
  fi
}

show_menu() {
  echo "Select an option:"
  echo "  1) all     - Start database, backend, and frontend (WARNING: Resets database)"
  echo "  2) db      - Start only the database (WARNING: May reset data if volume missing)"
  echo "  3) server  - Start only the backend server on port 3001"
  echo "  4) client  - Start only the frontend server on port 5173"
  echo "  5) app     - Start backend and frontend servers"
  echo "  6) docker  - Build and run the Docker container (WARNING: May lose data)"
  echo ""
  echo "Note: Options 1, 3, 5, 6 will stop any existing processes on port 3001"
  echo "      Options 4, 5, 6 will stop any existing processes on port 5173"
}

usage() {
  echo "Usage: ${0##*/} [option]"
  show_menu
}

get_command() {
  if [ -n "$1" ]; then
    cmd="$1"
  else
    show_menu
    echo ""
    read -p "Enter choice (1-6): " choice
    case "$choice" in
      1) cmd="all" ;;
      2) cmd="db" ;;
      3) cmd="server" ;;
      4) cmd="client" ;;
      5) cmd="app" ;;
      6) cmd="docker" ;;
      *) echo "Invalid choice"; usage; exit 1 ;;
    esac
  fi
}

get_command "$1"

case "$cmd" in
  all)
    echo "WARNING: Option 'all' will reset and reseed the database, erasing all existing data."
    kill_process_on_port 3001
    kill_process_on_port 5173
    echo "Starting database..."
    docker compose up -d db
    echo "Running full app setup..."
    npm run start:app
    ;;
  db)
    echo "WARNING: Option 'db' may start a fresh database if the data volume is missing, potentially resetting stored data."
    echo "Starting database..."
    docker compose up -d db
    ;;
  server)
    kill_process_on_port 3001
    echo "Starting backend server..."
    npm run server:dev
    ;;
  client)
    kill_process_on_port 5173
    echo "Starting frontend server..."
    npm run dev
    ;;
  app)
    kill_process_on_port 3001
    kill_process_on_port 5173
    echo "Starting backend and frontend..."
    npm run dev:full
    ;;
  docker)
    echo "WARNING: Option 'docker' will rebuild containers; if volumes are not persisted, data may be lost."
    kill_process_on_port 3001
    kill_process_on_port 5173
    echo "Building and running Docker container..."
    npm run start:docker
    ;;
  *)
    echo "Unknown command: $cmd"
    usage
    exit 1
    ;;
esac
