#!/bin/bash
cd /home/cater-sphere-linux/Projects/Catering_Services/CaterSphere_Frontend || exit

# Restart the frontend automatically on crash
# while true; do
npm run start 
#     echo "Frontend crashed. Restarting in 5 seconds..."
#     sleep 5
# done