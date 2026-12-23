---
layout: "post"
title: "Projekty LEGO WeDo 2.0: 20 oficjalnych lekcji i co do nich zbudować"
description: "Jakie 20 projektów ma kurs LEGO WeDo 2.0, jaki model buduje się w każdym, gdzie są instrukcje PDF i co budować w projektach otwartych bez instrukcji."
last_modified_at: null
date: "2026-12-21 10:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-projects"
permalink: "/blog/lego-wedo-2-0-projects/"
excerpt: "LEGO Education ma 20 projektów do WeDo 2.0, a 12 z nich wymaga konkretnego modelu. Który model pasuje do której lekcji i gdzie są instrukcje."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-projects-pl.webp"
image_alt: "Projekty LEGO WeDo 2.0: 20 oficjalnych lekcji i co do nich zbudować"
focus_keyword: "projekty lego wedo 2.0"
seo_title: "Projekty LEGO WeDo 2.0: 20 lekcji LEGO i instrukcje modeli"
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

Wyszukiwanie „projekty LEGO WeDo 2.0 PDF” zwykle oznacza jedno: na stole leży zestaw 45300, zbliża się lekcja i trzeba wiedzieć, co budować. LEGO Education ma 20 gotowych projektów do WeDo 2.0, a 12 z nich wymaga konkretnego modelu. Instrukcje tych modeli są zebrane w kategorii [„Oficjalne instrukcje LEGO”](https://sivochka.com/lego-catalog/pl/c/ofitsiini-instruktsii-lego/) bezpłatnego katalogu LEGO WeDo 2.0. Poniżej widać, który model pasuje do którego projektu.

![Kurs LEGO WeDo 2.0: 4 części projektu startowego z Milo, 8 projektów prowadzonych i 8 otwartych](/assets/images/blog/lego-wedo-2-0-projects/wedo-projects-structure-pl.webp)

## Jak są zbudowane projekty LEGO WeDo 2.0: 4 + 8 + 8

Na stronie [lekcji WeDo 2.0](https://education.lego.com/en-us/lessons/wedo-2-science) LEGO Education pokazuje 20 projektów dla klas 1–5. Dzielą się na trzy grupy, a od grupy zależy, czy jest gotowa instrukcja.

| Grupa | Ile | Czas | Instrukcja modelu |
|---|---|---|---|
| Projekt startowy z Milo | 4 części | część A 30–45 min, B–D do 30 min | jest dla każdej części |
| Projekty prowadzone | 8 | od 120 min | jest dla modelu bazowego |
| Projekty otwarte | 8 | od 120 min | brak jednego modelu, LEGO poleca trzy moduły bazowe |

W projektach prowadzonych instrukcja jest tylko dla pierwszego modelu. Na etapie, w którym dzieci wymyślają własne rozwiązanie, LEGO pisze wprost, że instrukcji i przykładowych programów dla uczniów nie ma. Tak to zaplanowano: dziecko ma samo zmienić model.

## Milo: pierwsza lekcja z zestawem

Milo, łazik naukowy, to model na pierwszą lekcję. Część A uczy podłączać silnik do Smarthuba, część B dodaje czujnik ruchu, część C dodaje czujnik przechylenia, a część D dotyczy współpracy. Katalog ma wszystkie cztery: „Milo (łazik naukowy)”, „Milo z czujnikiem ruchu z przodu”, „Milo z czujnikiem przechylenia” i „Milo — współpraca”.

Jeśli klasa pracuje w Scratchu, a nie w aplikacji WeDo 2.0, podobne zachowanie Milo z czujnikiem ruchu daje taki skrypt. Łazik jedzie, dopóki czujnik nie zobaczy przedmiotu bliżej niż 10:

{% capture sb %}
when flag clicked
turn [motor v] on

when distance [< v] (10)
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Milo w Scratchu: jedzie do przodu i zatrzymuje się przed przedmiotem" %}

## Osiem projektów prowadzonych i modele do nich

Każdy projekt prowadzony ma jeden model bazowy z instrukcją. LEGO nazywa projekty po angielsku, a w katalogu modele mają polskie nazwy, więc szukaj według prawej kolumny.

| Projekt LEGO | Co budują uczniowie | Model w katalogu |
|---|---|---|
| Pulling | robota, który ciągnie ładunek w koszyku | Robot ciągnący |
| Speed | samochód wyścigowy | Samochód wyścigowy z białą karoserią |
| Robust Structures | symulator trzęsienia ziemi | Trzęsienie ziemi |
| Frog's Metamorphosis | kijankę, potem młodą żabę | Kijanka (plus Żabka w „Zwierzętach”) |
| Plants and Pollinators | pszczołę i kwiat z czujnikiem ruchu | Kwiat i pszczoła |
| Prevent Flooding | śluzę | Śluza wodna |
| Drop and Rescue | śmigłowiec ratunkowy | Śmigłowiec z białymi łopatami |
| Sort to Recycle | ciężarówkę, która sortuje odpady | Wywrotka z ładunkiem |

![Osiem projektów prowadzonych LEGO WeDo 2.0 i modele do nich: robot ciągnący, samochód wyścigowy, trzęsienie ziemi, kijanka, kwiat i pszczoła, śluza, śmigłowiec, wywrotka](/assets/images/blog/lego-wedo-2-0-projects/wedo-guided-models-pl.webp)

Jedno ograniczenie dobrze znać wcześniej. W projekcie o żabie w kategorii oficjalnej jest Kijanka, osobna Żabka leży w kategorii „Zwierzęta”, a dorosłą żabę dzieci projektują same: LEGO nie daje do niej instrukcji.

Przykładowe programy LEGO są bardzo krótkie. Dla robota ciągnącego program włącza silnik z mocą 10 na 2 sekundy. Skala mocy w aplikacji WeDo 2.0 kończy się na 10, a w Scratchu na 100, więc to samo uruchomienie w Scratchu wygląda tak:

{% capture sb %}
when flag clicked
set [motor v] power to (100)
turn [motor v] on for (2) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Program dla robota ciągnącego: pełna moc przez 2 sekundy" %}

## Projekty otwarte: model składa się z modułów

Osiem projektów otwartych nie ma jednego modelu. Zamiast niego LEGO na stronie każdego projektu poleca trzy moduły bazowe z działu Design Library i podaje do nich instrukcje.

| Projekt otwarty | Moduły polecane przez LEGO |
|---|---|
| Predator and Prey | Walk, Grab, Push |
| Animal Expression | Tilt, Wobble, Walk |
| Extreme Habitats | Crank, Flex, Reel |
| Space Exploration | Drive, Grab, Sweep |
| Hazard Alarm | Spin, Revolve, Motion |
| Cleaning the Ocean | Reel, Sweep, Grab |
| Wildlife Crossing | Spin, Revolve, Flex |
| Moving Materials | Steer, Grab, Motion |

Większość tych modułów leży w tej samej kategorii katalogu pod polskimi nazwami: Chodzenie (Walk), Chwytanie (Grab), Pchnięcie (Push), Przechylenie (Tilt), Kołysanie (Wobble), Szpula (Reel), Jazda (Drive), Skręt: samochód (Steer), Ruch (Motion), Zginanie (Flex). Moduł to dobry start: dzieci budują go według instrukcji, a potem dobudowują wokół niego zwierzę albo pojazd.

## Gdzie są scenariusze lekcji, a gdzie instrukcje

Scenariusze lekcji LEGO Education publikuje bezpłatnie na stronach samych projektów. Na przykład w projekcie [Pulling](https://education.lego.com/en-us/lessons/wedo-2-science/pulling/) lekcja jest podzielona na przygotowanie (15–30 min), badanie (30–60 min), tworzenie (45–60 min) i prezentację (od 45 min), a na końcu są kryteria oceniania. Na tej samej stronie jest link do PDF z instrukcją modelu bazowego.

Katalog nie zastępuje tych stron: nie ma w nim tekstów lekcji, tylko instrukcje budowy. Przydaje się w czymś innym. Wszystkie modele kursu są w jednym miejscu i otwierają się na tablecie, więc na lekcji nikt nie szuka właściwego PDF na stronie LEGO. Lista modeli działa bez internetu, a same instrukcje PDF otwierają się z Google Drive i wymagają połączenia z siecią.

Jeszcze jedna rzecz o oprogramowaniu. LEGO przeniosło WeDo 2.0 do działu [oprogramowania dla wycofanych produktów](https://education.lego.com/en-us/downloads/retiredproducts/): aplikację wciąż można pobrać, ale aktualizacji nie będzie. Jeśli tablet nie widzi Smarthuba, pomoże poradnik [dlaczego LEGO WeDo 2.0 nie łączy się przez Bluetooth](/pl/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Od czego zacząć

Na pierwsze zajęcia z nową grupą weź Milo, część A, na drugie dowolny projekt prowadzony z tabeli. Instrukcje otwierają się z [kategorii „Oficjalne instrukcje LEGO”](https://sivochka.com/lego-catalog/pl/c/ofitsiini-instruktsii-lego/). A gdy gotowe programy przestają wystarczać i dziecko chce pisać własne w Scratchu, zobacz, jak wyglądają [zajęcia ze Scratcha](https://sivochka.com/pl/tutoring/scratch/).
