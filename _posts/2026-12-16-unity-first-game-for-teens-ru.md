---
layout: "post"
title: "Unity для подростка: первая игра за один вечер, план для родителей"
description: "Unity для подростка без платного курса: что проверить на ПК, как поставить Unity 6.7 LTS и сделать 2D-игру с монетками за 2–3 часа."
last_modified_at: null
date: "2026-12-16 10:00:00 +0200"
lang: "ru"
page_id: "unity-first-game-for-teens"
permalink: "/blog/unity-first-game-for-teens/"
excerpt: "План первого вечера в Unity для подростка: проверка компьютера, Unity 6.7 LTS, игрок, монетки и счёт за 2–3 часа."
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
image: "/assets/images/blog/cards/unity-first-game-for-teens-ru.webp"
image_alt: "Обложка поста: Unity для подростка, первая игра за один вечер"
focus_keyword: "unity для подростка"
seo_title: "Unity для подростка: первая 2D-игра за вечер"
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

Unity для подростка лучше всего начинать с маленькой игры, которую можно сделать за один вечер: квадратик бегает по экрану и собирает монетки, а в консоли растёт счёт. Ниже план на 2–3 часа. Его можно пройти вместе с ребёнком или дать подростку, а потом проверить результат по таблице в конце.

![Схема первой игры: квадрат-игрок, жёлтые монетки и счёт в окне Console](/assets/images/blog/unity-first-game-for-teens/first-game-scene-ru.webp)

Я сам не закончил ни одного курса, кроме Java Android. Каждую тему брал отдельно, в своём темпе, внутри настоящего проекта. Поэтому и здесь никакой теории заранее: только редактор кода и результат на экране.

## Что проверить на компьютере перед стартом

Unity 6 работает на Windows 10 (версия 21H1 или новее) и Windows 11, а также на macOS Ventura 13 и новее. На Mac нужен процессор Apple M1 или новее. Официальная документация советует минимум 8 ГБ оперативной памяти и пишет, что при сборке игры редактор читает и записывает очень много мелких файлов, поэтому быстрый диск, например SSD, заметно экономит время ([системные требования Unity](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)).

Чтобы не разбираться в видеокартах и версиях вручную, откройте [Can I Run Unity](https://sivochka.com/canirunUnity/ru/). Тест в браузере за несколько секунд покажет, потянет ли компьютер редактор.

Версию берите с пометкой LTS. 9 декабря 2026 года вышла Unity 6.7 LTS, последняя версия семейства Unity 6, и Unity обещает для неё два года исправлений ([анонс Unity](https://unity.com/blog/unity-6.7-lts-is-now-available)). Для первой игры этого хватит надолго.

## Шаг 1. Unity Hub и пустой 2D-проект

1. Скачайте Unity Hub с unity.com и создайте бесплатный аккаунт.
2. Во вкладке Installs нажмите Install Editor и выберите Unity 6.7 LTS. Дополнительные модули для первой игры не нужны, так что галочки можно снять и сэкономить несколько гигабайт.
3. Во вкладке Projects нажмите New project, выберите шаблон Universal 2D, назовите проект латиницей, например `FirstGame`, и нажмите Create project.

Первое открытие проекта занимает несколько минут. Это нормально, Unity в это время готовит файлы.

## Шаг 2. Игрок, который двигается

В окне Hierarchy нажмите правой кнопкой мыши, выберите 2D Object, затем Sprites и Square. Переименуйте квадрат в `Player`. В окне Inspector:

- нажмите Add Component и добавьте `Rigidbody 2D`, поставьте Gravity Scale = 0 и в разделе Constraints включите Freeze Rotation Z;
- добавьте `Box Collider 2D`.

Теперь в окне Project нажмите правой кнопкой, выберите Create, затем Scripting и MonoBehaviour Script, и назовите файл `PlayerMove`. Имя файла должно совпадать с именем класса в коде, иначе Unity не прикрепит скрипт. Откройте файл и замените весь текст:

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

Сохраните файл и перетащите скрипт на `Player`. Нажмите Play вверху редактора: квадрат должен бегать на WASD и стрелках. Строка `coins` пока ничего не делает, она понадобится для монеток.

Здесь используется новая система ввода (Input System), потому что в новых проектах Unity 6 она установлена сразу. Код из старых видеоуроков, `Input.GetAxis("Horizontal")`, в проекте, где включена только новая система, даёт красную ошибку `InvalidOperationException` в консоли. Из-за этого подростки часто думают, что «всё сломалось», хотя просто взяли урок под другую версию.

## Шаг 3. Монетки и счёт

Создайте ещё один Square, назовите его `Coin`, уменьшите через Scale до 0.5 и покрасьте в жёлтый в компоненте Sprite Renderer. Добавьте `Circle Collider 2D` и включите в нём Is Trigger. Потом так же создайте скрипт `Coin`:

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
            Debug.Log("Монет: " + player.coins);
            Destroy(gameObject);
        }
    }
}
```

Монетка ищет скрипт `PlayerMove` на том, кто её коснулся. Если находит, добавляет игроку одно очко и исчезает. Перетащите скрипт на монетку, скопируйте её несколько раз (Ctrl+D, на Mac Cmd+D) и расставьте по сцене. Нажмите Play, соберите монетки и посмотрите в окно Console: там растёт счёт.

## Unity для подростка: где застревают чаще всего

Большинство остановок в первый вечер одинаковые, и у каждой короткая причина:

![Четыре типичные остановки в первый вечер в Unity и что с ними делать](/assets/images/blog/unity-first-game-for-teens/where-teens-get-stuck-ru.webp)

| Что видит ребёнок | Почему так | Что сделать |
|---|---|---|
| Скрипт не добавляется к объекту | Имя файла и класса разные | Переименовать файл или класс, чтобы совпадали |
| Красная ошибка про Input | Код из старого урока | Взять код из шага 2 |
| Монетка не исчезает | На монетке выключен Is Trigger или на игроке нет Rigidbody 2D | Проверить галочку на коллайдере монетки и компоненты игрока |
| Квадрат падает вниз | Gravity Scale не 0 | Поставить 0 в Rigidbody 2D |

Когда ребёнок застрял, я разбиваю задачу на мелкие шаги и прохожу каждый отдельно. Здесь так же: если монетки не работают, сначала убедитесь, что игрок просто двигается, и только потом ищите ошибку в монетках.

## Сохраните проект сегодня, а не потом

Unity сохраняет сцену только после Ctrl+S (на Mac Cmd+S), а скрипты сохраняются отдельно в редакторе кода. Дети почти никогда не делают резервную копию сами, и это касается всего: Scratch, Unity, Python, Blender. Это массовая проблема. В конце вечера закройте Unity и скопируйте папку проекта на флешку или в облако.

## Что проверить родителям после первого вечера

| Проверка | Как выглядит «готово» |
|---|---|
| Unity открывается без ошибок | Проект запускается, в Console нет красных строк |
| Игрок двигается | Квадрат слушается WASD и стрелок |
| Монетки собираются | Исчезают, в Console растёт счёт |
| Ребёнок объясняет свой код | Может показать, где скорость и где добавляется очко |

Если все четыре пункта есть, следующий вечер можно посвятить таймеру, счёту на экране через TextMeshPro или простому врагу. Как выглядит обучение Unity без слайдов, на собственном проекте, я рассказывал в посте про [менторство по Unity и C# для детей](https://sivochka.com/ru/blog/unity-csharp-mentoring-for-kids/). А если хочется двигаться быстрее и сразу к своей игре, посмотрите, как проходят [индивидуальные занятия по Unity и C#](https://sivochka.com/ru/tutoring/unity/).
