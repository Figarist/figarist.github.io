---
layout: "post"
title: "Jak zainstalować Unity Hub i Unity 6 bez zbędnych gigabajtów"
description: "Krok po kroku: jak zainstalować Unity Hub i Unity 6 LTS, które moduły wybrać, ile miejsca zajmuje Unity i czy komputer da radę. Dla nastolatków i rodziców."
last_modified_at: "2026-12-22 10:00:00 +0200"
date: "2026-12-15 10:00:00 +0200"
lang: "pl"
page_id: "how-to-install-unity-hub"
permalink: "/blog/how-to-install-unity-hub/"
excerpt: "Nastolatek chce zrobić pierwszą grę, a instalator Unity proponuje kilkanaście modułów i zjada pół dysku. Oto jak zainstalować Unity Hub i Unity 6 LTS z dwoma modułami."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "education"
author: "ihor"
image: "/assets/images/blog/cards/how-to-install-unity-hub-pl.webp"
image_alt: "Jak zainstalować Unity Hub i Unity 6 bez zbędnych gigabajtów"
focus_keyword: "jak zainstalować Unity"
seo_title: "Jak zainstalować Unity Hub i Unity 6: moduły, miejsce, kroki"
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

Nastolatek postanowił zrobić swoją pierwszą grę, pobrał Unity, a instalator pokazuje długą listę modułów: Android, iOS, Linux, dokumentacja, pakiety językowe. Jeśli zaznaczyć wszystko, dysk C kończy się, zanim powstanie pierwsza scena. Jak zainstalować Unity rozsądnie? Potrzebne są trzy rzeczy: Unity Hub, jedna wersja edytora oznaczona jako LTS i dwa moduły. Resztę można dodać później, gdy naprawdę będzie potrzebna.

![Jakie moduły wybrać przy instalacji Unity: Visual Studio i WebGL tak; Android, iOS, dokumentacja i pakiety językowe nie](/assets/images/blog/how-to-install-unity-hub/unity-modules-pl.webp)

## Czy komputer uciągnie Unity 6

Unity 6.7 LTS działa na Windows 10 w wersji 21H1 lub nowszej (64-bit), Windows 11, macOS Ventura 13 i nowszych oraz na Ubuntu 24.04 i 26.04. Unity zaleca co najmniej 8 GB pamięci RAM. Pełna lista jest w [oficjalnych wymaganiach systemowych](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements).

| System | Minimum dla edytora Unity 6.7 | Uwagi |
|---|---|---|
| Windows | Windows 10 21H1 (x64) lub Windows 11 | Karta graficzna z DirectX 10/11/12 lub Vulkan |
| macOS | Ventura 13 i nowsze | Mac z Apple M1 lub nowszym; wsparcie dla Maców z Intelem Unity oznaczyło jako przestarzałe |
| Linux | Ubuntu 24.04 lub 26.04 | Pulpit GNOME |
| Chromebook, iPad, telefon | Nie nadają się | Edytor wymaga zwykłego laptopa lub komputera |

Szybciej sprawdzić konkretny laptop można w [Can I Run Unity](https://sivochka.com/canirunUnity/pl/): narzędzie pokazuje, czy wystarczy pamięci i karty graficznej, zanim cokolwiek pobierzesz.

## Ile miejsca zajmuje Unity

Sam edytor Unity 6.7 LTS w systemie Windows po instalacji zajmuje około 9,2 GB, a z modułami Android i WebGL około 27 GB. Rozmiar każdego modułu znajdziesz w tabeli [ile zajmuje Unity 6](https://sivochka.com/canirunUnity/pl/#unity-size). W trakcie instalacji potrzeba jednak więcej, bo instalator najpierw rozpakowuje pliki tymczasowe. Dotyczy to nawet małej instalacji: w jednym [teście na forum Unity](https://discussions.unity.com/t/unity-hub-feature-request-optimise-installation-of-editor/1690858) z Unity 6.2 w szczytowym momencie instalacji zajęte było około 26 GB, a po jej zakończeniu zostało mniej więcej 8,5 GB.

![Ile miejsca zajmuje Unity: około 8,5 GB po instalacji i do 26 GB w szczycie instalacji (Unity 6.2)](/assets/images/blog/how-to-install-unity-hub/unity-disk-pl.webp)

Stąd prosta zasada: przed instalacją zwolnij około 30 GB na sam edytor albo około 50 GB, jeśli dodajesz też Android i WebGL. Każdy zbędny moduł platformy i każda druga wersja edytora dokładają kolejne gigabajty. Z czasem rośnie też pamięć podręczna pakietów, więc dwie czy trzy wersje Unity „na wszelki wypadek” na laptopie z dyskiem 256 GB szybko stają się problemem.

## Jak zainstalować Unity Hub krok po kroku

Unity Hub to program-menedżer: przez niego instaluje się edytor i moduły oraz otwiera projekty. Kolejność ([instrukcja Unity](https://docs.unity.com/en-us/hub/add-editor)):

1. Pobierz Unity Hub z [oficjalnej strony Unity](https://unity.com/download) i zaloguj się na konto Unity. Do nauki wystarczy darmowa licencja Personal, Hub zaproponuje jej aktywację.
2. Jeśli dysk C jest mały, najpierw zmień folder instalacji: ikona zębatki **Settings** → sekcja **Installs** → pole **Installs location** ([ustawienia Huba](https://docs.unity.com/en-us/hub/settings)).
3. Po lewej otwórz **Installs** i kliknij **Install Editor**. Na karcie **Official releases** są wersje LTS, czyli z długim wsparciem. Unity 6.7 LTS ukazało się 9 grudnia 2026 roku z dwoma latami wsparcia ([wiadomość na GameDev.net](https://gamedev.net/news/7634-unity-67-released/)).
4. W oknie modułów zostaw **Microsoft Visual Studio Community** (tylko w Windows) i **WebGL Build Support**, żeby grę można było opublikować w przeglądarce. Android, iOS, Linux, macOS, dokumentację i pakiety językowe odznacz.
5. Kliknij **Install** i śledź postęp w Downloads.
6. Utwórz pierwszy projekt: Projects → New project → szablon Universal 2D lub Universal 3D.

Jeśli moduł przyda się później, na przykład Android do gry na telefon, dodaje się go bez ponownej instalacji: Installs → Manage → Manage modules ([jak dodać moduły](https://docs.unity.com/en-us/hub/add-modules)).

Jeszcze jedna rada co do wersji. Jeśli kurs albo nauczyciel pracuje na konkretnej wersji Unity, zainstaluj właśnie ją: projekt jest związany z wersją edytora i bez potrzeby nie warto otwierać go w innej.

Projekty najlepiej trzymać w osobnym folderze z nazwą z łacińskich liter, na przykład `D:\UnityProjects\FirstGame`. Pulpit i foldery synchronizowane przez OneDrive lub Google Drive lepiej omijać: Unity ciągle zapisuje tysiące małych plików w folderze `Library`, a synchronizacja tylko przeszkadza.

## Edytor kodu: Visual Studio, VS Code czy Rider

Skrypty w Unity pisze się w C# i potrzebny jest do nich osobny edytor kodu z podpowiedziami.

- **Windows:** Visual Studio Community instaluje się razem z Unity. W instalatorze Visual Studio wystarczy pakiet Game development with Unity.
- **Mac:** Microsoft [wycofał Visual Studio dla Maca 31 sierpnia 2024 roku](https://learn.microsoft.com/en-us/lifecycle/announcements/visual-studio-mac-end-of-servicing). Zamiast niego instaluje się VS Code z rozszerzeniem Unity albo JetBrains Rider, który jest darmowy do użytku niekomercyjnego.

Potem wskaż Unity, którego edytora używać: **Edit → Preferences → External Tools** w Windows albo **Unity → Settings → External Tools** na Macu, pole **External Script Editor**.

Żeby sprawdzić, czy wszystko działa, utwórz skrypt `InstallCheck.cs`, przeciągnij go na Main Camera i naciśnij Play:

```csharp
using UnityEngine;

public class InstallCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("Unity jest gotowe do pracy!");
        Debug.Log("System: " + SystemInfo.operatingSystem);
        Debug.Log("Karta graficzna: " + SystemInfo.graphicsDeviceName);
    }
}
```

Trzy linijki w karcie Console bez czerwonych błędów oznaczają, że Unity, kompilator C# i edytor kodu działają razem.

## Co zrobić, jeśli Unity się nie instaluje

| Problem | Prawdopodobna przyczyna | Co zrobić |
|---|---|---|
| Instalacja przerywa się w połowie | Zabrakło miejsca na dysku | Zwolnić 30–50 GB lub zmienić Installs location |
| Skrypt otwiera się w Notatniku, bez podpowiedzi | Nie wybrano edytora kodu | External Tools → wybrać edytor → Regenerate project files |
| Pierwsze otwarcie projektu trwa kilka minut | Unity po raz pierwszy buduje folder `Library` | Poczekać, kolejne uruchomienia są szybsze |
| Unity 6 nie instaluje się na starym Macu | macOS starszy niż Ventura 13 | Zaktualizować macOS lub użyć innej wersji Unity |

## Jeden nawyk, który chroni projekt

Dzieci prawie nigdy same nie robią kopii zapasowej. To masowy problem i Unity nie jest tu wyjątkiem: jeden nieudany eksperyment może zepsuć scenę, nad którą pracowały cały tydzień. Raz w tygodniu spakuj folder projektu bez `Library` (Unity odtworzy go samo) albo załóż repozytorium Git z plikiem `.gitignore` dla Unity.

Jeśli wolisz pominąć walkę z instalatorem i od razu robić grę, zobacz, jak wyglądają [zajęcia z Unity i C#](https://sivochka.com/pl/tutoring/unity/).
