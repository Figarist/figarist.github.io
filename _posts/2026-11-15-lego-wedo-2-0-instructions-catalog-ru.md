---
layout: "post"
title: "Каталог LEGO WeDo 2.0: 582 схемы сборки роботов для уроков в быстром PWA"
description: "Бесплатный некоммерческий каталог LEGO WeDo 2.0: 582 инструкции в 26 категориях, Колесо инструкций, трекер прогресса учеников и работа офлайн."
last_modified_at: null
date: "2026-11-15 11:00:00 +0200"
lang: "ru"
page_id: "lego-wedo-2-0-instructions-catalog"
permalink: "/blog/lego-wedo-2-0-instructions-catalog/"
excerpt: "Как мы структурировали 582 схемы сборки LEGO WeDo 2.0 в быстрый офлайн-каталог без внешних зависимостей для преподавателей робототехники, школ и STEM-кружков."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "tools"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-instructions-catalog-ru.webp"
image_alt: "Каталог LEGO WeDo 2.0: 582 бесплатные схемы сборки"
focus_keyword: "lego wedo 2.0 инструкции"
seo_title: "Каталог LEGO WeDo 2.0: 582 бесплатные схемы сборки"
seo_type: "BlogPosting"
canonical_url: null
robots: null
noindex: null
sitemap: true
related_posts: null
featured: true
hidden: null
redirect_from: null
toc: true
published: true
fmContentType: "Post"
---

На занятиях по робототехнике с базовым набором **LEGO Education WeDo 2.0 (45300)** преподаватели нередко теряют драгоценные минуты урока на поиск нужного PDF среди разрозненных папок и закладок Google Drive. Ученикам же важно сразу увидеть понятный визуальный превью-каталог и без задержек приступить к сборке робота.

Чтобы сделать подготовку к урокам мгновенной, мы создали [открытый некоммерческий каталог инструкций LEGO WeDo 2.0](https://sivochka.com/lego-catalog/ru/), объединяющий **582 схемы сборки в 26 тематических категориях** внутри лёгкого браузерного PWA-приложения.

---

### Структура каталога для реальных уроков (26 категорий, 582 модели)

Вместо громоздких таблиц [каталог](https://sivochka.com/lego-catalog/ru/) группирует все 582 модели из `data_localized.js` по 26 удобным разделам:
* **Базовые модули**: официальные инструкции LEGO, [*Механизмы*](https://sivochka.com/lego-catalog/ru/c/mekhanizmy/), [*Роботы*](https://sivochka.com/lego-catalog/ru/c/roboty/) и раздел *Модели без смартхаба* для первых занятий по зубчатым и ременным передачам.
* **Популярные детские темы**: *Животные*, [*Динозавры*](https://sivochka.com/lego-catalog/ru/c/dynozavry/), *Насекомые*, *Птицы*, *Космос*, *Автомобили и спецтехника*, *Шагающие механизмы* и *Рисующие модели*.
* **4 языка без перезагрузки**: мгновенное переключение интерфейса и названий между украинским (`UK`), английским (`EN`), русским (`RU`) и польским (`PL`).

---

### Инженерные особенности: Vanilla JS + Friendly Arcade UI

* **Ноль внешних зависимостей и мгновенный поиск O(1)**: приложение написано на чистом Vanilla JavaScript (`app.js`, `store.js`, `translations.js`, `roulette.js`) с предвычисленным поисковым индексом и debounce `300 мс` — интерфейс плавно работает даже на школьных планшетах.
* **Колесо инструкций (Рулетка)**: когда ребёнок не может выбрать следующую модель, встроенная рулетка случайным образом подбирает робота по активным фильтрам.
* **Трекер «Я это собрал! ✅», оценки и Data Healing**: прогресс, избранное и достижения хранятся локально в `LocalStorage`, а функция `LegoStore.healData()` при запуске автоматически мигрирует устаревшие идентификаторы схем без потери отметок ученика.
* **Контрастность WCAG AAA и доступность**: единая дизайн-система [Friendly Arcade](https://github.com/Figarist/friendly-arcade) с высококонтрастными токенами (`--on-green`, `--on-yellow`), сенсорными кнопками от `44 px`, фокусной рамкой `3 px cyan` и поддержкой `prefers-reduced-motion`.
* **Офлайн App Shell и политика LEGO® Fair Play**: Service Worker (`sw.js`) кэширует оболочку веб-приложения, принципиально не кэшируя внешние PDF-файлы в Google Drive. Проект работает строго как некоммерческий образовательный справочник в соответствии с [правовой информацией и правилами LEGO® Fair Play](https://sivochka.com/lego-catalog/legal.html).

Открыть каталог инструкций прямо в браузере:  
👉 **[Перейти в каталог LEGO WeDo 2.0 (582 модели)](https://sivochka.com/lego-catalog/ru/)**

Другие бесплатные браузерные инструменты от Figarist:
* **[3D Кузница Чудес — процедурный 3D-генератор без поддержек для школьных принтеров](https://sivochka.com/3d-club-studio/ru/)**
* **[Тихий класс — умный Web Audio DSP шумомер и таймер тишины для урока](https://sivochka.com/bouncy/ru/)**
* **[OGCruncher — бесплатный онлайн биткрашер и оптимизатор звука для игр](https://sivochka.com/OGCruncher/ru/)**

Интересуют индивидуальные онлайн-уроки по программированию ([Scratch](https://sivochka.com/ru/tutoring/scratch/), [Unity и C#](https://sivochka.com/ru/tutoring/unity/), Python) или 3D-моделированию?  
👉 **[Узнать больше об индивидуальных занятиях с Игорем Сивочкой](https://sivochka.com/ru/tutoring/)**
