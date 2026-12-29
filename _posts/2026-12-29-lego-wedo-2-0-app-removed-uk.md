---
layout: "post"
title: "Застосунок LEGO WeDo 2.0 зник із магазинів: що робити"
description: "Застосунок LEGO WeDo 2.0 зник із Google Play та App Store. Набори працюють і без нього: APK на Android-планшеті або Scratch на комп'ютері."
last_modified_at: null
date: "2026-12-29 10:00:00 +0200"
lang: "uk"
page_id: "lego-wedo-2-0-app-removed"
permalink: "/blog/lego-wedo-2-0-app-removed/"
excerpt: "Застосунок LEGO WeDo 2.0 зник із магазинів, а набори працюють. Два способи, якими я користуюся на заняттях: APK на планшеті та Scratch на комп'ютері."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
focus_keyword: "застосунок lego wedo 2.0"
seo_title: "Застосунок LEGO WeDo 2.0 зник: APK на Android або Scratch"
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
image: "/assets/images/blog/cards/lego-wedo-2-0-app-removed-uk.webp"
image_alt: "Застосунок LEGO WeDo 2.0 зник: APK на Android або Scratch"
---
Набір лежить на столі, хаб блимає, а застосунок LEGO WeDo 2.0 у Google Play не знаходиться. LEGO обіцяла тримати його в магазинах до 31 липня 2026 року. Зараз його немає ні в Google Play, ні в App Store.

Сам набір від цього не зламався. Я працюю з WeDo у 1–6 класах, і в мене все запускається двома способами: застосунок LEGO з APK на Android-планшетах і Scratch на комп'ютері. Викидати набори? А нащо? Дітям воно заходить, навіть шостому класу.

## Чим замінити застосунок LEGO WeDo 2.0

| Що у вас є | Що ставити | Що врахувати |
|---|---|---|
| Android-планшет | Застосунок LEGO з APK | Знайомі дітям блоки-картинки, але оновлень уже не буде |
| Комп'ютер з Windows або Mac | Scratch і Scratch Link | Потрібні Bluetooth і Windows 10 (збірка 17763) чи macOS 10.15 або новіші |
| Android-планшет без APK | Застосунок Scratch із Google Play | Scratch Link не потрібен |
| iPad | Старий застосунок LEGO, якщо він уже стоїть | Не видаляйте його. На iPad я не перевіряв |

У застосунку LEGO програму складають із картинок, читати майже не треба. У Scratch блоки з текстом, зате до робота можна додати свою гру на екрані.

## APK на Android-планшет

APK — це файл, з якого Android встановлює програму без магазину. На моїх планшетах WeDo 2.0 стоїть саме так і працює.

1. Перевірте, чи застосунок не лишився на якомусь зі старих планшетів. Якщо є, не видаляйте його і не скидайте планшет до заводських налаштувань.
2. Якщо ніде немає, візьміть APK з відомого архіву. Наприклад, на [APKMirror](https://www.apkmirror.com/apk/lego-education/wedo-2-0-lego-education/) є версія 1.10.259. Це не сайт LEGO, тож беріть файл лише там, де ви довіряєте джерелу.
3. Відкрийте файл на планшеті. Android запитає, чи дозволити встановлення з цього джерела. Дозвольте, поставте програму, а потім вимкніть цей дозвіл.
4. Увімкніть Bluetooth і місцезнаходження, підключіть один хаб і запустіть мотор.
5. Лише після цього ставте на решту планшетів.

Обходьте сайти, які разом з APK пропонують «завантажувач» або «модифіковану версію». Якщо планшети належать школі, спершу домовтеся з тим, хто за них відповідає.

Є ще причина не тягнути. Google вводить [перевірку розробників для Android](https://developer.android.com/developer-verification) і обіцяє у 2027 році поширити її на весь світ. Встановлювати програми поза магазином можна буде й далі, але для неперевірених розробників кроків побільшає.

## Scratch на комп'ютері

Scratch підтримує WeDo 2.0 через вбудоване розширення, тож застосунок LEGO тут узагалі не потрібен. У мене на ПК ця зв'язка працює шикарно.

1. Встановіть [Scratch Link](https://scratch.mit.edu/download/scratch-link) і запустіть його. Він має працювати весь час, поки ви користуєтеся хабом.
2. Відкрийте [редактор Scratch](https://scratch.mit.edu/projects/editor/).
3. Натисніть «Додати розширення» внизу ліворуч і виберіть LEGO Education WeDo 2.0.
4. Натисніть зелену кнопку на хабі та виберіть його у списку.

Перевірте зв'язок на чомусь веселому. Цей скрипт для машини: вона рушає повільно, розганяється і гальмує.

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
{% include py-scratch.html blocks=sb run=false caption="Машина рушає повільно, розганяється і зупиняється" %}

Хаба немає у списку? Пройдіться по [шести перевірках Bluetooth](https://sivochka.com/uk/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Де взяти схеми, якщо їх немає у Scratch

Scratch керує роботом, але інструкцій зі збірки не дає. Через це я зробив [каталог LEGO WeDo 2.0](https://sivochka.com/lego-catalog/) на 582 схеми. Гортати PDF по одному незрозуміло, а збирати модель, яку вибрав я, дітям не подобається. Хай дивляться на картинки й вибирають самі.

Найчастіше в мене збирали бетмобіль. Він доволі простий, і його одразу впізнають. Почати можна з [бетмобіля з крилами](https://sivochka.com/lego-catalog/m/betmobil-z-krylamy/): там хаб і мотор, тож скрипт вище підійде. Взимку добре йдуть [новорічні ялинки](https://sivochka.com/uk/blog/lego-wedo-2-0-christmas-models/).

## Що справді треба берегти

Найбільше страждають наймалесенькі деталі: губляться і ламаються. Перерахуйте їх зараз, поки набори не роздали групі, і складіть окремо.

А потім візьміть один планшет або ноутбук, один хаб і один мотор. Якщо мотор крутнувся, решту наборів теж рано списувати.

Коли дитина захоче більше, ніж уміє мотор, подивіться, як проходять мої [заняття зі Scratch](https://sivochka.com/uk/tutoring/scratch/).
