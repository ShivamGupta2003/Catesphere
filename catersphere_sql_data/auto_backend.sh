#!/bin/bash
cd /home/cater-sphere-linux/Projects/Catering_Services/Catering_Services_Backend || exit

# Run the backend (restart on crash)
# while true; do
node index.js
#     echo "Server crashed. Restarting in 5 seconds..."
#     sleep 5
# done