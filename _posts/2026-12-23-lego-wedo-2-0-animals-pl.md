---
layout: "post"
title: "Zwierzęta LEGO WeDo 2.0: co zbudować i jak ożywić w Scratchu"
description: "87 zwierząt LEGO WeDo 2.0 w PDF: mini modele na rozgrzewkę, kroczący kot, rysujący rekin. Do tego dwa skrypty Scratch, by zwierzę reagowało na dłoń."
last_modified_at: null
date: "2026-12-23 10:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-animals"
permalink: "/blog/lego-wedo-2-0-animals/"
excerpt: "Słoń, panda, kangur i rekin, który rysuje: jak wybrać jedno z 87 zwierząt LEGO WeDo 2.0 na lekcję i sprawić, by ruszało się, gdy dziecko zbliża dłoń."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-animals-pl.webp"
image_alt: "Zwierzęta LEGO WeDo 2.0: które z 87 zbudować na lekcji"
focus_keyword: "zwierzęta lego wedo 2.0"
seo_title: "Zwierzęta LEGO WeDo 2.0: które z 87 zbudować na lekcji"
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

Słoń, panda, kangur i rekin, który rysuje: wszystkie te zwierzęta LEGO WeDo 2.0 są w jednym miejscu, w [kategorii „Zwierzęta” w katalogu](https://sivochka.com/lego-catalog/pl/c/tvaryny/). Znajdziesz tam 87 instrukcji budowy, wszystkie bezpłatne, otwierane jako PDF bez rejestracji. Przy takim wyborze najtrudniej zdecydować, co zbudować na dzisiejszej lekcji. Poniżej opisano, czym te modele się różnią, i dwa krótkie skrypty Scratch, dzięki którym zwierzę rusza się, gdy ktoś zbliża do niego dłoń.

## Zwierzęta LEGO WeDo 2.0: osiem grup w katalogu

Wszystkie 87 instrukcji są ułożone według działu katalogu, z którego pochodzą. Część z nich należy do dwóch kategorii naraz, dlatego renifery są też wśród modeli świątecznych.

| Grupa | Instrukcji | Przykłady |
|---|---|---|
| Główne modele | 64 | Słoń, Małpa, Lew, Żyrafa, Krab, Nietoperz, Kameleon |
| Mini modele | 10 | Panda, Żółw, Krokodyl, Ślimak, Rybka |
| Świąteczne | 3 | Renifer Rudolf, Renifer Sven, Renifer Rudolf (2) |
| Kroczące | 2 | Kangur, Bawiący się kot |
| Sport | 2 | Kot na wysokim rowerze, Kot na siłowni |
| Modele rysujące | 2 | Rysujący rekin, Rysująca owca |
| Oficjalne instrukcje LEGO | 2 | Kijanka, Ślimak-latarka |
| Dinozaury | 2 | Smok na ramie, Smok z jeźdźcem |

![Zwierzęta LEGO WeDo 2.0 w katalogu: mini modele, główne modele, kroczące kot i kangur, rysujące rekin i owca](/assets/images/blog/lego-wedo-2-0-animals/animal-groups-pl.webp)

Każda karta otwiera instrukcję PDF z Google Drive, więc same instrukcje wymagają internetu. Listę modeli katalog pokazuje także offline.

## Jak wybrać zwierzę na lekcję

Katalog nie oznacza trudności ani czasu budowy. Łatwiej więc wybierać według tego, co ma się dziać na zajęciach.

- Rozgrzewka albo za mało hubów: mini modele. To małe figurki i w większości z nich w ogóle nie ma Smarthuba. Wszystkie 29 mini modeli, nie tylko zwierzęta, są w [osobnej kategorii](https://sivochka.com/lego-catalog/pl/c/mini-modeli/).
- Pełna lekcja z programowaniem: główne modele. Większość z nich ma Smarthub i silnik, więc po budowie jest co programować.
- Zwierzę ma chodzić, a nie jeździć: Kot i Kangur. Oba modele są też w kategorii [„Kroczące”](https://sivochka.com/lego-catalog/pl/c/krokuiuchi/), w której jest 31 instrukcji.
- Lekcja twórcza: Rysujący rekin i Rysująca owca. Takich modeli katalog ma dziewięć, w kategorii [„Modele rysujące”](https://sivochka.com/lego-catalog/pl/c/modeli-shcho-maliuiut/).

Przed lekcją otwórz PDF i sprawdź, ile ma kroków. Wtedy łatwiej ocenić, czy grupa zdąży w ciągu jednych zajęć.

Jeśli grupa chce akurat dinozaury, ptaki albo owady, mają one własne kategorie: [Dinozaury](https://sivochka.com/lego-catalog/pl/c/dynozavry/) (24 instrukcje), [Ptaki](https://sivochka.com/lego-catalog/pl/c/ptakhy/) (21) i [Owady](https://sivochka.com/lego-catalog/pl/c/komakhy/) (28).

## Ożywiamy zwierzę w Scratchu

Zwierzę z silnikiem da się zaprogramować w Scratchu 3 przez rozszerzenie [LEGO Education WeDo 2.0](https://scratch.mit.edu/wedo). Zestaw podstawowy 45300 zawiera Smarthub, silnik, czujnik ruchu i czujnik nachylenia, a hub ma dwa porty. Silnik i czujnik ruchu można więc podłączyć jednocześnie.

Czujnik ruchu przekazuje do Scratcha liczbę od 0 do 100: im bliżej dłoń, tym mniejsza liczba ([kod rozszerzenia WeDo 2.0 w Scratchu](https://github.com/scratchfoundation/scratch-vm/tree/develop/src/extensions/scratch3_wedo2)). Na tym opiera się reakcja zwierzęcia.

![Jak zwierzę LEGO WeDo 2.0 reaguje na dłoń: czujnik ruchu, blok Scratch „gdy dystans mniejszy niż 20”, silnik i światło huba](/assets/images/blog/lego-wedo-2-0-animals/how-it-reacts-pl.webp)

Pierwszy skrypt uruchamia się, gdy dłoń się zbliży: światło huba zmienia kolor, a silnik kręci się przez dwie sekundy.

{% capture sb %}
when distance [< v] (20)
set light color to (30)
turn [motor v] on for (2) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Zwierzę odpowiada, gdy ktoś zbliża dłoń" %}

Drugi skrypt utrzymuje zwierzę w ruchu, dopóki dłoń jest blisko, i zatrzymuje je, gdy tylko dłoń zniknie. Pętla „zawsze” cały czas sprawdza odległość.

{% capture sb %}
when flag clicked
forever
  if <(distance) < (20)> then
    turn [motor v] on
  else
    turn [motor v] off
  end
end
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Zwierzę porusza się, dopóki dłoń jest blisko" %}

Zadanie dla grupy: zmieńcie drugi skrypt tak, by zwierzę ruszało się tylko wtedy, gdy nikogo nie ma w pobliżu, i zamierało, kiedy ktoś zbliża dłoń. Na komputerze Scratch potrzebuje programu Scratch Link, by połączyć się z hubem. Jeśli huba nie ma na liście, pomoże [lista kontrolna połączenia WeDo 2.0](https://sivochka.com/pl/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Co zbudować dalej

Renifery Rudolf i Sven razem z innymi świątecznymi modelami są opisane we wpisie o [świątecznych modelach LEGO WeDo 2.0](https://sivochka.com/pl/blog/lego-wedo-2-0-christmas-models/), gdzie jest też Jingle Bells w Scratchu. Pozostałe instrukcje czekają w [katalogu LEGO WeDo 2.0](https://sivochka.com/lego-catalog/pl/). A jeśli dziecku spodobało się programowanie modelu i chce tworzyć własne gry, kolejny krok to [indywidualne lekcje Scratcha online](https://sivochka.com/pl/tutoring/scratch/).
