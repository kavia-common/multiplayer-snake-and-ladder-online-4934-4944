#!/bin/bash
cd /home/kavia/workspace/code-generation/multiplayer-snake-and-ladder-online-4934-4944/frontend_app
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

