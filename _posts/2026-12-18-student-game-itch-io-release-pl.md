---
layout: "post"
title: "Jak mój uczeń wydał swoją grę 3D na itch.io: premiera Hello Neighbour"
description: "Mój uczeń Dania po roku lekcji zrobił grę 3D w Unity i wydał ją na itch.io. Co poprawiliśmy przed premierą i lista kontrolna, jak opublikować grę na itch.io."
last_modified_at: null
date: "2026-12-18 10:00:00 +0200"
lang: "pl"
page_id: "student-game-itch-io-release"
permalink: "/blog/student-game-itch-io-release/"
excerpt: "Rok cotygodniowych lekcji, dwie lekcje na premierę i pierwsza własna gra na itch.io. Opowiadam, co poprawiliśmy przed premierą, i dzielę się listą kontrolną strony gry."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "itch-io"
  - "education"
  - "csharp"
author: "ihor"
image: "/assets/images/blog/cards/student-game-itch-io-release-pl.webp"
image_alt: "Okładka wpisu: jak uczeń wydał swoją grę 3D na itch.io"
focus_keyword: "jak opublikować grę na itch.io"
seo_title: "Jak opublikować grę na itch.io: premiera gry ucznia w Unity"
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

Mój uczeń Dania wydał swoją pierwszą dużą grę na itch.io. To gra 3D z widokiem z pierwszej osoby w klimacie Hello Neighbor: duży dom, sąsiad, który słyszy hałas i szuka gracza, klucze, zamknięte drzwi i filmowe intro. Dania pracował nad nią ponad rok na cotygodniowych lekcjach, a dwie ostatnie lekcje poświęciliśmy w całości premierze.

Poniżej opisuję, co poprawiliśmy przed premierą, i daję listę kontrolną, dzięki której samodzielnie opublikujesz grę na itch.io.

## Co jest w grze

Gra powstała w Unity 6. Gracz trafia do piętrowego domu z działką i szuka kluczy, a sąsiad patroluje pokoje.

- **Sąsiad sterowany przez AI:** widzi gracza, słyszy kroki i rzucone przedmioty, idzie sprawdzić hałas, goni, a w nocy śpi.
- **Ekwipunek na 5 przedmiotów:** przedmioty można podnieść, rzucić albo użyć, jest też latarka.
- **Klucze i drzwi:** zamknięte drzwi otwiera tylko właściwy klucz, są drabiny i zadania.
- **Klimat:** dzień i noc, dźwięki wiatru, kominka i kroków sąsiada, intro na początku.
- **Menu i pauza:** menu główne, pauza pod Esc i ekran porażki z przyciskami „Jeszcze raz” i „Menu”.

W repozytorium gry jest ponad 180 zapisanych etapów pracy, od września 2025 roku. Dania sam zaprojektował dom, ekwipunek, animacje, dźwięk i intro, a ja pomagałem z logiką sąsiada i systemem kluczy.

## Dania o swojej grze

Po premierze zadałem Dani pięć pytań. Oto jego odpowiedzi, tylko lekko uporządkowane.

**Dlaczego właśnie Hello Neighbor?** „Spodobał mi się sam pomysł: uciekać przed sąsiadem, szukać różnych przedmiotów i zakradać się do jego domu. Ale nie chciałem robić zwykłej kopii. Dodałem więc własne funkcje i mechaniki, żeby gracz dostał podobne, ale oryginalne doświadczenie.”

**Co było najtrudniejsze?** „Brak wolnego czasu: szkoła i nauka zabierały dużo sił. Czasem nad grą mogłem pracować tylko na lekcjach, wszystko szło powoli i trochę spadała motywacja. Ale w końcu się zebrałem i dokończyłem grę.”

**Z czego jesteś najbardziej dumny?** „Z tego, że mimo podobnego pomysłu wyszło coś innego. Dla mnie to nie kopia Hello Neighbor, tylko pełnoprawna, osobna gra.”

**Rada dla gracza:** „Nie spieszcie się. Nie ma autozapisu, więc jeśli sąsiad was złapie, nawet ze wszystkimi zebranymi przedmiotami trzeba zaczynać od nowa.”

**Co dalej?** „Chcę więcej zawartości i bardziej różnorodnych działań sąsiada. Animacja pułapki już jest, ale samej pułapki jeszcze nie ma. Chcę też, żeby mapa podpowiadała graczowi, dokąd iść, choć przedmioty dalej będą pojawiać się losowo.”

## Co poprawiliśmy przed premierą

Kilka dni przed premierą jeszcze raz przejrzałem projekt i spisałem krótką listę rzeczy, które przeszkadzały w grze. Oto co zamknęliśmy:

- **Pauza:** wcześniej klawisz E włączał latarkę i jednocześnie zamykał grę. Teraz klawisze menu działają tylko w pauzie, a pauza naprawdę zatrzymuje grę.
- **Ekran porażki:** gdy sąsiad złapie gracza, pojawia się ekran z przyciskami „Jeszcze raz” i „Menu” zamiast natychmiastowego restartu.
- **Sfery debugowania:** sfery, którymi sąsiad „słyszy” hałas, są teraz widoczne tylko w trybie debugowania, a nie w zwykłej grze.
- **Świat wokół domu:** Dania dodał ogrodzoną działkę, miasto dookoła, nowe intro z wiatrem i menu główne.
- **Build:** ostateczny build na itch.io przygotowałem sam, a Dania dokończył grę i zrobił zrzuty ekranu.

Świadomie nie robiliśmy dużego refaktoringu przed premierą. Gdy do wydania zostały dwie lekcje, lepiej poprawić to, co widzi gracz, i nie ruszać kodu, który już działa.

## Jak opublikować grę na itch.io: nasza lista kontrolna

![Lista kontrolna premiery na itch.io: build, zip, zrzuty ekranu, okładka, opis, test z czystego pobrania](/assets/images/blog/student-game-itch-io-release/itch-release-checklist-pl.webp)

itch.io dobrze nadaje się na pierwszą premierę: stronę można zrobić za darmo w jeden wieczór, a gra trafia do ludzi, zamiast leżeć w folderze. Oto kroki, które przeszliśmy z Danią.

1. **Zbudować grę.** W Unity 6 to File → Build Profiles. Sprawdź, czy sceny są we właściwej kolejności (u nas pierwsze jest menu), wybierz Windows i zbuduj grę do osobnego, pustego folderu.
2. **Sprawdzić build.** Uruchom grę z tego folderu, nie z edytora, i zagraj od menu przez pierwsze minuty. Błędy, których nie widać w edytorze, często wychodzą właśnie tutaj.
3. **Spakować do zip.** itch.io radzi jedno archiwum .zip na każdą platformę. Przy wysyłaniu zaznacz, że to wersja na Windows.
4. **Zrobić zrzuty ekranu.** itch.io poleca od 3 do 5 zrzutów. My robiliśmy je pakietem Unity Recorder, bez interfejsu na ekranie, żeby było widać samą grę.
5. **Przygotować okładkę.** Proporcje 315:250, a rozmiar lepiej wziąć większy od minimalnego, na przykład 630×500 pikseli.
6. **Napisać opis.** Krótko: o czym jest gra, jak sterować, co robi sąsiad. Wybierz gatunek i dodaj do 10 tagów.
7. **Otworzyć stronę.** Nowa strona na itch.io jest domyślnie prywatna. Przejrzyj ją, sprawdź pobieranie i dopiero wtedy ustaw ją jako publiczną.

Kolejne kroki i ograniczenia opisuje [oficjalny poradnik itch.io dla twórców](https://itch.io/docs/creators/getting-started).

Konto i stronę gry na itch.io uczeń zakłada sam, razem z rodzicami, i dodaje mnie jako administratora strony, żebym mógł wgrać build. To jego gra, więc i premiera powinna być jego.

## Dlaczego premiera jest ważna dla ucznia

Dopóki gra jest tylko w edytorze, widzą ją wyłącznie uczeń i nauczyciel. Po premierze mogą w nią zagrać znajomi, koledzy z klasy i obcy ludzie. Uczeń uczy się kończyć to, co zaczął: dopracować drobiazgi, szukać błędów oczami gracza, napisać opis i pokazać swoją pracę.

Dla mnie to najlepsze podsumowanie roku lekcji: nie certyfikat, ale gra, którą można pobrać.

## Jeśli Twoje dziecko też chce własną grę

Można zacząć od małej gry w jeden wieczór, jak we wpisie [Unity dla nastolatka: pierwsza gra w jeden wieczór](https://sivochka.com/pl/blog/unity-first-game-for-teens/). A jeśli dziecko ma już pomysł na dużą grę i chce doprowadzić ją do premiery, zobacz, jak wyglądają [indywidualne lekcje Unity i C#](https://sivochka.com/pl/tutoring/unity/).
