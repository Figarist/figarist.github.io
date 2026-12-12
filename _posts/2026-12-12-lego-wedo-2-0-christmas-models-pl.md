---
layout: "post"
title: "Świąteczne modele LEGO WeDo 2.0: 10 instrukcji (PDF)"
description: "10 świątecznych modeli LEGO WeDo 2.0 w PDF: Mikołaj, renifery, parowóz i choinka. Do tego Jingle Bells w Scratchu, żeby model ruszał się do muzyki."
last_modified_at: null
date: "2026-12-12 13:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-christmas-models"
permalink: "/blog/lego-wedo-2-0-christmas-models/"
excerpt: "Mikołaj, renifery, świąteczny parowóz i choinka: 10 darmowych instrukcji LEGO WeDo 2.0 w PDF i prosty program Jingle Bells w Scratchu na świąteczną lekcję."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-christmas-models-pl.webp"
image_alt: "Świąteczne modele LEGO WeDo 2.0: 10 darmowych instrukcji budowy"
focus_keyword: "świąteczne modele lego wedo 2.0"
seo_title: "Świąteczne modele LEGO WeDo 2.0: 10 darmowych instrukcji PDF"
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

W grudniu na kółku robotyki prawie zawsze pada ta sama prośba: „Czy możemy zbudować coś świątecznego?” Katalog ma na to osobną kategorię: **świąteczne modele LEGO WeDo 2.0**, 10 instrukcji budowy w PDF, za darmo i bez rejestracji.

## Świąteczne modele LEGO WeDo 2.0 w katalogu

W kategorii [„Bożonarodzeniowe”](https://sivochka.com/lego-catalog/pl/c/novorichni/) jest 10 świątecznych modeli do zestawu podstawowego LEGO Education WeDo 2.0 (45300). Dwie kolejne choinki znajdują się w dziale „Nowe instrukcje”, więc razem są trzy różne choinki.

| Temat | Modele |
|---|---|
| Mikołaj | Święty Mikołaj, Mikołaj na nartach, Latający Święty Mikołaj |
| Renifery | Renifer Rudolf, Renifer Sven |
| Pojazdy | Świąteczny ekspres, Świąteczny parowóz, Wózek Świętego Mikołaja |
| Święta | Choinka świąteczna, Fabryka Świętego Mikołaja |

Każda karta otwiera instrukcję PDF z Google Drive prosto w przeglądarce: na laptopie, tablecie lub telefonie. Znacznik „Zbudowałem to! ✅” zapamiętuje ukończone modele w przeglądarce, a Koło Instrukcji pomaga, gdy grupa nie może się zdecydować, co budować dalej.

Jedno ograniczenie: pliki PDF są na Google Drive, więc potrzebują internetu. Offline otwiera się tylko sam katalog z listą modeli.

## Jingle Bells w Scratchu: świąteczny pociąg z muzyką

Hub WeDo 2.0 nie ma głośnika, więc melodię gra komputer, a model w tym czasie się porusza. Scratch 3 ma do tego dwa oficjalne rozszerzenia: **LEGO Education WeDo 2.0** (silnik i czujniki) oraz **Muzyka** (nuty i instrumenty). Na komputerze do połączenia z hubem potrzebny jest program Scratch Link.

Najprostszy pomysł dla parowozu albo ekspresu: dziecko zbliża rękę do czujnika odległości, pociąg rusza, a Scratch gra Jingle Bells. Potrzebne są dwa skrypty z tym samym blokiem zdarzenia, bo Scratch uruchamia je jednocześnie:

1. Pierwszy skrypt: `when distance < 20`, pod nim `turn motor on for 6 seconds`.
2. Drugi skrypt: ten sam `when distance < 20`, pod nim ciąg bloków `play note … for … beats` z nutami poniżej.

```text
Nuta (MIDI) i długość w taktach:
64 0.5 | 64 0.5 | 64 1
64 0.5 | 64 0.5 | 64 1
64 0.5 | 67 0.5 | 60 0.75 | 62 0.25 | 64 2
65 0.5 | 65 0.5 | 65 0.75 | 65 0.25
65 0.5 | 64 0.5 | 64 0.5 | 64 0.5
64 0.5 | 62 0.5 | 62 0.5 | 64 0.5 | 62 1 | 67 1
```

Tutaj 60 to C, 62 to D, 64 to E, 65 to F, a 67 to G. Jingle Bells powstało w XIX wieku i od dawna jest w domenie publicznej, więc można go swobodnie używać na lekcji. Dla Rudolfa albo Svena ten sam trik działa z czujnikiem nachylenia: przechyl model i muzyka zaczyna grać.

## Co zbudować dalej

Gdy świąteczne modele są gotowe, w [katalogu LEGO WeDo 2.0](https://sivochka.com/lego-catalog/pl/) czeka jeszcze 587 instrukcji w 26 kategoriach. Jeśli dziecku spodobało się programowanie modelu w Scratchu i chce tworzyć własne gry i animacje, następnym krokiem są [indywidualne lekcje Scratcha online](https://sivochka.com/pl/tutoring/scratch/).
