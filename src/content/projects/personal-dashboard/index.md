---
title: Personal Dashboard
summary: A living room kiosk that shows weather, campus shuttles, and whether the laundry is done
team: ["Alexander Grigalashvili (V1)"]
type: personal
role: Hardware and full-stack development (V1 with my roommate, V2 solo)
stack: ["React", "Vite", "Tailwind", "Express", "Socket.io", "Raspberry Pi", "ESP32", "PM2"]
cover: ./personal-dashboard.png
coverCaption: Clock, UCF shuttle times, laundry status, and a 7-day forecast at a glance
gallery:
  - src: ./dashboard-wall.jpg
    caption: Mounted in the living room, with the washer running in real time
  - src: ./system-page.jpg
    caption: System and network ad-blocker stats page
  - src: ./esp32-build.jpg
    caption: The ESP32 and vibration sensor before installation
  - src: ./sensor-installed.jpg
    caption: The sensor node installed behind the washer and dryer
repoUrl: https://github.com/PabloGarcia-Dev/Personal_Weather_Dashboard
featured: true
order: 3
---

## The idea
My roommate and I wanted one screen in the living room that answered the questions we asked every day: what's the weather, when's the next UCF shuttle, and is the washer free? We built the first version together from scratch, starting with picking the hardware. I later rebuilt it on my own as V2, with a modern frontend and a new laundry sensor.

## What I built
- A Raspberry Pi 5 running the dashboard full-screen in kiosk-mode Chromium, kept alive with PM2
- Weather from Open-Meteo and UCF shuttle tracking through a small proxy server to get around CORS restrictions
- **V1:**  Day and night themes that chnage at sunset and a Magic: The Gathering life counter for game nights
- **V2:** a rebuilt React, Vite, and Tailwind frontend with real-time updates over Socket.io from an Express backend
- **V2:** a washer/dryer status widget powered by an ESP32 vibration sensor on the machines

## Challenges
**When an API disappears.** The first version showed live UCF parking availability, until the university restricted that data to admin access and the widget went blank. Instead of leaving an empty box, I replaced it with something we'd use more: a laundry status widget. The machines are too far from the Pi to wire directly, so I built a separate wall-powered ESP32 node that detects vibration and reports whether each machine is running.

**Rebuilding it solo.** For V2, I wanted hands-on experience with the tools real teams use, so I rebuilt the dashboard with React, Vite, Tailwind, and an Express backend, running 24/7 under PM2 on the Pi. The hardest part was the learning curve: my HTML, CSS, and JavaScript skills carried over, but I kept reaching for things I already knew only to find that React and Tailwind handle them differently. Working through that gave me a much stronger grasp of component-based frontends, and the new version updates in real time instead of on a refresh timer.

## Result
V1 of the dashboard was deployed our living room in April of 2026, and I finished V2, including the laundry sensor, in November 2026, which has then been running around the clock. It's changed how we use the space: with live shuttle times on the wall, the living room has become our shuttle waiting area, so we're not standing outside in the Orlando heat.