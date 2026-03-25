#!/bin/bash
echo ""
echo "============================================"
echo " PLATE VISION v12 - भारतीय पुलिस NP DETECT"
echo "============================================"
echo ""

if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not found!"
    echo "Install from: https://nodejs.org"
    exit 1
fi

echo "Node.js: $(node --version)"
echo ""
echo "Installing dependencies..."
npm install
echo ""
echo "Starting server on http://localhost:3000"
echo "Login: admin / admin123"
echo ""

# Open browser automatically
if command -v xdg-open &> /dev/null; then
    sleep 2 && xdg-open http://localhost:3000 &
elif command -v open &> /dev/null; then
    sleep 2 && open http://localhost:3000 &
fi

node server.js
