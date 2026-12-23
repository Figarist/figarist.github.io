---
layout: "post"
title: "LEGO WeDo 2.0 Car Instructions: 54 Free Builds and a Scratch Program"
description: "54 LEGO WeDo 2.0 car and motorcycle instructions in PDF, from a jeep to Formula 1, plus a Scratch program that makes the car brake before a wall."
last_modified_at: null
date: "2026-12-25 10:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-car-models"
permalink: "/blog/lego-wedo-2-0-car-models/"
excerpt: "A jeep, a monster truck, Formula 1 and 51 more LEGO WeDo 2.0 cars in PDF. Plus two short Scratch programs: the car brakes before a wall and drives with the arrow keys."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-car-models-en.webp"
image_alt: "LEGO WeDo 2.0 car instructions: 54 builds and a Scratch program"
focus_keyword: "lego wedo 2.0 car instructions"
seo_title: "LEGO WeDo 2.0 Car Instructions: 54 Free PDFs + Scratch Code"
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

A car is often the first thing kids build with LEGO WeDo 2.0: one motor, four wheels, and the model already drives. The catalog has a separate [Cars, Motorcycles category](https://sivochka.com/lego-catalog/en/c/avtomobili-mototsykly/) with 54 LEGO WeDo 2.0 car instructions in PDF, free and with no sign-up. Below are examples of what's in it, and two Scratch programs that turn the car into a real robot.

## LEGO WeDo 2.0 car instructions in the catalog

![Eight cars from the LEGO WeDo 2.0 catalog: Toy Car, Race Car, Formula 1, Monster Truck, Jeep, Tow Truck, Buggy, Motorcycle](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-models-en.webp)

All 54 builds fall into four groups — here are examples from each:

| Type | Models |
|---|---|
| Everyday cars | Car, Toy Car, Tesla Car, Car "Gelik", Limousine, Retro Car, Convertible, Auto Show |
| Fast cars | Race Car with White Body, Formula 1, Supercar, Dragster, Hot Rod, Batmobile, Two-Speed Car |
| Off-road and trucks | Closed Jeep, Off-Road Vehicle, Hummer, Buggy, Monster Truck, Truck, Tow Truck, Rover |
| Motorcycles | Motorcycle, Motorcyclist, Chopper, Trike, Scooter |

Each card opens the PDF instructions in the browser on a laptop, tablet or phone. A few hints on where to start:

- The Closed Jeep and the Convertible are also in the "Models without Smart Hub" category. They are handy when a class has fewer hubs than groups.
- The Race Car with White Body is also listed under "Official LEGO Instructions".
- For kids who care about speed: the Dragster, Formula 1 and the Two-Speed Car.

## How a WeDo 2.0 car drives and sees a wall

The LEGO Education WeDo 2.0 Core Set (45300) has a Smarthub, one medium motor, a motion sensor and a tilt sensor. In a car the motor turns the wheels, and the motion sensor works best at the front, looking ahead.

You can program the model in the WeDo 2.0 app or in Scratch 3 with the LEGO Education WeDo 2.0 extension. Scratch needs the Scratch Link app on the computer. The examples below are for Scratch.

## Program 1: the car brakes before a wall

The first script starts the motor. The "set motor power to" block doesn't just set the power, it also turns the motor on, so you don't need a separate "turn on" block here. The second script waits until the motion sensor sees the wall and turns the motor off.

{% capture sb %}
when flag clicked
set [motor v] direction to [this way v]
set [motor v] power to (60)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The car drives forward and turns the motor off when the wall is closer than 20" %}

![How the car brakes before a wall: green flag, motion sensor at the front, distance below 20, motor off](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-stop-en.webp)

Tune the number 20 to your own model. The sensor returns a number from 0 to 100, and the closer the object, the smaller the number. Click the "distance" block in the extension's palette and Scratch shows the current value, so you can see at which number the car still has time to stop. If the car drives backwards, change "this way" to "that way" in the first script.

## Program 2: drive with the arrow keys

The up arrow drives the car forward, the down arrow drives it back, and the space bar stops it.

{% capture sb %}
when [up arrow v] key pressed
set [motor v] direction to [this way v]
turn [motor v] on

when [down arrow v] key pressed
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Forward, back and stop with the arrow keys and the space bar" %}

Both programs can live in one project. Then the car drives from the keyboard but still brakes before the wall on its own.

## Why the car won't drive really slowly

In Scratch the power is a number from 0 to 100, but the WeDo 2.0 hub doesn't run the motor below roughly a third of full power. Scratch maps any value from 1 to 100 into the range 30 to 100, so power 10 and power 20 look almost the same. If you need a very slow car, that's a job for the mechanics, not the program.

One more limit: the "turn motor on for … seconds" block runs for 15 seconds at most, even if you type a bigger number.

## A game for a group: who stops closest to the wall

Once a few cars are ready, you can run a simple contest. Everyone starts at the same distance from a wall, and the car that stops closest to it without touching it wins. To win, kids have to change both the number in the "when distance" block and the power. More models for games like this are in the [Competition Models category](https://sivochka.com/lego-catalog/en/c/modeli-dlia-zmahan/).

If the hub won't connect to Scratch, go through the checks in [LEGO WeDo 2.0 not connecting to Bluetooth](https://sivochka.com/blog/lego-wedo-2-0-bluetooth-not-connecting/). The whole [LEGO WeDo 2.0 catalog](https://sivochka.com/lego-catalog/en/) has 582 instructions in 26 categories.
