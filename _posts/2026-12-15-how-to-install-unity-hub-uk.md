---
layout: "post"
title: "Як встановити Unity Hub і Unity 6 без зайвих гігабайтів"
description: "Покроково: як встановити Unity Hub і Unity 6 LTS, які модулі вибрати, скільки місця треба на диску і чи потягне комп'ютер. Для підлітків і батьків."
last_modified_at: "2026-12-22 10:00:00 +0200"
date: "2026-12-15 10:00:00 +0200"
lang: "uk"
page_id: "how-to-install-unity-hub"
permalink: "/blog/how-to-install-unity-hub/"
excerpt: "Підліток хоче зробити першу гру, а інсталятор Unity пропонує десяток модулів і з'їдає пів диска. Ось як поставити Unity Hub і Unity 6 LTS з двома модулями і не загубити місце."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "education"
author: "ihor"
image: "/assets/images/blog/cards/how-to-install-unity-hub-uk.webp"
image_alt: "Як встановити Unity Hub і Unity 6 без зайвих гігабайтів"
focus_keyword: "як встановити Unity"
seo_title: "Як встановити Unity Hub і Unity 6: модулі, місце, кроки"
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

Підліток вирішив зробити свою першу гру, завантажив Unity, а інсталятор показує довгий список модулів: Android, iOS, Linux, документація, мовні пакети. Якщо поставити всі галочки, диск C закінчується ще до першої сцени. Як встановити Unity нормально? Потрібні три речі: Unity Hub, одна версія редактора з позначкою LTS і два модулі. Решту можна додати пізніше, коли справді знадобиться.

![Які модулі вибрати під час встановлення Unity: Visual Studio і WebGL так, Android, iOS, документацію й мовні пакети ні](/assets/images/blog/how-to-install-unity-hub/unity-modules-uk.webp)

## Чи потягне комп'ютер Unity 6

Unity 6.7 LTS працює на Windows 10 версії 21H1 або новішій (64-біт), Windows 11, macOS Ventura 13 і новіших, а також на Ubuntu 24.04 і 26.04. Unity радить мати щонайменше 8 ГБ оперативної пам'яті. Повний список є в [офіційних системних вимогах](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements).

| Система | Мінімум для редактора Unity 6.7 | Зауваження |
|---|---|---|
| Windows | Windows 10 21H1 (x64) або Windows 11 | Відеокарта з DirectX 10/11/12 або Vulkan |
| macOS | Ventura 13 і новіше | Mac на Apple M1 і новіших; підтримку Mac на Intel Unity вже позначила як застарілу |
| Linux | Ubuntu 24.04 або 26.04 | Робочий стіл GNOME |
| Chromebook, iPad, телефон | Не підходять | Редактор потрібен на звичайному ноутбуці чи ПК |

Швидше перевірити конкретний ноутбук можна в [Can I Run Unity](https://sivochka.com/canirunUnity/uk/): інструмент показує, чи вистачить пам'яті й відеокарти, ще до того, як ви почнете щось завантажувати.

## Скільки місця займає Unity

Сам редактор Unity 6.7 LTS на Windows після встановлення займає близько 9,2 ГБ, а з модулями Android і WebGL близько 27 ГБ. Розмір кожного модуля є в таблиці [скільки важить Unity 6](https://sivochka.com/canirunUnity/uk/#unity-size). Але під час встановлення потрібно більше: інсталятор спершу розпаковує тимчасові файли. Так буває навіть із невеликим набором: в одному [тесті на форумі Unity](https://discussions.unity.com/t/unity-hub-feature-request-optimise-installation-of-editor/1690858) з Unity 6.2 на піку встановлення було зайнято близько 26 ГБ, а після завершення лишилося приблизно 8,5 ГБ.

![Скільки місця займає Unity: близько 8,5 ГБ після встановлення і до 26 ГБ на піку інсталяції (Unity 6.2)](/assets/images/blog/how-to-install-unity-hub/unity-disk-uk.webp)

Звідси просте правило: перед встановленням звільніть близько 30 ГБ для самого редактора або близько 50 ГБ, якщо ставите ще Android і WebGL. Кожен зайвий модуль платформи і кожна друга версія редактора додають ще кілька гігабайтів. З часом росте й кеш пакетів, тому дві-три версії Unity «про всяк випадок» на ноутбуці з диском 256 ГБ швидко стають проблемою.

## Як встановити Unity Hub крок за кроком

Unity Hub це програма-менеджер: через неї ставлять редактор, модулі й відкривають проєкти. Порядок такий ([інструкція Unity](https://docs.unity.com/en-us/hub/add-editor)):

1. Завантажте Unity Hub з [офіційної сторінки Unity](https://unity.com/download) і увійдіть в обліковий запис Unity. Для навчання підходить безкоштовна ліцензія Personal, хаб запропонує її активувати.
2. Якщо диск C малий, спершу змініть теку встановлення: значок шестерні **Settings** → розділ **Installs** → поле **Installs location** ([налаштування хабу](https://docs.unity.com/en-us/hub/settings)).
3. Ліворуч відкрийте **Installs** і натисніть **Install Editor**. На вкладці **Official releases** лежать версії LTS, тобто з довгою підтримкою. Unity 6.7 LTS вийшла 9 грудня 2026 року з двома роками підтримки ([новина на GameDev.net](https://gamedev.net/news/7634-unity-67-released/)).
4. У вікні модулів залиште **Microsoft Visual Studio Community** (лише на Windows) і **WebGL Build Support**, щоб гру можна було викласти в браузер. Android, iOS, Linux, macOS, документацію й мовні пакети вимкніть.
5. Натисніть **Install** і стежте за прогресом у Downloads.
6. Створіть перший проєкт: Projects → New project → шаблон Universal 2D або Universal 3D.

Якщо модуль знадобиться пізніше, наприклад Android для гри на телефоні, його додають без перевстановлення: Installs → Manage → Manage modules ([як додати модулі](https://docs.unity.com/en-us/hub/add-modules)).

Ще одна порада щодо версії. Якщо курс або вчитель працює на конкретній версії Unity, ставте саме її: проєкт прив'язаний до версії редактора, і відкривати його в іншій без потреби не варто.

Теку для проєктів зручно зробити окрему, з латинською назвою, на кшталт `D:\UnityProjects\FirstGame`. Робочий стіл і теки, які синхронізує OneDrive чи Google Drive, краще оминути: Unity постійно пише тисячі дрібних файлів у теку `Library`, і синхронізація тільки заважає.

## Редактор коду: Visual Studio, VS Code чи Rider

Скрипти Unity пишуть на C#, і для них потрібен окремий редактор коду з підказками.

- **Windows:** Visual Studio Community ставиться разом з Unity. В інсталяторі Visual Studio достатньо набору Game development with Unity.
- **Mac:** Visual Studio для Mac Microsoft [закрила 31 серпня 2024 року](https://learn.microsoft.com/en-us/lifecycle/announcements/visual-studio-mac-end-of-servicing). Замість неї ставлять VS Code з розширенням Unity або JetBrains Rider, який безкоштовний для некомерційного використання.

Потім покажіть Unity, яким редактором користуватися: **Edit → Preferences → External Tools** на Windows або **Unity → Settings → External Tools** на Mac, поле **External Script Editor**.

Щоб перевірити, що все працює, створіть скрипт `InstallCheck.cs`, перетягніть його на Main Camera і натисніть Play:

```csharp
using UnityEngine;

public class InstallCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("Unity готовий до роботи!");
        Debug.Log("Система: " + SystemInfo.operatingSystem);
        Debug.Log("Відеокарта: " + SystemInfo.graphicsDeviceName);
    }
}
```

Три рядки у вкладці Console без червоних помилок означають, що Unity, компілятор C# і редактор коду працюють разом.

## Що робити, якщо Unity не встановлюється

| Проблема | Ймовірна причина | Що зробити |
|---|---|---|
| Встановлення обривається на середині | Закінчилося місце на диску | Звільнити 30–50 ГБ або змінити Installs location |
| Скрипт відкривається в Блокноті, підказок немає | Не вибрано редактор коду | External Tools → вибрати редактор → Regenerate project files |
| Перше відкриття проєкту триває кілька хвилин | Unity вперше будує теку `Library` | Почекати, наступні запуски швидші |
| Unity 6 не ставиться на старий Mac | macOS старша за Ventura 13 | Оновити macOS або взяти іншу версію Unity |

## Одна звичка, яка береже проєкт

Діти майже ніколи не роблять резервну копію самі. Це масова проблема, і Unity тут не виняток: один невдалий експеримент може зламати сцену, над якою працювали тиждень. Раз на тиждень заархівуйте теку проєкту без `Library` (Unity відновить її сама) або заведіть Git-репозиторій із файлом `.gitignore` для Unity.

Якщо хочеться пропустити боротьбу з інсталятором і одразу робити гру, подивіться, як проходять [заняття з Unity і C#](https://sivochka.com/uk/tutoring/unity/).
