---
layout: "post"
title: "How My Student Released His 3D Game on itch.io: The Man Across the Street"
description: "After a year of lessons, my student Dania released his Unity 3D browser game on itch.io. What we fixed before launch and a web-release checklist."
last_modified_at: "2026-12-23 13:15:00 +0200"
date: "2026-12-18 10:00:00 +0200"
lang: "en"
page_id: "student-game-itch-io-release"
permalink: "/blog/student-game-itch-io-release/"
excerpt: "A year of weekly lessons, two lessons on the release and a first game of his own on itch.io. Here is what we fixed before launch and the checklist we used for the game page."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "itch-io"
  - "education"
  - "csharp"
author: "ihor"
image: "/assets/images/blog/cards/student-game-itch-io-release-en.webp"
image_alt: "Post cover: how my student released his 3D game on itch.io"
focus_keyword: "how to publish a game on itch.io"
seo_title: "How to Publish a Game on itch.io: a Student's Unity Release"
seo_type: "BlogPosting"
canonical_url: null
robots: null
noindex: null
sitemap: true
related_posts: null
featured: false
hidden: null
redirect_from: null
toc: true
published: true
fmContentType: "Post"
---

My student Dania has released his first big game, [The Man Across the Street](https://newftertwo.itch.io/the-man-across-the-street), on itch.io — playable right in your browser. It is a first-person 3D game in the spirit of Hello Neighbor: a big house, a neighbor who hears noise and hunts the player, keys, locked doors and a cinematic intro. Dania worked on it for over a year in our weekly lessons, and we spent the last two lessons entirely on the release.

Below I explain what we fixed before launch and share the checklist you can follow to publish a game on itch.io yourself.

## What is in the game

The game is made in Unity 6. The player enters a two-storey house with a yard and looks for keys while the neighbour patrols the rooms.

- **An AI neighbour:** sees the player, hears footsteps and thrown items, goes to check on noise, chases, and sleeps at night.
- **A 5-slot inventory:** items can be picked up, thrown or used, and there is a flashlight.
- **Keys and doors:** locked doors open only with the right key, and there are ladders and objectives.
- **Atmosphere:** day and night, the sounds of wind, a fireplace and the neighbour's steps, and an intro cutscene.
- **Menus and pause:** a main menu, pause on Esc and a defeat screen with Retry and Menu buttons.

The game's repository holds more than 180 saved steps of work since September 2025. Dania designed the house, the inventory, the animations, the sound and the intro himself, and I helped with the neighbour's logic and the key system.

![Dark hallway by the staircase in The Man Across the Street as the neighbor runs toward the player](/assets/images/tutoring/dania-neighbour/shot-1.webp)

## Dania about his game

After the release I asked Dania five questions. Here are his answers, only lightly cleaned up.

**Why Hello Neighbor?** "I liked the idea itself: running from the neighbor, looking for items and sneaking into his house. But I didn't want to make a straight copy. So I added my own features and mechanics, so the player gets a similar but original experience."

**What was the hardest part?** "Not having much free time: school and studying took a lot of energy. Sometimes I could only work on the game during lessons, everything moved slowly and my motivation dropped a bit. But in the end I pulled myself together and finished the game."

**What are you proudest of?** "That despite the similar concept I made something different. For me it is not a copy of Hello Neighbor but a full, separate game."

**Advice for players:** "Don't rush. There is no autosave, so if the neighbor catches you, you start over, even with every item collected."

**What's next?** "I want more content and more varied things for the neighbor to do. There is already a trap animation, but no trap yet. I also want the map to show the player where to go, while items still spawn at random."

![Foggy rooftop with an iron railing and a raven weathervane in The Man Across the Street](/assets/images/tutoring/dania-neighbour/shot-3.webp)

## What we fixed before the release

A few days before the release I went through the project again and wrote a short list of what got in the way of playing. Here is what we closed:

- **Pause:** the E key used to turn on the flashlight and quit the game at the same time. Now the menu keys work only in pause, and pause really stops the game.
- **Defeat screen:** when the neighbour catches the player, a screen with Retry and Menu buttons appears instead of an instant restart.
- **Debug spheres:** the spheres the neighbour uses to "hear" noise are now visible only in debug mode, not in the normal game.
- **The world around the house:** Dania added a fenced yard, a town around it, a new intro with wind and a main menu.
- **Build:** I made the final web build (HTML5 / WebGL) for itch.io myself, while Dania finished the game and captured screenshots.

We deliberately did not do a big refactor before the release. With two lessons left before launch, it is better to fix what the player sees and leave working code alone.

## How to publish a game on itch.io: our checklist

![itch.io web release checklist: WebGL build, browser test, zip with index.html instead of .exe, screenshots, cover, description and tags](/assets/images/blog/student-game-itch-io-release/itch-release-checklist-en.webp)

itch.io is a good place for a first release: you can make a free page in one evening, and the game reaches real people instead of sitting in a folder. We intentionally released **The Man Across the Street** as a **browser-only web game (HTML5 / WebGL)** rather than an `.exe` download: running an unknown `.exe` feels risky today (security warnings and fear of malware), so many players simply skip downloadable builds. With a browser build, anyone clicks once and plays safely. These are the steps Dania and I went through.

1. **Build for WebGL.** In Unity 6 this is File → Build Profiles → Web. Check that the scenes are in the right order (our menu comes first) and build into a separate empty folder.
2. **Test in a browser.** Run the build locally through a web server, not from the editor, and play from the menu through the first minutes. Bugs you never see in the editor often show up in the browser.
3. **Pack a zip for browser play.** Put the build files into a `.zip` with `index.html` at the root. On itch.io set the project kind to **HTML** and mark the file to be played in the browser — no `.exe` required.
4. **Take screenshots.** itch.io recommends 3 to 5 screenshots. We captured ours with the Unity Recorder package, with no UI on screen, so the game itself is visible.
5. **Prepare a cover.** The ratio is 315:250, and it is better to go larger than the minimum, for example 630×500 pixels.
6. **Write a description.** Keep it short: what the game is about, the controls, what the neighbour does. Pick a genre and add up to 10 tags.
7. **Open the page.** A new itch.io page is private by default. Look it over, test the browser launch, and only then make it public.

The steps and limits are described in the [official itch.io creator guide](https://itch.io/docs/creators/getting-started).

The student creates the itch.io account and the game page himself, together with his parents, and adds me as an admin of the page so I can upload the build. It is his game, so the release should be his too.

## Why a release matters for a student

While the game lives in the editor, only the student and the tutor see it. After the release, friends, classmates and strangers can play it. The student learns to finish what he started: polish the small things, look for bugs through a player's eyes, write a description and show his work.

For me this is the best result of a year of lessons: not a certificate, but a game anyone can play right in the browser.

## If your child wants a game of their own

You can start with a small game in one evening, as in [Unity Tutorial for Teens: A First 2D Game in One Evening](https://sivochka.com/blog/unity-first-game-for-teens/). And if your child already has an idea for a big game and wants to take it to release, see how my [1-on-1 Unity and C# lessons](https://sivochka.com/tutoring/unity/) work.

You can play the game on [itch.io](https://newftertwo.itch.io/the-man-across-the-street).
