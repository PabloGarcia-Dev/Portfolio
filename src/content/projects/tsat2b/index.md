---
title: TSat-2B
summary: A tethered balloon satellite that streamed live video and telemetry to the ground for its entire flight
type: club
role: Live video lead (Knight Satellite Club)
stack: ["OpenHD", "Raspberry Pi Zero 2 W", "Linux", "Wi-Fi"]
cover: ./tsat2b-cover.jpg
coverCaption: TSat-2B, a.k.a. "Bubbles", a 3D-printed 1.5U satellite
gallery:
  - video: /videos/tsat2b/tsat2b-flight.mp4
    poster: ./tsat2b-flight-poster.jpg
    caption: Onboard footage from the flight
  - src: ./tsat2b-team-launch.jpg
    caption: The Knight Satellite Club team with TSat-2B on launch day
  - video: /videos/tsat2b/tsat2b-launch-day.mp4
    poster: ./tsat2b-launch-day-poster.jpg
    caption: The live feed coming into the ground station during launch
  - src: ./tsat2b-front-full.jpg
    caption: Full view of TSat-2B
  - src: ./tsat2b-names.jpg
    caption: Every team member's name printed on the frame
  - video: /videos/tsat2b/tsat2b-range-test.mp4
    poster: ./tsat2b-range-test-poster.jpg
    caption: Range-testing the video link across campus
  - src: ./tsat2b-bench-test.jpg
    caption: Bench test, with the Pi Zero camera streaming to the ground station over OpenHD
featured: false
order: 5
---

## The mission
TSat-2B, nicknamed "Bubbles", was the electronics and software half of the Knight Satellite Club's TSat-2 mission. The goal was to fly a 1.5U satellite on a tethered weather balloon to about 500 ft while sending all of its video and sensor data to the ground in real time. The satellite could have gone higher, but the 500 ft ceiling kept the flight within the FAA limits that applied to us.

The satellite carried two independent systems: a live telemetry system built around a custom ESP32 board, and the live video system, which I led.

## What I built
- **The air unit:** a Raspberry Pi Zero 2 W, camera, and Wi-Fi adapter running OpenHD, soldered together and mounted in the satellite
- **The ground unit:** a laptop running OpenHD, so we didn't need a separate Pi and screen on the ground
- Research into OpenHD-compatible hardware before we bought parts
- A pre-flight routine of scanning for the least crowded Wi-Fi channels before every test, to reduce packet loss
- Live monitoring of signal strength and packet loss during the flight

## Challenges
**A video feed that stopped for no clear reason.** Our first tests worked perfectly, then the live video suddenly cut out. We first suspected our unsoldered connections, but the real cause was the camera's ribbon cable: plugging and unplugging it between tests had damaged its copper traces. We replaced it and soldered the rest of the air unit together, keeping fragile cables connected from then on so it wouldn't happen again.

**Balancing range against battery life.** OpenHD lets you set the transmit power of both units. Higher power means a more reliable link over distance but drains the battery faster, and with a single battery powering both the Pi and the Wi-Fi adapter, we had about 32 minutes of flight time to work with. After field testing, setting the ground unit to "Max 2" and the air unit to "Medium" gave us the best balance between packet loss and flight time.

## Result
TSat-2B flew on March 28, 2026, from the UCF Arboretum. It reached about 450 ft, and both the live video and the live telemetry ran for the entire flight of about 30 minutes, which fit within our battery budget. The full payload weighed 512.6 grams, well under what the balloon could lift. Since it stayed tethered, we recovered it by reeling the balloon back in, along with the uncut onboard recording from its SD card.

Read more on the ***<a href="https://wiki.kscucf.org/projects/tethered-satellite/t-sat-2" target="_blank" rel="noopener">Knight Satellite Club wiki</a>***.