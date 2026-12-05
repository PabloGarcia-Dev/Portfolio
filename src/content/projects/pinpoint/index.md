---
title: PinPoint
summary: A mobile app that helps university students plan group events, with scheduling, a campus map pin, and shared photos in one place
type: university
team: ["Andres Palau", "Quyen Le", "Zachary Stieben"]
role: UX research, interviews, and design
stack: ["Figma", "Usability testing", "UX research"]
cover: ./pinpoint-cover.png
coverCaption: Creating an event, pinning a meeting spot, and managing it as the organizer
gallery:
  - src: ./pinpoint-finding-events.png
    caption: Signing in, your events, and discovering public events nearby
  - src: ./pinpoint-staying-in-the-loop.png
    caption: Event details, announcements, and saved drafts
  - src: ./pinpoint-after-the-event.png
    caption: Past events and the shared photo album
  - embed: https://www.youtube-nocookie.com/embed/Cba6-IHUqk8
    caption: Demo video for PinPoint
prototypeUrl: https://www.figma.com/proto/C8sS3n2Le8aH1GJqLdxBdF/PinPoint?node-id=520-5476&t=V6gsLiomJxgOnjWV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1
featured: false
order: 4
---

## The problem
Planning a group event as a student usually means juggling several apps: one to find a time that works, another to agree on a place, and a group chat to keep everyone updated. It gets worse when schedules conflict or the meeting spot is somewhere on campus without a clear address.

PinPoint brings it all into one app. Organizers create an event, suggest dates and times, set a deadline for availability, and drop a pin on a campus map. Attendees join through an invite link and submit when they're free, and the organizer picks the time that works best. After the event, everyone can share photos and comments to remember it. We designed it as a team of four for CAP 4102 at UCF.

## How we tested it
We ran in-person usability tests with six UCF students, using the Figma prototype on both laptops and phones. Each session lasted 30–45 minutes: participants worked through five tasks (signing up, creating an event, viewing an event and its map, responding to an invitation, and editing an event), then we talked through what frustrated them and what they'd change. We tracked whether each task was completed unaided, how long it took, and where people tapped something that did nothing or went to the wrong place.

I led three of the six interviews and wrote up the results.

## What we found
**The core flow worked.** Every participant who created an event found the Create Event button right away, and the calendar picker, the map pin, and the sign-up form gave nobody trouble. Participants repeatedly praised the clean, modern look and loved having a place to keep photos from past events.

**The problems were in the details:**
- **An icon that sent people the wrong way.** The announcements section used a standard filter icon, so participants thought it opened settings. Some never found announcements at all. The fix: a recognizable icon like a megaphone, and a confirmation once an announcement is sent.
- **Buttons that looked disabled.** "Invite People" and "Send Announcement" looked greyed out, so participants assumed they didn't work. On the location screen, "Cancel" shared the yellow of "Save" on other screens, leading to accidental taps.
- **Two buttons doing one job.** The date and time screen had both "Save" and "Done", and participants didn't know which one saved their choice. We're merging them into one.
- **Labels that didn't match expectations.** Participants didn't recognize "Finish Later" as their drafts, so it's being renamed "Drafts". Several also tried to type an address on the map before realizing they had to tap it, which led to the request for a search bar.

## Result
The testing gave us a clear, prioritized list for the polishing phase: fix confusing icons and colors, merge duplicate buttons, add a map search bar and notes on location pins, and build the missing invitation management features. Because many participants ran into the same problems on their own, we know exactly where to focus. The biggest takeaway for me was that the parts we thought were obvious, like an icon or a button color, were often the ones that tripped people up.