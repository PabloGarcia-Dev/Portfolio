---
title: KLEO
summary: Flight software for a student-built CubeSat headed to orbit
role: Flight software team co-lead
type: club
status: in-progress
stack: ["F Prime", "C++", "YAMCS", "PROVES Kit", "Linux", "FreeFlyer"]
cover: ./cover.jpg
coverCaption: KLEO assembled on the PROVES Kit frame, solar panels on
gallery:
  - src: ./kleo-flight-board.jpg
    caption: The PySquared V5c flight controller board
  - src: ./kleo-open-cube.jpg
    caption: Inside the satellite during integration
  - src: ./kleo-flatsat.jpg
    caption: Flatsat integration testing with the flight software running on the laptop
  - src: ./kleo-testing.jpg
    caption: Testing the assembled satellite from the laptop
  - src: ./kleo-flatsat-closeup.jpg
    caption: The flatsat wiring up close
featured: false
order: 6
---

## The mission
KLEO is the Knight Satellite Club's CubeSat, built on the Bronco Space PROVES Kit and headed for orbit. After TSat-2B proved our team could fly a payload and stream data back on a tether, KLEO is the next step: a satellite that has to run on its own, with no one able to reach it if something goes wrong.

Our goal is for KLEO to be one of UCF's first student-built satellites in orbit. Its payload will test how different memory chips hold up to radiation in space, and map where around the Earth satellites are most likely to be hit, building a radiation heat map from orbit.

## What I'm working on
As co-lead of the flight software team, I'm working on:
- Flight software built on NASA JPL's F Prime framework, running on the actual PROVES flight board
- The communication system, including a low-power CW beacon that switches to packet radio when the batteries are charged
- Sourcing memory chips (SRAM, DRAM, NAND flash, MRAM, FRAM) for the radiation-testing payload

## Where it stands
As of December 2026, most integration tests pass, and the software team is working through the last few, including the Watchdog, while writing documentation for future members. We're also working to get the payload fully approved so we can start ordering parts.

## What's next
- Preparing for our Mission Concept Review (MCR)
- Getting every integration test passing, to confirm all PROVES systems work together
- Designing a custom PCB to carry the memory chips for the payload