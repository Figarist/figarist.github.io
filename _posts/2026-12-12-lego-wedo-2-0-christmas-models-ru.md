---
layout: "post"
title: "Новогодние модели LEGO WeDo 2.0: 10 схем сборки (PDF)"
description: "10 новогодних моделей LEGO WeDo 2.0 в PDF: Санта, олени, паровоз и ёлка. Плюс Jingle Bells в Scratch, чтобы модель двигалась под музыку."
last_modified_at: null
date: "2026-12-12 13:00:00 +0200"
lang: "ru"
page_id: "lego-wedo-2-0-christmas-models"
permalink: "/blog/lego-wedo-2-0-christmas-models/"
excerpt: "Санта, олени, новогодний паровоз и ёлка: 10 бесплатных схем LEGO WeDo 2.0 в PDF и простая программа Jingle Bells в Scratch для праздничного урока."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-christmas-models-ru.webp"
image_alt: "Новогодние модели LEGO WeDo 2.0: 10 бесплатных схем сборки"
focus_keyword: "новогодние модели lego wedo 2.0"
seo_title: "Новогодние модели LEGO WeDo 2.0: 10 бесплатных схем PDF"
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

В декабре на кружке робототехники почти всегда звучит одна просьба: «А можно собрать что-то новогоднее?» Для этого в каталоге есть отдельная категория: **новогодние модели LEGO WeDo 2.0**, 10 схем сборки в PDF, бесплатно и без регистрации.

## Новогодние модели LEGO WeDo 2.0 в каталоге

В категории [«Новогодние»](https://sivochka.com/lego-catalog/ru/c/novorichni/) собрано 10 праздничных моделей для базового набора LEGO Education WeDo 2.0 (45300). Ещё две схемы новогодней ёлки лежат в разделе «Новые инструкции», так что всего получается три разные ёлки.

| Тема | Модели |
|---|---|
| Санта | Санта-Клаус, Санта-лыжник, Летающий Санта |
| Олени | Олень Рудольф, Олень Свен |
| Транспорт | Новогодний экспресс, Новогодний паровоз, Тележка Санты |
| Праздник | Новогодняя ёлка, Фабрика Санты |

Каждая карточка открывает PDF-инструкцию из Google Drive прямо в браузере: на ноутбуке, планшете или телефоне. Галочка у собранной модели запоминает её в браузере, а Колесо Инструкций выручит, когда группа не может выбрать, что строить дальше.

Одно ограничение: сами PDF хранятся на Google Drive, поэтому для них нужен интернет. Офлайн открывается только сам каталог со списком моделей.

## Jingle Bells в Scratch: новогодний паровоз под музыку

У хаба WeDo 2.0 нет динамика, поэтому мелодию играет компьютер, а модель в это время двигается. В Scratch 3 для этого есть два официальных расширения: **LEGO Education WeDo 2.0** (мотор и датчики) и **Музыка** (ноты и инструменты). На компьютере для связи с хабом нужна программа Scratch Link.

Самый простой сценарий для паровоза или экспресса: ребёнок подносит руку к датчику расстояния, поезд едет, а Scratch играет Jingle Bells. Нужны два скрипта с одинаковым блоком-событием, потому что Scratch запускает их одновременно. Первый крутит мотор, второй играет первую половину припева:

{% capture sb %}
when distance [< v] (20)
turn [мотор v] on for (6) seconds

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
{% include py-scratch.html blocks=sb run=false caption="Скрипт для мотора и первая половина припева Jingle Bells" %}

Чтобы припев звучал до конца, добавьте под последним блоком вторую половину:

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
{% include py-scratch.html blocks=sb run=false caption="Вторая половина припева: эти блоки добавляются под последнюю ноту" %}

Здесь 60 означает «до», 62 «ре», 64 «ми», 65 «фа», 67 «соль». Мелодия Jingle Bells написана в XIX веке и давно находится в общественном достоянии, так что её можно свободно использовать на уроке. Для Рудольфа или Свена тот же приём работает с датчиком наклона: наклонили модель, и заиграла музыка.

## Что собрать дальше

Когда новогодние модели готовы, в [каталоге LEGO WeDo 2.0](https://sivochka.com/lego-catalog/ru/) остаётся ещё 587 схем в 26 категориях. Если ребёнку понравилось программировать модель в Scratch и хочется делать собственные игры и анимации, следующий шаг — [индивидуальные занятия по Scratch онлайн](https://sivochka.com/ru/tutoring/scratch/).
