#!/bin/bash

# Stop script for JobTracker application

echo "Stopping JobTracker server processes..."

# Kill any Node.js processes related to the application
pkill -f "(concurrently|tsx|vite|node.*server)" 2>/dev/null

# Kill processes on port 3001
lsof -ti:3001 | xargs kill -9 2>/dev/null

# Remove temporary files
rm -f server/.tmp/.port 2>/dev/null

# Wait a moment for processes to terminate
sleep 2

echo "JobTracker server processes stopped."
echo "Port 3001 should now be free."
