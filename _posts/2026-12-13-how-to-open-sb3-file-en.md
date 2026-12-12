---
layout: "post"
title: "How to Open an .sb3 File: Scratch Online, Offline and on a Tablet"
description: "An .sb3 file is a Scratch 3 project. How to open it in the browser, in the offline Scratch app, on a tablet, and how to read its scripts as Python code."
last_modified_at: null
date: "2026-12-13 10:00:00 +0200"
lang: "en"
page_id: "how-to-open-sb3-file"
permalink: "/blog/how-to-open-sb3-file/"
excerpt: "Your child brought a game home from school and there is a strange .sb3 file on the computer. It is a Scratch 3 project, and it opens in a minute: here are 4 ways."
category: "education"
categories:
  - "education"
tags:
  - "scratch"
  - "education"
  - "tools"
author: "ihor"
image: "/assets/images/blog/cards/how-to-open-sb3-file-en.webp"
image_alt: "How to open an .sb3 file: 4 ways for a Scratch project"
focus_keyword: "how to open sb3 file"
seo_title: "How to Open an .sb3 File: 4 Ways for a Scratch Project"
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

Your child sent a game from school, a teacher dropped homework into a chat, and now there is a file ending in `.sb3` that nothing on the computer wants to open. How do you open an .sb3 file? It is a Scratch 3 project, and it opens in about a minute: in the browser, in the free Scratch app, or in a tool that shows the scripts as text.

![Four ways to open an .sb3 file: browser, Scratch app, tablet and pyScratch](/assets/images/blog/how-to-open-sb3-file/sb3-four-ways-en.webp)

## What an .sb3 file is and what is inside

An `.sb3` is an ordinary ZIP archive with its own extension ([format description on FileInfo](https://fileinfo.com/extension/sb3)). Inside there is a `project.json` file with the scripts, variables and names, and next to it the sprite costumes and sounds as separate files. That is why Windows does not know what to do with it: no default program is assigned to this kind of archive.

![What is inside an .sb3 file: project.json, costumes and sounds in one ZIP archive](/assets/images/blog/how-to-open-sb3-file/sb3-inside-en.webp)

Older Scratch 2 projects end in `.sb2`, and even older ones in `.sb`. Today's Scratch editor opens those too.

## Way 1. The Scratch editor in a browser

The simplest route. It works on Windows, macOS, Linux and Chromebooks:

1. Open the [Scratch editor](https://scratch.mit.edu/projects/editor/). You do not need to sign in.
2. In the File menu, choose "Load from your computer".
3. Pick the `.sb3` file. If Scratch asks "Replace contents of the current project?", say yes.

After you make changes, save the project back to the computer with File → Save to your computer. Without an account there is no online copy, so the file on your disk is your game.

## Way 2. The Scratch app without internet

If the connection is unstable or there is none, install the [offline Scratch editor](https://scratch.mit.edu/download). It is free and available for Windows, macOS, ChromeOS and Android tablets. The file opens the same way, through the File menu.

The offline editor also helps when the Scratch website will not save a project. In my lessons we simply save the game as `.sb3` in that case, so at least everything is kept. I described the steps in [Scratch project won't save](https://sivochka.com/blog/scratch-project-wont-save/).

## Way 3. On a tablet or phone

There is no separate Scratch app for iPad (ScratchJr is a different program for younger kids), but the editor works in the browser: open the website, tap File and pick the `.sb3` from the Files app. On an Android tablet you can use either the browser or the app.

A phone is awkward for Scratch: the blocks are tiny and the stage is small. Better to save the file on the phone and open it later on a computer or tablet.

## Way 4. Read the .sb3 scripts as Python code

Sometimes you do not need to open the project in Scratch at all, you just want to see what is written in it. For example, when a child is moving to Python and wants to see their own game as text. That is why I made [pyScratch](https://sivochka.com/pyScratch/en/). Drag the `.sb3` onto the page, choose a sprite, and the scripts appear as Python-style code next to the same Scratch blocks. The Inspector (.sb3) tab also shows how many sprites and sounds the project has and which file is the heaviest.

Here is what that looks like for a tiny clicker game, the kind children often build in their first lessons. On the left are the scripts as text, on the right the same Scratch blocks. Press "Run on the stage" and click the sprite: on the tenth click it says "You win!".

{% capture py %}
@when_flag_clicked
def main():
    score = 0
    goto(0, 0)
    say("Click me!", 2)

@when_this_sprite_clicked
def on_sprite_clicked():
    score += 1
    change_size(10)
    wait(0.1)
    change_size(-10)
    if score == 10:
        say("You win!", 2)
{% endcapture %}
{% capture sb %}
when flag clicked
set [score v] to (0)
go to x: (0) y: (0)
say [Click me!] for (2) seconds

when this sprite clicked
change [score v] by (1)
change size by (10)
wait (0.1) seconds
change size by (-10)
if <(score) = (10)> then
  say [You win!] for (2) seconds
end
{% endcapture %}
{% include py-scratch.html python=py blocks=sb %}

![The Inspector (.sb3) tab in pyScratch: sprites, sounds, project.json size and the list of project files](/assets/images/blog/pyscratch-inspector.webp)

There has always been a gap between Scratch and Python, and pyScratch is meant to be the friendliest step across it. To be honest about its limits: it is still in test mode and does not reproduce Scratch one to one. The file is processed in your browser and is not uploaded anywhere, but keep the original `.sb3` separately anyway.

## Why an .sb3 file will not open

| What happens | Likely cause | What to do |
|---|---|---|
| Windows asks you to choose a program | Double-clicking the file | Open it through the File menu in Scratch |
| Scratch says the project could not be loaded | The file is damaged or did not finish downloading | Ask for the file again, inside a ZIP |
| The name ends in `.sb3.zip` or `.zip` | A messenger or email changed the extension | Rename it back to `.sb3` |
| The project opens but sounds or costumes are missing | Files inside are too large | Check the sizes in the pyScratch inspector |

## One habit that keeps projects safe

Kids almost never keep a local copy unless someone reminds them. It is a very common problem, and not only in Scratch. At the end of every session, save the game as `.sb3` and put the file in the same folder every time. If your child has outgrown blocks and asks what comes next, see how the [Scratch and moving-to-Python lessons](https://sivochka.com/tutoring/scratch/) work.
