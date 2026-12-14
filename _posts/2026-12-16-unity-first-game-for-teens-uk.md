---
layout: "post"
title: "Unity для підлітка: перша гра за один вечір, план для батьків"
description: "Unity для підлітка без платного курсу: що перевірити на ПК, як поставити Unity 6.7 LTS і зробити 2D-гру з монетками за 2–3 години."
last_modified_at: null
date: "2026-12-16 10:00:00 +0200"
lang: "uk"
page_id: "unity-first-game-for-teens"
permalink: "/blog/unity-first-game-for-teens/"
excerpt: "План першого вечора в Unity для підлітка: перевірка комп'ютера, Unity 6.7 LTS, гравець, монетки і рахунок за 2–3 години."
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
image: "/assets/images/blog/cards/unity-first-game-for-teens-uk.webp"
image_alt: "Обкладинка поста: Unity для підлітка, перша гра за один вечір"
focus_keyword: "unity для підлітка"
seo_title: "Unity для підлітка: перша 2D-гра за вечір"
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

Unity для підлітка найкраще починається з маленької гри, яку можна зробити за один вечір: квадратик бігає по екрану й збирає монетки, а в консолі росте рахунок. Нижче план на 2–3 години. Його можна пройти разом із дитиною або дати підлітку й потім перевірити за таблицею наприкінці.

![Схема першої гри: квадрат-гравець, жовті монетки і рахунок у вікні Console](/assets/images/blog/unity-first-game-for-teens/first-game-scene-uk.webp)

Я сам не закінчив жодного курсу, крім Java Android. Кожну тему брав окремо, у своєму темпі, всередині реального проєкту. Тому й тут ніякої теорії наперед: тільки редактор коду і результат на екрані.

## Що перевірити на комп'ютері перед стартом

Unity 6 працює на Windows 10 (версія 21H1 або новіша) і Windows 11, а також на macOS Ventura 13 і новіших. На Mac потрібен процесор Apple M1 або новіший. Офіційна документація радить щонайменше 8 ГБ оперативної пам'яті і пише, що під час збирання гри редактор читає й записує дуже багато дрібних файлів, тож швидкий диск, наприклад SSD, помітно економить час ([системні вимоги Unity](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)).

Щоб не розбиратися у відеокартах і версіях вручну, відкрийте [Can I Run Unity](https://sivochka.com/canirunUnity/uk/). Тест у браузері за кілька секунд покаже, чи потягне комп'ютер редактор.

Версію беріть з позначкою LTS. 9 грудня 2026 року вийшла Unity 6.7 LTS, остання версія родини Unity 6, і Unity обіцяє для неї два роки виправлень ([анонс Unity](https://unity.com/blog/unity-6.7-lts-is-now-available)). Для першої гри цього вистачить надовго.

## Крок 1. Unity Hub і порожній 2D-проєкт

1. Завантажте Unity Hub з unity.com і створіть безкоштовний обліковий запис.
2. У вкладці Installs натисніть Install Editor і виберіть Unity 6.7 LTS. Додаткові модулі для першої гри не потрібні, тож галочки можна зняти й зберегти кілька гігабайтів.
3. У вкладці Projects натисніть New project, виберіть шаблон Universal 2D, дайте проєкту назву латиницею, наприклад `FirstGame`, і натисніть Create project.

Перше відкриття проєкту триває кілька хвилин. Це нормально, Unity в цей час готує файли.

## Крок 2. Гравець, який рухається

У вікні Hierarchy клацніть правою кнопкою миші, виберіть 2D Object, потім Sprites і Square. Перейменуйте квадрат на `Player`. У вікні Inspector:

- натисніть Add Component і додайте `Rigidbody 2D`, поставте Gravity Scale = 0 і в розділі Constraints увімкніть Freeze Rotation Z;
- додайте `Box Collider 2D`.

Тепер у вікні Project клацніть правою кнопкою, виберіть Create, потім Scripting і MonoBehaviour Script, і назвіть файл `PlayerMove`. Назва файлу має збігатися з назвою класу в коді, інакше Unity не прикріпить скрипт. Відкрийте файл і замініть увесь текст:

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

Збережіть файл і перетягніть скрипт на `Player`. Натисніть Play угорі редактора: квадрат має бігати на WASD і стрілках. Рядок `coins` поки нічого не робить, він знадобиться для монеток.

Тут використано нову систему вводу (Input System), бо в нових проєктах Unity 6 вона встановлена одразу. Код зі старих відеоуроків, `Input.GetAxis("Horizontal")`, у проєкті, де увімкнена тільки нова система, дає червону помилку `InvalidOperationException` у консолі. Через це підлітки часто думають, що «все зламалося», хоча просто взяли урок під іншу версію.

## Крок 3. Монетки і рахунок

Створіть ще один Square, назвіть його `Coin`, зменште через Scale до 0.5 і пофарбуйте в жовтий у компоненті Sprite Renderer. Додайте `Circle Collider 2D` і увімкніть у ньому Is Trigger. Потім так само створіть скрипт `Coin`:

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
            Debug.Log("Монеток: " + player.coins);
            Destroy(gameObject);
        }
    }
}
```

Монетка шукає на тому, хто її торкнувся, скрипт `PlayerMove`. Якщо знаходить, додає одне очко гравцю і зникає. Перетягніть скрипт на монетку, скопіюйте її кілька разів (Ctrl+D, на Mac Cmd+D) і розставте по сцені. Натисніть Play, зберіть монетки й подивіться у вікно Console: там росте рахунок.

## Unity для підлітка: де застрягають найчастіше

Більшість зупинок на першому вечорі однакові, і кожна має коротку причину:

![Чотири типові зупинки на першому вечорі в Unity і що з ними робити](/assets/images/blog/unity-first-game-for-teens/where-teens-get-stuck-uk.webp)

| Що бачить дитина | Чому так | Що зробити |
|---|---|---|
| Скрипт не додається до об'єкта | Назва файлу і класу різні | Перейменувати файл або клас, щоб збігалися |
| Червона помилка про Input | Код зі старого уроку | Взяти код із кроку 2 |
| Монетка не зникає | На монетці вимкнено Is Trigger або на гравці немає Rigidbody 2D | Перевірити галочку на колайдері монетки і компоненти гравця |
| Квадрат падає вниз | Gravity Scale не 0 | Поставити 0 у Rigidbody 2D |

Коли дитина застрягла, я розбиваю завдання на дрібні кроки й проходжу кожен окремо. Тут так само: якщо монетки не працюють, спершу переконайтеся, що гравець просто рухається, і тільки потім шукайте помилку в монетках.

## Збережіть проєкт сьогодні, а не потім

Unity зберігає сцену тільки після Ctrl+S (на Mac Cmd+S), а скрипти зберігаються окремо в редакторі коду. Діти майже ніколи не роблять резервну копію самі, і це стосується всього: Scratch, Unity, Python, Blender. Це масова проблема. Наприкінці вечора закрийте Unity і скопіюйте теку проєкту на флешку або в хмару.

## Що перевірити батькам після першого вечора

| Перевірка | Як виглядає «готово» |
|---|---|
| Unity відкривається без помилок | Проєкт стартує, у Console немає червоних рядків |
| Гравець рухається | Квадрат слухається WASD і стрілок |
| Монетки збираються | Зникають, у Console росте рахунок |
| Дитина пояснює свій код | Може показати, де швидкість і де додається очко |

Якщо всі чотири пункти є, наступний вечір можна присвятити таймеру, рахунку на екрані через TextMeshPro або простому ворогу. Як виглядає навчання Unity без слайдів, на власному проєкті, я розповідав у пості про [менторство з Unity і C# для дітей](https://sivochka.com/uk/blog/unity-csharp-mentoring-for-kids/). А якщо хочеться рухатися швидше й одразу до власної гри, подивіться, як проходять [індивідуальні заняття з Unity та C#](https://sivochka.com/uk/tutoring/unity/).
