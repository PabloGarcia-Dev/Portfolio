---
title: LogBoard
summary: An Android app for keeping score in board and card games
role: Lead Android developer (CEN 4360 team project)
stack: ["Android", "Java", "Room", "SQLite"] 
cover: ./logboard-logo.png
coverCaption: LogBoard app logo
gallery:
  - src: ./logboard-screens-1.png
    caption: Games, Players, and Instructions sections
  - src: ./logboard-screens-2.png
    caption: Player stat, player game select, and scoring screens
repoUrl: https://github.com/PabloGarcia-Dev/LogBoard
featured: false
order: 6
---

## The idea
Keeping score on paper during game night gets messy, especially when every game counts differently. LogBoard is an Android app for board game fans that tracks players and scores across several games, each with its own scoring rules. It started as a team project for CEN 4360 at UCF, built with my teammate Zachary Mubaied.

## What I built
- A games flow where you pick a game and select players
- Dedicated screens for each game, built around how it's actually scored: Magic: The Gathering (Commander), Dominoes (first to a target score), Mini Golf, Uno, and Scrabble
- A Players tab that tracks each person's history and wins
- Local storage with Room, so scores and players are saved on the device

## Challenges
**Five games, five scoring systems.** Commander counts down from 40 life, Dominoes races to a target score, Mini Golf rewards the lowest total, and Scrabble adds up word scores. The challenge was storing all of them in one database without making it messy or rigid. I kept it to four tables in a local Room (SQLite) database, with scores stored per player per game, so each game's screen handles its own rules. Wins, games played, and win rates are calculated with SQL queries instead of being stored, so they can never drift out of sync.

**Simplifying the app.** Early on, the app had separate Victories and Players tabs, but they showed mostly the same information. We merged them into one Players tab, leaving just three tabs (Games, Players, and Instructions), which made the app easier to navigate.

## Result
The class project is complete, but the response from our user testers convinced us to keep going: we're continuing development with plans to publish LogBoard on the Google Play Store. Next up is adding the games players asked for and refining the ones already in the app. Building it took me through the full SDLC (software development lifecycle), from planning and documentation to the trial and error of turning a design into a working app.

> "Maan, I would actually love it if you guys published this app. I feel like this is an app that I would genuinely use and follow the development of, not just for a class assignment."
>
> — Max, user tester