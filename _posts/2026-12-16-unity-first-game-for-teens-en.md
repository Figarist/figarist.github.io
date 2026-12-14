---
layout: "post"
title: "Unity Tutorial for Teens: A First 2D Game in One Evening"
description: "A Unity tutorial for teens and their parents: check the PC, install Unity 6.7 LTS and build a 2D coin-collecting game in 2–3 hours."
last_modified_at: null
date: "2026-12-16 10:00:00 +0200"
lang: "en"
page_id: "unity-first-game-for-teens"
permalink: "/blog/unity-first-game-for-teens/"
excerpt: "A first evening in Unity for a teen: check the computer, install Unity 6.7 LTS, then build a player, coins and a score in 2–3 hours."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "csharp"
  - "gamedev"
  - "education"
  - "coding"
author: "ihor"
image: "/assets/images/blog/cards/unity-first-game-for-teens-en.webp"
image_alt: "Post cover: Unity tutorial for teens, a first game in one evening"
focus_keyword: "unity tutorial for teens"
seo_title: "Unity Tutorial for Teens: First 2D Game in One Evening"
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

A Unity tutorial for teens works best when it starts with a small game you can finish in one evening: a square runs around the screen, picks up coins, and the score goes up in the console. Below is a plan for 2–3 hours. A parent can sit through it with their teen, or hand it over and check the result with the table at the end.

![Diagram of the first game: a square player, yellow coins and the score in the Console window](/assets/images/blog/unity-first-game-for-teens/first-game-scene-en.webp)

I never finished a single course myself, except one on Java for Android. I picked up each topic separately, at my own pace, inside a real project. So there is no theory up front here either: just the code editor and what it does on screen.

## Check the computer first

Unity 6 runs on Windows 10 (version 21H1 or newer) and Windows 11, and on macOS Ventura 13 or newer. On a Mac it needs an Apple M1 chip or newer. The official docs recommend at least 8 GB of RAM and note that the editor reads and writes a lot of small files when it builds, so a fast drive such as an SSD saves real time ([Unity system requirements](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)).

If you don't want to dig through graphics cards and OS versions by hand, open [Can I Run Unity](https://sivochka.com/canirunUnity/). A browser test tells you in a few seconds whether the computer can handle the editor.

Pick a version marked LTS. Unity 6.7 LTS came out on December 9, 2026. It is the last release of the Unity 6 family, and Unity promises two years of fixes for it ([Unity announcement](https://unity.com/blog/unity-6.7-lts-is-now-available)). That is plenty for a first game.

## Step 1. Unity Hub and an empty 2D project

1. Download Unity Hub from unity.com and create a free account.
2. On the Installs tab, click Install Editor and choose Unity 6.7 LTS. A first game needs none of the extra modules, so you can untick them and save a few gigabytes.
3. On the Projects tab, click New project, choose the Universal 2D template, give the project a Latin-letter name such as `FirstGame`, and click Create project.

The first launch takes a few minutes. That is normal: Unity is preparing files.

## Step 2. A player that moves

In the Hierarchy window, right-click and choose 2D Object, then Sprites, then Square. Rename the square to `Player`. In the Inspector:

- click Add Component and add `Rigidbody 2D`, set Gravity Scale to 0 and, under Constraints, tick Freeze Rotation Z;
- add a `Box Collider 2D`.

Now right-click in the Project window, choose Create, then Scripting, then MonoBehaviour Script, and name the file `PlayerMove`. The file name has to match the class name in the code, or Unity won't attach the script. Open the file and replace everything in it:

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerMove : MonoBehaviour
{
    public float speed = 5f;
    public int coins = 0;
    private Rigidbody2D body;

    void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        Keyboard keyboard = Keyboard.current;
        if (keyboard == null) return;

        Vector2 direction = Vector2.zero;
        if (keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed) direction.x -= 1f;
        if (keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed) direction.x += 1f;
        if (keyboard.sKey.isPressed || keyboard.downArrowKey.isPressed) direction.y -= 1f;
        if (keyboard.wKey.isPressed || keyboard.upArrowKey.isPressed) direction.y += 1f;

        body.linearVelocity = direction.normalized * speed;
    }
}
```

Save the file and drag the script onto `Player`. Press Play at the top of the editor: the square should move with WASD and the arrow keys. The `coins` line does nothing yet. The coins will need it.

This code uses the new Input System, because new Unity 6 projects come with it installed. Code from older video lessons, `Input.GetAxis("Horizontal")`, throws a red `InvalidOperationException` in the console when the project has only the new system turned on. Teens often decide that "everything is broken", when they just followed a lesson made for another version.

## Step 3. Coins and a score

Create another Square, name it `Coin`, set its Scale to 0.5 and make it yellow in the Sprite Renderer component. Add a `Circle Collider 2D` and tick Is Trigger on it. Then create a `Coin` script the same way:

```csharp
using UnityEngine;

public class Coin : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D other)
    {
        PlayerMove player = other.GetComponent<PlayerMove>();
        if (player != null)
        {
            player.coins++;
            Debug.Log("Coins: " + player.coins);
            Destroy(gameObject);
        }
    }
}
```

The coin looks for a `PlayerMove` script on whatever touched it. If it finds one, it gives the player a point and disappears. Drag the script onto the coin, duplicate it a few times (Ctrl+D, or Cmd+D on a Mac) and spread the copies around the scene. Press Play, collect the coins and watch the Console window: the score goes up.

## Unity tutorial for teens: where they get stuck

Most stops on the first evening are the same, and each has a short cause:

![Four common stops on a first evening in Unity and how to fix each one](/assets/images/blog/unity-first-game-for-teens/where-teens-get-stuck-en.webp)

| What your teen sees | Why | What to do |
|---|---|---|
| The script won't attach to the object | File name and class name differ | Rename the file or the class so they match |
| A red error about Input | Code from an old lesson | Use the code from step 2 |
| The coin doesn't disappear | Is Trigger is off on the coin, or the player has no Rigidbody 2D | Check the coin's collider and the player's components |
| The square falls down | Gravity Scale isn't 0 | Set it to 0 in Rigidbody 2D |

When a kid gets stuck, I split the task into small steps and go through them one at a time. Same here: if the coins don't work, first make sure the player simply moves, and only then look for the problem in the coins.

## Save the project tonight, not later

Unity saves the scene only when you press Ctrl+S (Cmd+S on a Mac), and scripts are saved separately in the code editor. Kids almost never make backups on their own, and that goes for everything: Scratch, Unity, Python, Blender. It is a very common problem. At the end of the evening, close Unity and copy the project folder to a USB stick or to cloud storage.

## What parents can check after the first evening

| Check | What "done" looks like |
|---|---|
| Unity opens without errors | The project starts, no red lines in the Console |
| The player moves | The square follows WASD and the arrow keys |
| Coins get collected | They disappear and the score in the Console goes up |
| Your teen can explain the code | They can point to the speed and to where a point is added |

If all four are there, the next evening can go to a timer, an on-screen score with TextMeshPro, or a simple enemy. I wrote about how Unity learning looks without slides, on a real project, in the post on [Unity and C# mentoring for kids](https://sivochka.com/blog/unity-csharp-mentoring-for-kids/). And if you want to move faster toward your teen's own game, see how [one-to-one Unity and C# lessons](https://sivochka.com/tutoring/unity/) work.
