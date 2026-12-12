---
layout: "post"
title: "Новорічні моделі LEGO WeDo 2.0: 10 схем збірки (PDF)"
description: "10 новорічних моделей LEGO WeDo 2.0 у PDF: Санта, олені, паровоз і ялинка. Плюс Jingle Bells у Scratch, щоб модель рухалася під музику."
last_modified_at: null
date: "2026-12-12 13:00:00 +0200"
lang: "uk"
page_id: "lego-wedo-2-0-christmas-models"
permalink: "/blog/lego-wedo-2-0-christmas-models/"
excerpt: "Санта, олені, новорічний паровоз і ялинка: 10 безкоштовних схем LEGO WeDo 2.0 у PDF і проста програма Jingle Bells у Scratch для святкового уроку."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-christmas-models-uk.webp"
image_alt: "Новорічні моделі LEGO WeDo 2.0: 10 безкоштовних схем збірки"
focus_keyword: "новорічні моделі lego wedo 2.0"
seo_title: "Новорічні моделі LEGO WeDo 2.0: 10 безкоштовних схем PDF"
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

У грудні на гуртку робототехніки майже завжди чути одне прохання: «А можна зібрати щось новорічне?» Для цього в каталозі є окрема категорія: **новорічні моделі LEGO WeDo 2.0**, 10 схем збірки у PDF, безкоштовно і без реєстрації.

## Новорічні моделі LEGO WeDo 2.0 у каталозі

У категорії [«Новорічні»](https://sivochka.com/lego-catalog/c/novorichni/) зібрано 10 святкових моделей для базового набору LEGO Education WeDo 2.0 (45300). Ще дві схеми новорічної ялинки лежать у розділі «Нові інструкції», тож разом виходить три різні ялинки.

| Тема | Моделі |
|---|---|
| Санта | Санта-Клаус, Лижник Санта, Літаючий Санта |
| Олені | Олень Рудольф, Олень Свен |
| Транспорт | Новорічний експрес, Новорічний паровоз, Візок Санти |
| Свято | Новорічна ялинка, Фабрика Санти |

Кожна картка відкриває PDF-інструкцію з Google Drive у браузері: на ноутбуці, планшеті чи телефоні. Галочка біля зібраної моделі запам'ятовує її прямо в браузері, а Колесо інструкцій допоможе, коли група не може обрати, що будувати наступним.

Одне обмеження: самі PDF зберігаються на Google Drive, тому для них потрібен інтернет. Офлайн відкривається лише сам каталог зі списком моделей.

## Jingle Bells у Scratch: новорічний паровоз під музику

Хаб WeDo 2.0 не має динаміка, тому мелодію грає комп'ютер, а модель у цей час рухається. У Scratch 3 для цього є два офіційні розширення: **LEGO Education WeDo 2.0** (мотор і датчики) і **Музика** (ноти та інструменти). На комп'ютері для зв'язку з хабом потрібна програма Scratch Link.

Найпростіший сценарій для паровоза чи експреса: дитина підносить руку до датчика відстані, потяг їде, а Scratch грає Jingle Bells. Для цього потрібні два скрипти з однаковим блоком-подією, бо Scratch запускає їх одночасно. Перший крутить мотор, другий грає першу половину приспіву:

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
{% include py-scratch.html blocks=sb run=false caption="Скрипт для мотора і перша половина приспіву Jingle Bells" %}

Щоб приспів звучав до кінця, додайте під останнім блоком другу половину:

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
{% include py-scratch.html blocks=sb run=false caption="Друга половина приспіву: ці блоки додаються під останню ноту" %}

Тут 60 означає «до», 62 «ре», 64 «мі», 65 «фа», 67 «соль». Мелодія Jingle Bells написана у XIX столітті і давно перебуває у суспільному надбанні, тож її можна вільно використовувати на уроці. Для Рудольфа чи Свена той самий прийом працює з датчиком нахилу: нахилили модель, і заграла музика.

## Що зібрати далі

Коли новорічні моделі готові, у [каталозі LEGO WeDo 2.0](https://sivochka.com/lego-catalog/) лишається ще 587 схем у 26 категоріях. Якщо дитині сподобалося програмувати модель у Scratch і хочеться робити власні ігри та анімації, наступний крок — [індивідуальні заняття зі Scratch онлайн](https://sivochka.com/uk/tutoring/scratch/).
