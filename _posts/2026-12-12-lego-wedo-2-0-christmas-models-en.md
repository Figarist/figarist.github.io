---
layout: "post"
title: "LEGO WeDo 2.0 Christmas Models: 10 Free Builds (PDF)"
description: "10 LEGO WeDo 2.0 Christmas models in PDF: Santa, reindeer, a steam train and a tree. Plus Jingle Bells in Scratch so the model moves to music."
last_modified_at: null
date: "2026-12-12 13:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-christmas-models"
permalink: "/blog/lego-wedo-2-0-christmas-models/"
excerpt: "Santa, reindeer, a Christmas steam train and a tree: 10 free LEGO WeDo 2.0 instructions in PDF and a simple Jingle Bells program in Scratch for a holiday lesson."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-christmas-models-en.webp"
image_alt: "LEGO WeDo 2.0 Christmas models: 10 free building instructions"
focus_keyword: "lego wedo 2.0 christmas"
seo_title: "LEGO WeDo 2.0 Christmas Models: 10 Free Instructions (PDF)"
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

Every December a robotics club hears the same request: "Can we build something for Christmas?" The catalog has a whole category for that: **LEGO WeDo 2.0 Christmas models**, 10 free building instructions in PDF, no sign-up needed.

## LEGO WeDo 2.0 Christmas models in the catalog

The [Christmas category](https://sivochka.com/lego-catalog/en/c/novorichni/) holds 10 holiday models for the LEGO Education WeDo 2.0 core set (45300). Two more Christmas tree builds sit under "New Instructions", so there are three different trees in total.

| Theme | Models |
|---|---|
| Santa | Santa Claus, Skiing Santa, Flying Santa |
| Reindeer | Rudolph the Reindeer, Sven the Reindeer |
| Vehicles | New Year Express, New Year Steam Train, Santa's Cart |
| Holiday | Christmas Tree, Santa's Factory |

Each card opens the PDF from Google Drive right in the browser, on a laptop, tablet or phone. A tick on each finished model is saved in the browser, and the Model Wheel helps when a group can't agree on what to build next.

One limit: the PDFs live on Google Drive, so they need an internet connection. Offline, only the catalog itself and the model list open.

## Jingle Bells in Scratch: a musical Christmas train

The WeDo 2.0 hub has no speaker, so the computer plays the tune while the model moves. Scratch 3 has two official extensions for this: **LEGO Education WeDo 2.0** (motor and sensors) and **Music** (notes and instruments). On a computer, Scratch Link must be installed to talk to the hub.

The simplest idea for the steam train or the express: a child holds a hand near the distance sensor, the train drives off and Scratch plays Jingle Bells. You need two scripts with the same event block, because Scratch runs them at the same time. The first one turns the motor, the second plays the first half of the chorus:

{% capture sb %}
when distance [< v] (20)
turn [motor v] on for (6) seconds

when distance [< v] (20)
repeat (2)
  play note (64) for (0.5) beats
  play note (64) for (0.5) beats
  play note (64) for (1) beats
end
play note (64) for (0.5) beats
play note (67) for (0.5) beats
play note (60) for (0.75) beats
play note (62) for (0.25) beats
play note (64) for (2) beats
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The motor script and the first half of the Jingle Bells chorus" %}

To play the whole chorus, add the second half under the last block:

{% capture sb %}
play note (65) for (0.5) beats
play note (65) for (0.5) beats
play note (65) for (0.75) beats
play note (65) for (0.25) beats
play note (65) for (0.5) beats
repeat (4)
  play note (64) for (0.5) beats
end
play note (62) for (0.5) beats
play note (62) for (0.5) beats
play note (64) for (0.5) beats
play note (62) for (1) beats
play note (67) for (1) beats
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The second half of the chorus: these blocks go under the last note" %}

Here 60 is C, 62 is D, 64 is E, 65 is F and 67 is G. Jingle Bells was written in the 19th century and has long been in the public domain, so it is free to use in class. For Rudolph or Sven the same trick works with the tilt sensor: tilt the model and the music starts.

## What to build next

Once the Christmas models are done, the [LEGO WeDo 2.0 catalog](https://sivochka.com/lego-catalog/en/) still has 587 more builds in 26 categories. If your child enjoyed programming the model in Scratch and wants to make their own games and animations, the next step is [one-to-one Scratch lessons online](https://sivochka.com/tutoring/scratch/).
