#!/bin/bash
# Double-click to run the app in the iOS Simulator. Needs Node.js (nodejs.org) and Xcode.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"
if ! command -v npx >/dev/null; then echo "Node.js isn't installed. Get it from https://nodejs.org, then run this again."; read -r -p "Press Return to close."; exit 1; fi
npm install && npx expo start --ios
read -r -p "Stopped. Press Return to close."
