---
layout: "post"
title: "Как установить Unity Hub и Unity 6 без лишних гигабайтов"
description: "Пошагово: как установить Unity Hub и Unity 6 LTS, какие модули выбрать, сколько весит Unity и потянет ли её компьютер. Для подростков и родителей."
last_modified_at: "2026-12-22 10:00:00 +0200"
date: "2026-12-15 10:00:00 +0200"
lang: "ru"
page_id: "how-to-install-unity-hub"
permalink: "/blog/how-to-install-unity-hub/"
excerpt: "Подросток хочет сделать первую игру, а установщик Unity предлагает десяток модулей и съедает полдиска. Вот как поставить Unity Hub и Unity 6 LTS с двумя модулями."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "education"
author: "ihor"
image: "/assets/images/blog/cards/how-to-install-unity-hub-ru.webp"
image_alt: "Как установить Unity Hub и Unity 6 без лишних гигабайтов"
focus_keyword: "как установить Unity"
seo_title: "Как установить Unity Hub и Unity 6: модули, вес, шаги"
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

Подросток решил сделать свою первую игру, скачал Unity, а установщик показывает длинный список модулей: Android, iOS, Linux, документация, языковые пакеты. Если отметить всё, диск C заканчивается раньше, чем появится первая сцена. Как установить Unity нормально? Нужны три вещи: Unity Hub, одна версия редактора с пометкой LTS и два модуля. Остальное можно добавить позже, когда действительно понадобится.

![Какие модули выбрать при установке Unity: Visual Studio и WebGL да; Android, iOS, документация и языковые пакеты нет](/assets/images/blog/how-to-install-unity-hub/unity-modules-ru.webp)

## Потянет ли компьютер Unity 6

Unity 6.7 LTS работает на Windows 10 версии 21H1 или новее (64-бит), Windows 11, macOS Ventura 13 и новее, а также на Ubuntu 24.04 и 26.04. Unity советует иметь минимум 8 ГБ оперативной памяти. Полный список есть в [официальных системных требованиях](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements).

| Система | Минимум для редактора Unity 6.7 | Примечание |
|---|---|---|
| Windows | Windows 10 21H1 (x64) или Windows 11 | Видеокарта с DirectX 10/11/12 или Vulkan |
| macOS | Ventura 13 и новее | Mac на Apple M1 и новее; поддержку Mac на Intel Unity пометила как устаревшую |
| Linux | Ubuntu 24.04 или 26.04 | Рабочий стол GNOME |
| Chromebook, iPad, телефон | Не подходят | Редактору нужен обычный ноутбук или ПК |

Быстрее проверить конкретный ноутбук можно в [Can I Run Unity](https://sivochka.com/canirunUnity/ru/): инструмент показывает, хватит ли памяти и видеокарты, ещё до того, как вы что-то скачаете.

## Сколько весит Unity

Сам редактор Unity 6.7 LTS на Windows после установки занимает около 9,2 ГБ, а с модулями Android и WebGL около 27 ГБ. Размер каждого модуля есть в таблице [сколько весит Unity 6](https://sivochka.com/canirunUnity/ru/#unity-size). Но во время установки места нужно больше: установщик сначала распаковывает временные файлы. Так бывает даже с небольшим набором: в одном [тесте на форуме Unity](https://discussions.unity.com/t/unity-hub-feature-request-optimise-installation-of-editor/1690858) с Unity 6.2 на пике установки было занято около 26 ГБ, а после завершения осталось примерно 8,5 ГБ.

![Сколько весит Unity: около 8,5 ГБ после установки и до 26 ГБ на пике инсталляции (Unity 6.2)](/assets/images/blog/how-to-install-unity-hub/unity-disk-ru.webp)

Отсюда простое правило: перед установкой освободите около 30 ГБ для самого редактора или около 50 ГБ, если ставите ещё Android и WebGL. Каждый лишний модуль платформы и каждая вторая версия редактора добавляют ещё несколько гигабайтов. Со временем растёт и кэш пакетов, поэтому две-три версии Unity «на всякий случай» на ноутбуке с диском 256 ГБ быстро становятся проблемой.

## Как установить Unity Hub по шагам

Unity Hub это программа-менеджер: через неё ставят редактор и модули и открывают проекты. Порядок такой ([инструкция Unity](https://docs.unity.com/en-us/hub/add-editor)):

1. Скачайте Unity Hub с [официальной страницы Unity](https://unity.com/download) и войдите в аккаунт Unity. Для учёбы подходит бесплатная лицензия Personal, хаб предложит её активировать.
2. Если диск C маленький, сначала смените папку установки: значок шестерёнки **Settings** → раздел **Installs** → поле **Installs location** ([настройки хаба](https://docs.unity.com/en-us/hub/settings)).
3. Слева откройте **Installs** и нажмите **Install Editor**. На вкладке **Official releases** лежат версии LTS, то есть с долгой поддержкой. Unity 6.7 LTS вышла 9 декабря 2026 года с двумя годами поддержки ([новость на GameDev.net](https://gamedev.net/news/7634-unity-67-released/)).
4. В окне модулей оставьте **Microsoft Visual Studio Community** (только на Windows) и **WebGL Build Support**, чтобы игру можно было выложить в браузер. Android, iOS, Linux, macOS, документацию и языковые пакеты отключите.
5. Нажмите **Install** и следите за прогрессом в Downloads.
6. Создайте первый проект: Projects → New project → шаблон Universal 2D или Universal 3D.

Если модуль понадобится позже, например Android для игры на телефоне, его добавляют без переустановки: Installs → Manage → Manage modules ([как добавить модули](https://docs.unity.com/en-us/hub/add-modules)).

Ещё совет про версию. Если курс или преподаватель работает на конкретной версии Unity, ставьте именно её: проект привязан к версии редактора, и открывать его в другой без нужды не стоит.

Папку для проектов удобно сделать отдельную, с латинским названием, например `D:\UnityProjects\FirstGame`. Рабочий стол и папки, которые синхронизирует OneDrive или Google Drive, лучше обойти: Unity постоянно пишет тысячи мелких файлов в папку `Library`, и синхронизация только мешает.

## Редактор кода: Visual Studio, VS Code или Rider

Скрипты Unity пишут на C#, и для них нужен отдельный редактор кода с подсказками.

- **Windows:** Visual Studio Community ставится вместе с Unity. В установщике Visual Studio достаточно набора Game development with Unity.
- **Mac:** Visual Studio для Mac Microsoft [закрыла 31 августа 2024 года](https://learn.microsoft.com/en-us/lifecycle/announcements/visual-studio-mac-end-of-servicing). Вместо неё ставят VS Code с расширением Unity или JetBrains Rider, который бесплатен для некоммерческого использования.

Затем покажите Unity, каким редактором пользоваться: **Edit → Preferences → External Tools** на Windows или **Unity → Settings → External Tools** на Mac, поле **External Script Editor**.

Чтобы проверить, что всё работает, создайте скрипт `InstallCheck.cs`, перетащите его на Main Camera и нажмите Play:

```csharp
using UnityEngine;

public class InstallCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("Unity готов к работе!");
        Debug.Log("Система: " + SystemInfo.operatingSystem);
        Debug.Log("Видеокарта: " + SystemInfo.graphicsDeviceName);
    }
}
```

Три строки во вкладке Console без красных ошибок значат, что Unity, компилятор C# и редактор кода работают вместе.

## Что делать, если Unity не устанавливается

| Проблема | Вероятная причина | Что сделать |
|---|---|---|
| Установка обрывается на середине | Закончилось место на диске | Освободить 30–50 ГБ или сменить Installs location |
| Скрипт открывается в Блокноте, подсказок нет | Не выбран редактор кода | External Tools → выбрать редактор → Regenerate project files |
| Первое открытие проекта длится несколько минут | Unity впервые строит папку `Library` | Подождать, следующие запуски быстрее |
| Unity 6 не ставится на старый Mac | macOS старше Ventura 13 | Обновить macOS или взять другую версию Unity |

## Одна привычка, которая бережёт проект

Дети почти никогда не делают резервную копию сами. Это массовая проблема, и Unity здесь не исключение: один неудачный эксперимент может сломать сцену, над которой работали неделю. Раз в неделю архивируйте папку проекта без `Library` (Unity восстановит её сама) или заведите Git-репозиторий с файлом `.gitignore` для Unity.

Если хочется пропустить борьбу с установщиком и сразу делать игру, посмотрите, как проходят [занятия по Unity и C#](https://sivochka.com/ru/tutoring/unity/).
