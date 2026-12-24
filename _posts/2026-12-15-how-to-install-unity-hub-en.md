---
layout: "post"
title: "How to Install Unity Hub and Unity 6 Without Wasting Gigabytes"
description: "Step by step: install Unity Hub and Unity 6 LTS, pick only the modules you need, check disk space and whether your PC can run it. For teens and parents."
last_modified_at: "2026-12-22 10:00:00 +0200"
date: "2026-12-15 10:00:00 +0200"
lang: "en"
page_id: "how-to-install-unity-hub"
permalink: "/blog/how-to-install-unity-hub/"
excerpt: "Your teen wants to make a first game, and the Unity installer offers a dozen modules that eat half the drive. This guide sets up Unity Hub and Unity 6 LTS with two modules."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "education"
author: "ihor"
image: "/assets/images/blog/cards/how-to-install-unity-hub-en.webp"
image_alt: "How to Install Unity Hub and Unity 6 Without Wasting Gigabytes"
focus_keyword: "how to install Unity Hub"
seo_title: "How to Install Unity Hub and Unity 6: Modules, Space, Steps"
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

A teenager decides to make a first game, downloads Unity, and the installer shows a long list of modules: Android, iOS, Linux, documentation, language packs. Tick them all and the system drive is full before the first scene exists. To install Unity Hub without that mess, you need three things: Unity Hub, one editor version marked LTS, and two modules. Everything else can wait until it is really needed.

![Which modules to pick when installing Unity: Visual Studio and WebGL yes; Android, iOS, docs and language packs no](/assets/images/blog/how-to-install-unity-hub/unity-modules-en.webp)

## Can your computer run Unity 6?

Unity 6.7 LTS runs on Windows 10 version 21H1 or newer (64-bit), Windows 11, macOS Ventura 13 or newer, and Ubuntu 24.04 or 26.04. Unity recommends at least 8 GB of RAM. The full list is in the [official system requirements](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements).

| System | Minimum for the Unity 6.7 editor | Notes |
|---|---|---|
| Windows | Windows 10 21H1 (x64) or Windows 11 | GPU with DirectX 10/11/12 or Vulkan |
| macOS | Ventura 13 or newer | Apple M1 or newer; Intel Mac support is marked deprecated |
| Linux | Ubuntu 24.04 or 26.04 | GNOME desktop |
| Chromebook, iPad, phone | Not supported | The editor needs a regular laptop or PC |

For a quick check of a specific laptop, try the [canirunUnity checker](https://sivochka.com/canirunUnity/): it shows whether the memory and graphics card are enough before you download anything.

## How much disk space Unity takes

The Unity 6.7 LTS editor on Windows takes about 9.2 GB once installed, or about 27 GB with the Android and WebGL modules. See the [Unity 6 install size by module](https://sivochka.com/canirunUnity/#unity-size). During installation it needs more, because the installer unpacks temporary files first. Even a small install does this: in one [test on the Unity forum](https://discussions.unity.com/t/unity-hub-feature-request-optimise-installation-of-editor/1690858) with Unity 6.2, disk use peaked at about 26 GB and settled at about 8.5 GB after the install finished.

![How much space Unity takes: about 8.5 GB after install and up to 26 GB at the install peak (Unity 6.2)](/assets/images/blog/how-to-install-unity-hub/unity-disk-en.webp)

The simple rule: free up about 30 GB for the editor alone, or about 50 GB if you add Android and WebGL. Every extra platform module and every second editor version adds a few more gigabytes. The package cache also grows over time, so keeping two or three Unity versions "just in case" on a 256 GB laptop soon becomes a problem.

## How to install Unity Hub step by step

Unity Hub is a manager app: you install editors and modules through it and open projects from it. The order ([Unity's guide](https://docs.unity.com/en-us/hub/add-editor)):

1. Download Unity Hub from the [official Unity page](https://unity.com/download) and sign in with a Unity account. The free Personal license is fine for learning; the Hub offers to activate it.
2. If the C: drive is small, change the install folder first: the **Settings** gear → **Installs** → **Installs location** ([Hub settings](https://docs.unity.com/en-us/hub/settings)).
3. Open **Installs** on the left and click **Install Editor**. The **Official releases** tab lists LTS versions with long-term support. Unity 6.7 LTS came out on December 9, 2026, with two years of support ([GameDev.net news](https://gamedev.net/news/7634-unity-67-released/)).
4. In the modules window keep **Microsoft Visual Studio Community** (Windows only) and **WebGL Build Support**, so the game can go online in a browser. Untick Android, iOS, Linux, macOS, documentation and language packs.
5. Click **Install** and follow the progress in Downloads.
6. Create a first project: Projects → New project → the Universal 2D or Universal 3D template.

If you need a module later, say Android for a phone game, add it without reinstalling: Installs → Manage → Manage modules ([adding modules](https://docs.unity.com/en-us/hub/add-modules)).

One more tip about versions. If a course or a teacher uses a specific Unity version, install that one. A project is tied to its editor version, and opening it in another one for no reason is asking for trouble.

Keep projects in a separate folder with a Latin-letter name, such as `D:\UnityProjects\FirstGame`. Avoid the desktop and folders synced by OneDrive or Google Drive: Unity constantly writes thousands of small files to the `Library` folder, and syncing only gets in the way.

## Code editor: Visual Studio, VS Code or Rider

Unity scripts are written in C#, and they need a separate code editor with autocompletion.

- **Windows:** Visual Studio Community installs together with Unity. In the Visual Studio installer, the Game development with Unity workload is enough.
- **Mac:** Microsoft [retired Visual Studio for Mac on August 31, 2024](https://learn.microsoft.com/en-us/lifecycle/announcements/visual-studio-mac-end-of-servicing). Use VS Code with the Unity extension or JetBrains Rider, which is free for non-commercial use.

Then tell Unity which editor to use: **Edit → Preferences → External Tools** on Windows or **Unity → Settings → External Tools** on a Mac, field **External Script Editor**.

To check that everything works, create a script called `InstallCheck.cs`, drag it onto Main Camera and press Play:

```csharp
using UnityEngine;

public class InstallCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("Unity is ready!");
        Debug.Log("System: " + SystemInfo.operatingSystem);
        Debug.Log("Graphics card: " + SystemInfo.graphicsDeviceName);
    }
}
```

Three lines in the Console tab with no red errors mean Unity, the C# compiler and the code editor work together.

## What to do if Unity won't install

| Problem | Likely cause | Fix |
|---|---|---|
| Installation stops halfway | The drive ran out of space | Free 30–50 GB or change Installs location |
| Scripts open in Notepad with no hints | No code editor selected | External Tools → pick an editor → Regenerate project files |
| The first project takes minutes to open | Unity builds the `Library` folder for the first time | Wait; later launches are faster |
| Unity 6 won't install on an old Mac | macOS older than Ventura 13 | Update macOS or use another Unity version |

## One habit that saves projects

Kids almost never make a backup on their own. It is a mass problem, and Unity is no exception: one failed experiment can break a scene that took a week. Once a week, zip the project folder without `Library` (Unity rebuilds it), or set up a Git repository with a Unity `.gitignore`.

If you would rather skip the fight with the installer and start building a game right away, see how the [Unity and C# lessons](https://sivochka.com/tutoring/unity/) work.
