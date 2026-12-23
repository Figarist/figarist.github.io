---
layout: "post"
title: "LEGO WeDo 2.0 Animals: Pick a Model and Bring It to Life"
description: "87 LEGO WeDo 2.0 animal builds in PDF: mini models for a warm-up, a walking cat, a drawing shark. Plus two Scratch scripts that make the animal react."
last_modified_at: null
date: "2026-12-23 10:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-animals"
permalink: "/blog/lego-wedo-2-0-animals/"
excerpt: "An elephant, a panda, a kangaroo and a shark that draws: how to pick one of 87 LEGO WeDo 2.0 animals for a lesson and make it move when a hand comes close."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-animals-en.webp"
image_alt: "LEGO WeDo 2.0 animals: which of 87 models to build in class"
focus_keyword: "lego wedo 2.0 animals"
seo_title: "LEGO WeDo 2.0 Animals: Which of 87 Models to Build in Class"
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

An elephant, a panda, a kangaroo and a shark that draws: all these LEGO WeDo 2.0 animals sit in one place, the [Animals category of the catalog](https://sivochka.com/lego-catalog/en/c/tvaryny/). It holds 87 building instructions, all free, opened as PDFs with no sign-up. With that many, the hard part is picking one for today's lesson. Below is how the models differ, plus two short Scratch scripts that make the animal move when someone brings a hand close.

## LEGO WeDo 2.0 animals: eight groups in the catalog

The 87 builds are sorted by the catalog section they come from. Some live in two categories at once, so the reindeer also show up among the Christmas models.

| Group | Builds | Examples |
|---|---|---|
| Main models | 64 | Elephant, Monkey, Lion, Giraffe, Crab, Bat, Chameleon |
| Mini models | 10 | Panda, Brick Turtle, Brick Crocodile, Brick Snail, Little Fish |
| Christmas | 3 | Rudolph the Reindeer, Sven the Reindeer, Rudolph the Reindeer (2) |
| Walkers | 2 | Kangaroo, Playing Cat |
| Sport | 2 | Cat on a Tall Bicycle, Fitness Cat |
| Drawing models | 2 | Drawing Shark, Drawing Sheep |
| Official LEGO instructions | 2 | Tadpole, Snail Flashlight |
| Dinosaurs | 2 | Dragon on a Frame, Dragon with Rider |

![LEGO WeDo 2.0 animals in the catalog: mini models, main models, walking cat and kangaroo, drawing shark and sheep](/assets/images/blog/lego-wedo-2-0-animals/animal-groups-en.webp)

Each card opens a PDF from Google Drive, so the instructions themselves need an internet connection. The list of models still opens offline.

## How to pick an animal for the lesson

The catalog doesn't mark difficulty or build time. It's easier to choose by what the lesson needs.

- A warm-up, or not enough hubs: mini models. These are small figures, and most of them have no Smarthub at all. All 29 mini models, not only animals, are in [their own category](https://sivochka.com/lego-catalog/en/c/mini-modeli/).
- A full lesson with coding: main models. Most of them have a Smarthub and a motor, so there is something to program once the build is done.
- The animal should walk, not roll: Cat and Kangaroo. Both are also in the [Walkers category](https://sivochka.com/lego-catalog/en/c/krokuiuchi/), which has 31 builds.
- A creative lesson: Drawing Shark and Drawing Sheep. The catalog has nine such models in [Drawing models](https://sivochka.com/lego-catalog/en/c/modeli-shcho-maliuiut/).

Before class, open the PDF and check how many steps it has. That tells you whether the group will finish in one lesson.

If the group wants dinosaurs, birds or insects, they have their own categories: [Dinosaurs](https://sivochka.com/lego-catalog/en/c/dynozavry/) (24 builds), [Birds](https://sivochka.com/lego-catalog/en/c/ptakhy/) (21) and [Insects](https://sivochka.com/lego-catalog/en/c/komakhy/) (28).

## Bringing the animal to life in Scratch

An animal with a motor can be programmed in Scratch 3 with the [LEGO Education WeDo 2.0 extension](https://scratch.mit.edu/wedo). The core set 45300 has a Smarthub, a motor, a motion sensor and a tilt sensor, and the hub has two ports. So the motor and the motion sensor can be plugged in at the same time.

The motion sensor sends Scratch a number from 0 to 100: the closer the hand, the smaller the number ([Scratch's WeDo 2.0 extension code](https://github.com/scratchfoundation/scratch-vm/tree/develop/src/extensions/scratch3_wedo2)). The animal's reaction is built on that.

![How a LEGO WeDo 2.0 animal reacts to a hand: motion sensor, the Scratch block "when distance < 20", the hub's motor and light](/assets/images/blog/lego-wedo-2-0-animals/how-it-reacts-en.webp)

The first script fires when a hand comes closer: the hub light changes color and the motor runs for two seconds.

{% capture sb %}
when distance [< v] (20)
set light color to (30)
turn [motor v] on for (2) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The animal responds when a hand comes close" %}

The second script keeps the animal moving while the hand is near and stops it as soon as the hand is gone. The forever loop checks the distance all the time.

{% capture sb %}
when flag clicked
forever
  if <(distance) < (20)> then
    turn [motor v] on
  else
    turn [motor v] off
  end
end
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The animal moves while the hand is near" %}

A task for the group: change the second script so the animal moves only while nobody is near and freezes the moment a hand comes close. On a computer, Scratch needs the Scratch Link app to talk to the hub. If the hub doesn't show up in the list, go through the [WeDo 2.0 connection checklist](https://sivochka.com/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## What to build next

Rudolph and Sven, together with the other holiday builds, are in the post about [LEGO WeDo 2.0 Christmas models](https://sivochka.com/blog/lego-wedo-2-0-christmas-models/), which also has Jingle Bells in Scratch. The rest of the builds are waiting in the [LEGO WeDo 2.0 catalog](https://sivochka.com/lego-catalog/en/). If your child enjoyed programming the model and wants to make their own games, the next step is [1-on-1 Scratch lessons online](https://sivochka.com/tutoring/scratch/).
