---
layout: "post"
title: "LEGO WeDo 2.0 Not Connecting to Bluetooth: What to Check"
description: "LEGO WeDo 2.0 not connecting to the app or Scratch? What the Smarthub light means, batteries, Bluetooth permissions and running several hubs in class."
last_modified_at: null
date: "2026-12-18 10:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-bluetooth-not-connecting"
permalink: "/blog/lego-wedo-2-0-bluetooth-not-connecting/"
excerpt: "The robot is built, the green button is pressed, and the tablet still can't see the hub. This check order fixes most WeDo 2.0 Bluetooth problems in a few minutes."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-bluetooth-not-connecting-en.webp"
image_alt: "LEGO WeDo 2.0 not connecting to Bluetooth: what to check"
focus_keyword: "lego wedo 2.0 not connecting"
seo_title: "LEGO WeDo 2.0 Not Connecting? 6 Bluetooth Checks That Fix It"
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

LEGO WeDo 2.0 not connecting? The model is built, the kids press the green button on the LEGO WeDo 2.0 Smarthub, and the tablet or laptop just doesn't see it. The cause is almost always in one of six places: batteries, someone else's connection, the system Bluetooth menu, permissions, Scratch Link, or a mix-up between several hubs. Check them in this order.

![Check order when LEGO WeDo 2.0 won't connect: batteries, hub light, system Bluetooth, permissions, Scratch, several hubs](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-check-order-en.webp)

## What the Smarthub light means

The WeDo 2.0 Smarthub shows its state with the colour of its light. According to the [hub's hardware manual](https://manualmachine.com/legosystems/19071/11344426-hw-manual), flashing white means "waiting for a connection", solid blue means "connected", and flashing orange appears when the motor is at its power limit.

![WeDo 2.0 Smarthub light: flashing white, blue, flashing orange, no light](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-hub-light-en.webp)

| What you see on the hub | What it means | What to do |
|---|---|---|
| White, flashing | The hub is waiting for a connection | Open the connection window in the app and pick the hub |
| Blue, solid | The hub is already connected to some device | Find the device holding it, or take out a battery for a few seconds |
| Orange, flashing | The motor is short of power | Fresh batteries, fewer motors per hub |
| Nothing | No power | Check the batteries and which way they face |

## Step 1. Batteries

The Smarthub runs on two AA batteries or on the LEGO Education rechargeable battery ([LEGO Education FAQ](https://education.lego.com/en-us/support/wedo-2/faqs)). Weak batteries cause odd behaviour: the hub seems to switch on, but the connection keeps dropping. The same FAQ mentions another trap: a hub with no power can stay in the connection window for up to a minute, so the list on screen sometimes shows a hub that is already gone.

Keep a spare pair of charged AAs next to the kit. It costs less than five minutes of a class waiting.

## Step 2. The hub is connected to someone else

A blue light means the hub is taken. In a classroom it is usually the next desk that grabbed the wrong robot, or a laptop left on from the last lesson. Disconnect the hub in the app that holds it. If you can't find which device that is, take one battery out for a few seconds: the hub switches off, the link breaks, and after a new press of the green button it flashes white again.

## Step 3. The system Bluetooth menu

You connect a WeDo 2.0 hub inside the app, not in the system settings like a pair of headphones. On Windows 10 the WeDo 2.0 app asks for permission to pair by itself: click "Allow" and you're done. If the hub still doesn't show up, LEGO suggests you [remove old hub pairings](https://education.lego.com/en-us/product-resources/wedo-2/troubleshooting/how-to-connect-to-the-smarthub) under Settings → Devices → Bluetooth and connect again from the app.

On a Chromebook, LEGO's steps are: turn Bluetooth off, wait two seconds, turn it back on, close WeDo 2.0 and remove the old devices in Bluetooth settings. Still nothing? Restart the Chromebook.

## Step 4. Device and permissions

The hub needs Bluetooth 4.0 (Bluetooth Low Energy). These are the usual blockers per device:

| Device | Typical cause | Fix |
|---|---|---|
| Windows 10 or 11 laptop | No Bluetooth 4.0 (BLE) | Check the laptop's specs; Device Manager should list Microsoft Bluetooth LE Enumerator |
| Android tablet | Location turned off | Turn on location and give the app access: older Android versions don't scan for Bluetooth devices without it |
| iPad or Mac | The app isn't allowed to use Bluetooth | Settings → Privacy & Security → Bluetooth, turn it on for WeDo 2.0 or Scratch Link |
| Old Windows 7 PC | Needs the BLED112 dongle | LEGO recommends only one hub with it |

The [WeDo 2.0 system requirements](https://education.lego.com/en-us/product-resources/wedo-2/downloads/system-requirements/) also say that Amazon Fire tablets are not supported and that some low-budget Android devices may not work at all. If one device can't see the hub but another can, the device is the problem.

## Step 5. WeDo 2.0 in Scratch

On a computer, Scratch 3 needs the free [Scratch Link](https://scratch.mit.edu/download/scratch-link) app, and it has to stay running the whole time the child works with the hub. According to [its developers](https://github.com/scratchfoundation/scratch-link), Scratch Link runs on Windows 10 (build 17763 or newer) and macOS 10.15 Catalina or newer. An older computer can't connect to Scratch this way, even if the WeDo 2.0 app still works on it.

Android tablets and Chromebooks don't need Scratch Link: they have the Scratch app. But in its device list the hub isn't called WeDo. It shows up as `LPF2 Smart Hub 2 I/O` ([Scratch help](https://mitscratch.freshdesk.com/en/support/solutions/articles/4000177776)), and because of that name many people think the hub isn't in the list.

Once the hub is connected, test the link with the shortest possible script. Plug in a motor and click the green flag: the hub light changes colour and the motor turns for one second.

{% capture sb %}
when flag clicked
set light color to (50)
turn [motor v] on for (1) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Connection test: if the light changed and the motor turned, the hub is connected" %}

If the light changed but the motor didn't move, Bluetooth is fine and the problem is the motor or its cable. Check that the plug is pushed all the way in.

## Step 6. Several hubs in one classroom

On screen every hub looks the same, so LEGO recommends labelling each one and renaming it in the app before class. To rename: connect the hub in the Connection Center, press and hold its name and type a new one, such as "Box 3". Put the same number on the box.

One more limit from the LEGO FAQ: one device can connect to up to three hubs at once, but only one with the BLED112 dongle.

## LEGO WeDo 2.0 not connecting even after all the steps

Close the WeDo 2.0 app or Scratch, turn Bluetooth off and on, start the program again and repeat from step 1. It also helps to know that LEGO has moved WeDo 2.0 to its [software for retired products](https://education.lego.com/en-us/downloads/retiredproducts/): you can still download the app, but don't expect new updates. Scratch is the safer long-term home for WeDo 2.0 projects.

Once the connection works, you can pick the next model in the [LEGO WeDo 2.0 catalog](https://sivochka.com/lego-catalog/en/). And if your child already wants to program the robot on their own, see how [Scratch lessons](https://sivochka.com/tutoring/scratch/) work.
