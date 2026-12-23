---
layout: "post"
title: "LEGO WeDo 2.0 Projects: the 20 Official Lessons and the Model for Each"
description: "The 20 LEGO WeDo 2.0 projects, the model each one uses, where the PDF instructions are and what to build for open projects that come with no instructions."
last_modified_at: null
date: "2026-12-21 10:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-projects"
permalink: "/blog/lego-wedo-2-0-projects/"
excerpt: "LEGO Education has 20 projects for WeDo 2.0, and 12 of them need one specific model. Which model goes with which lesson, and where the instructions are."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-projects-en.webp"
image_alt: "LEGO WeDo 2.0 projects: the 20 official lessons and the model for each"
focus_keyword: "lego wedo 2.0 projects"
seo_title: "LEGO WeDo 2.0 Projects: 20 Lessons and Their Model PDFs"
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

A search for "LEGO WeDo 2.0 projects PDF" usually means one thing: a 45300 set is on the table, a lesson is coming up, and you need to know what to build. LEGO Education has 20 ready-made projects for WeDo 2.0, and 12 of them need one specific model. The building instructions for those models are collected in the [Official LEGO Instructions](https://sivochka.com/lego-catalog/en/c/ofitsiini-instruktsii-lego/) category of the free LEGO WeDo 2.0 catalog. Below is which model goes with which project.

![The LEGO WeDo 2.0 course: 4 parts of the Milo starter project, 8 guided and 8 open projects](/assets/images/blog/lego-wedo-2-0-projects/wedo-projects-structure-en.webp)

## How the LEGO WeDo 2.0 projects are organised: 4 + 8 + 8

The [WeDo 2.0 lessons page](https://education.lego.com/en-us/lessons/wedo-2-science) at LEGO Education lists 20 projects for grades 1–5. They fall into three groups, and the group decides whether there is a ready model.

| Group | How many | Time | Building instructions |
|---|---|---|---|
| Getting Started with Milo | 4 parts | part A 30–45 min, B–D up to 30 min | one for each part |
| Guided projects | 8 | 120+ min | for the base model |
| Open projects | 8 | 120+ min | no single model, LEGO suggests three base models |

In the guided projects only the first model has instructions. For the stage where students design their own solution, LEGO says plainly that no building instructions or sample programs are provided. That is on purpose: the child is supposed to change the model.

## Milo: the first lesson with the set

Milo, the Science Rover, is the model for the first lesson. Part A is about connecting the motor to the Smarthub, part B adds the Motion Sensor, part C adds the Tilt Sensor, and part D is about collaborating. The catalog has all four: "Milo the Science Rover", "Milo with Motion Sensor in Front", "Milo with Tilt Sensor" and "Milo Collaboration".

If your class works in Scratch instead of the WeDo 2.0 app, this script gives Milo with the Motion Sensor a similar job. The rover drives until the sensor sees something closer than 10:

{% capture sb %}
when flag clicked
turn [motor v] on

when distance [< v] (10)
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Milo in Scratch: drives forward and stops in front of an object" %}

## The eight guided projects and their models

Each guided project has one base model with instructions. The catalog names don't always match LEGO's project names, so search by the right-hand column.

| LEGO project | What students build | Model in the catalog |
|---|---|---|
| Pulling | a robot that pulls a load in its basket | Pulling Robot |
| Speed | a race car | Race Car with White Body |
| Rob&#117;st Structures | an earthquake simulator | Earthquake |
| Frog's Metamorphosis | a tadpole, then a young frog | Tadpole (plus Froglet in Animals) |
| Plants and Pollinators | a bee and a flower with a Motion Sensor | Flower and Bee |
| Prevent Flooding | a floodgate | Floodgate |
| Drop and Rescue | a rescue helicopter | Helicopter with White Blades |
| Sort to Recycle | a truck that sorts waste | Dump Truck with Load |

![The eight guided LEGO WeDo 2.0 projects and their models: pulling robot, race car, earthquake, tadpole, flower and bee, floodgate, helicopter, dump truck](/assets/images/blog/lego-wedo-2-0-projects/wedo-guided-models-en.webp)

Know one limit in advance. In the frog project the official category has Tadpole, a separate Froglet build sits in the Animals category, and students design the adult frog themselves: LEGO gives no instructions for it.

LEGO's sample programs are very short. For the pulling robot the program runs the motor at power 10 for 2 seconds. The power scale in the WeDo 2.0 app ends at 10 and in Scratch at 100, so the same start in Scratch looks like this:

{% capture sb %}
when flag clicked
set [motor v] power to (100)
turn [motor v] on for (2) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Program for the pulling robot: full power for 2 seconds" %}

## Open projects: the model is built from base models

The eight open projects have no single model. Instead, the page of each project suggests three base models from the Design Library and links instructions for them.

| Open project | Base models LEGO suggests |
|---|---|
| Predator and Prey | Walk, Grab, Push |
| Animal Expression | Tilt, Wobble, Walk |
| Extreme Habitats | Crank, Flex, Reel |
| Space Exploration | Drive, Grab, Sweep |
| Hazard Alarm | Spin, Revolve, Motion |
| Cleaning the Ocean | Reel, Sweep, Grab |
| Wildlife Crossing | Spin, Revolve, Flex |
| Moving Materials | Steer, Grab, Motion |

Most of these base models sit in the same catalog category, sometimes under a slightly different name: Walking (Walk), Capture (Grab), Push, Tilt, Oscillation (Wobble), Spool (Reel), Driving (Drive), Turning: Car (Steer), Motion and Bend (Flex). A base model is a good start: students build it from the instructions and then add an animal or a vehicle around it.

## Where the lesson plans are, and where the instructions are

LEGO Education publishes the lesson plans for free on the project pages themselves. In the [Pulling](https://education.lego.com/en-us/lessons/wedo-2-science/pulling/) project, for example, the lesson is split into preparation (15–30 min), Explore (30–60 min), Create (45–60 min) and Share (45+ min), with assessment rubrics at the end. The same page links the PDF with the base model instructions.

The catalog doesn't replace those pages: it has no lesson texts, only building instructions. What it does well is different. Every model of the course is in one place and opens on a tablet, so nobody has to hunt for the right PDF on the LEGO site during the lesson. The model list opens offline, while the PDF instructions themselves load from Google Drive and need an internet connection.

One more thing about the software. LEGO has moved WeDo 2.0 to its [software for retired products](https://education.lego.com/en-us/downloads/retiredproducts/): you can still download the app, but there won't be updates. If a tablet can't see the Smarthub, see [why LEGO WeDo 2.0 is not connecting](/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Where to start

For the first session with a new group, take Milo part A; for the second, any guided project from the table. The instructions open from the [Official LEGO Instructions category](https://sivochka.com/lego-catalog/en/c/ofitsiini-instruktsii-lego/). And when ready-made programs are no longer enough and a child wants to write their own in Scratch, have a look at how [Scratch lessons](https://sivochka.com/tutoring/scratch/) work.
