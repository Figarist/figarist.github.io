---
layout: "post"
title: "The LEGO WeDo 2.0 App Is Gone From Stores: What to Do"
description: "The LEGO WeDo 2.0 app is gone from Google Play and the App Store. The kits still work: use the APK on an Android tablet or Scratch on a computer."
last_modified_at: null
date: "2026-12-29 10:00:00 +0200"
lang: "en"
page_id: "lego-wedo-2-0-app-removed"
permalink: "/blog/lego-wedo-2-0-app-removed/"
excerpt: "The LEGO WeDo 2.0 app has left the stores, but the kits still work. Two ways I use in my lessons: the APK on a tablet and Scratch on a computer."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
focus_keyword: "lego wedo 2.0 app"
seo_title: "LEGO WeDo 2.0 App Gone? Use the Android APK or Scratch"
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
image: "/assets/images/blog/cards/lego-wedo-2-0-app-removed-en.webp"
image_alt: "LEGO WeDo 2.0 App Gone? Use the Android APK or Scratch"
---
The kit is on the table, the hub is blinking, and the LEGO WeDo 2.0 app is nowhere to be found in Google Play. LEGO promised to keep it in the stores until July 31, 2026. Now it's gone from both Google Play and the App Store.

That didn't break the kit. I use WeDo with grades 1 to 6, and it runs for me in two ways: the LEGO app installed from an APK on Android tablets, and Scratch on a computer. Throw the kits away? What for? The kids love them, even the sixth graders.

## What replaces the LEGO WeDo 2.0 app

| What you have | What to install | Good to know |
|---|---|---|
| Android tablet | The LEGO app from an APK | The picture blocks kids already know, but no more updates |
| Windows or Mac computer | Scratch and Scratch Link | Needs Bluetooth and Windows 10 (build 17763) or macOS 10.15, or newer |
| Android tablet, no APK | The Scratch app from Google Play | Scratch Link is not needed |
| iPad | The old LEGO app, if it's still installed | Don't delete it. I haven't tested on an iPad |

In the LEGO app, programs are built from pictures, so there's almost nothing to read. Scratch blocks have words on them, but you can add your own on-screen game to the robot.

## The APK on an Android tablet

An APK is the file Android uses to install an app without a store. That's how WeDo 2.0 got onto my tablets, and it works.

1. Check whether the app is still on one of your older tablets. If it is, don't uninstall it and don't factory-reset that tablet.
2. If it's gone everywhere, get the APK from a well-known archive. [APKMirror](https://www.apkmirror.com/apk/lego-education/wedo-2-0-lego-education/), for example, has version 1.10.259. It isn't a LEGO site, so only download from a source you trust.
3. Open the file on the tablet. Android will ask whether to allow installs from this source. Allow it, install the app, then turn that permission off again.
4. Turn on Bluetooth and location, connect one hub and run the motor.
5. Only then install it on the other tablets.

Stay away from sites that bundle the APK with a "downloader" or a "modded version". If the tablets belong to the school, talk to whoever manages them first.

There's one more reason not to wait. Google is introducing [developer verification for Android](https://developer.android.com/developer-verification) and says it will roll out worldwide in 2027. Installing apps from outside a store will still be possible, but unverified developers will mean extra steps.

## Scratch on a computer

Scratch supports WeDo 2.0 through a built-in extension, so you don't need the LEGO app at all. On my PC this pair works brilliantly.

1. Install [Scratch Link](https://scratch.mit.edu/download/scratch-link) and start it. It has to stay open for as long as you use the hub.
2. Open the [Scratch editor](https://scratch.mit.edu/projects/editor/).
3. Click "Add Extension" in the bottom left corner and choose LEGO Education WeDo 2.0.
4. Press the green button on the hub and pick it from the list.

Test the connection on something fun. This script is for a car: it starts slowly, speeds up and stops.

{% capture sb %}
when flag clicked
set light color to (50)
set [motor v] power to (30)
turn [motor v] on
wait (1) seconds
set [motor v] power to (100)
wait (2) seconds
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="The car starts slowly, speeds up and stops" %}

No hub in the list? Go through these [six Bluetooth checks](https://sivochka.com/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Building instructions, because Scratch has none

Scratch runs the robot but doesn't tell you how to build one. That's why I made the [LEGO WeDo 2.0 catalog](https://sivochka.com/lego-catalog/en/) with 582 building guides. Scrolling through PDFs one by one is confusing, and kids don't enjoy building a model I picked for them. Let them look at the pictures and choose.

The model my students have built most is the Batmobile. It's fairly simple, and everyone recognizes it at once. Try the [Batmobile with Wings](https://sivochka.com/lego-catalog/en/m/betmobil-z-krylamy/): it has a hub and a motor, so the script above will work. In winter, [Christmas trees](https://sivochka.com/blog/lego-wedo-2-0-christmas-models/) are a hit.

## What really needs looking after

The tiniest parts suffer most: they get lost and they break. Count them now, before the kits go out to the group, and keep them separate.

Then take one tablet or laptop, one hub and one motor. If the motor turns, it's too early to write off the rest of the kits.

When a child wants more than a motor can do, see how my [Scratch lessons](https://sivochka.com/tutoring/scratch/) work.
