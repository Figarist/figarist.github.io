---
layout: "post"
title: "Samochody LEGO WeDo 2.0: 54 instrukcje budowy i program w Scratch"
description: "54 samochody i motocykle LEGO WeDo 2.0 w PDF, od jeepa po Formułę 1. Do tego program w Scratch, dzięki któremu auto samo hamuje przed ścianą."
last_modified_at: null
date: "2026-12-25 10:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-car-models"
permalink: "/blog/lego-wedo-2-0-car-models/"
excerpt: "Jeep, monster truck, Formuła 1 i jeszcze 51 samochodów LEGO WeDo 2.0 w PDF. Do tego dwa proste programy w Scratch: auto hamuje przed ścianą i jeździ ze strzałek klawiatury."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-car-models-pl.webp"
image_alt: "Samochody LEGO WeDo 2.0: 54 instrukcje budowy i program w Scratch"
focus_keyword: "samochody lego wedo 2.0"
seo_title: "Samochody LEGO WeDo 2.0: 54 instrukcje PDF i program Scratch"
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

Samochody LEGO WeDo 2.0 dzieci często budują jako pierwsze: jeden silnik, cztery koła i model już jedzie. W katalogu jest dla nich osobna kategoria [„Samochody, motocykle”](https://sivochka.com/lego-catalog/pl/c/avtomobili-mototsykly/): 54 instrukcje budowy w PDF, za darmo i bez rejestracji. Poniżej przykłady tego, co tam jest, i dwa programy w Scratch, dzięki którym auto staje się prawdziwym robotem.

## Jakie samochody LEGO WeDo 2.0 są w katalogu

![Osiem samochodów z katalogu LEGO WeDo 2.0: Samochodzik, Samochód wyścigowy, Formuła 1, Monster truck, Jeep, Laweta, Buggy, Motocykl](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-models-pl.webp)

Wszystkie 54 instrukcje dzielą się na cztery rodzaje — w tabeli przykłady z każdego z nich:

| Rodzaj | Modele |
|---|---|
| Osobowe | Samochód, Samochodzik, Samochód Tesla, Samochód terenowy „Gelik”, Limuzyna, Samochód retro, Kabriolet, Pokaz samochodowy |
| Szybkie | Samochód wyścigowy z białą karoserią, Formuła 1, Supersamochód, Dragster, Hot rod, Batmobil, Samochodzik dwubiegowy |
| Terenowe i ciężarowe | Zamknięty jeep, Samochód terenowy, Hummer, Buggy, Monster truck, Ciężarówka, Laweta, Łazik |
| Motocykle | Motocykl, Motocyklista, Chopper, Trajka, Skuter |

Każda karta otwiera instrukcję PDF w przeglądarce, na laptopie, tablecie lub telefonie. Kilka podpowiedzi, od czego zacząć:

- Zamknięty jeep i Kabriolet są też w kategorii „Modele bez Smart Hub”. Przydają się, gdy w klasie jest mniej hubów niż grup.
- Samochód wyścigowy z białą karoserią jest też w dziale „Oficjalne instrukcje LEGO”.
- Dla tych, którym zależy na szybkości: Dragster, Formuła 1 i Samochodzik dwubiegowy.

## Jak auto WeDo 2.0 jeździ i widzi ścianę

W zestawie podstawowym LEGO Education WeDo 2.0 (45300) jest Smart Hub, jeden średni silnik, czujnik ruchu i czujnik nachylenia. W samochodzie silnik kręci kołami, a czujnik ruchu najlepiej zamocować z przodu, tak żeby patrzył przed siebie.

Model można programować w aplikacji WeDo 2.0 albo w Scratch 3 z rozszerzeniem LEGO Education WeDo 2.0. Scratch potrzebuje na komputerze programu Scratch Link. Przykłady poniżej są dla Scratch.

## Program 1: auto samo hamuje przed ścianą

Pierwszy skrypt uruchamia silnik. Blok „Ustaw moc silnika” nie tylko ustawia moc, ale od razu włącza silnik, więc osobny blok „Włącz silnik” nie jest tu potrzebny. Drugi skrypt czeka, aż czujnik ruchu zobaczy ścianę, i wyłącza silnik.

{% capture sb %}
when flag clicked
set [motor v] direction to [this way v]
set [motor v] power to (60)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Auto jedzie do przodu i wyłącza silnik, gdy ściana jest bliżej niż 20" %}

![Jak auto hamuje przed ścianą: zielona flaga, czujnik ruchu z przodu, odległość mniejsza niż 20, silnik wyłączony](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-stop-pl.webp)

Liczbę 20 warto dobrać do własnego modelu. Czujnik zwraca liczbę od 0 do 100, a im bliżej jest przedmiot, tym mniejsza liczba. Kliknij blok „odległość” w palecie rozszerzenia, a Scratch pokaże bieżącą wartość: widać wtedy, przy jakiej liczbie auto jeszcze zdąży się zatrzymać. Jeśli auto pojechało do tyłu, zmień w pierwszym skrypcie kierunek obrotu silnika na przeciwny.

## Program 2: sterowanie strzałkami klawiatury

Strzałka w górę wiezie auto do przodu, strzałka w dół do tyłu, a spacja je zatrzymuje.

{% capture sb %}
when [up arrow v] key pressed
set [motor v] direction to [this way v]
turn [motor v] on

when [down arrow v] key pressed
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Do przodu, do tyłu i stop ze strzałek i spacji" %}

Oba programy mogą być w jednym projekcie. Wtedy auto jeździ z klawiatury, ale i tak samo hamuje przed ścianą.

## Dlaczego auto nie jedzie bardzo wolno

Moc w Scratch to liczba od 0 do 100, ale hub WeDo 2.0 nie kręci silnikiem słabiej niż mniej więcej na jedną trzecią mocy. Scratch sam przelicza każdą liczbę od 1 do 100 na zakres od 30 do 100, więc moc 10 i 20 prawie się nie różnią. Jeśli potrzebne jest bardzo wolne auto, to już sprawa mechaniki, a nie programu.

Jeszcze jedno ograniczenie: blok „Włącz silnik na … sekund” działa najwyżej 15 sekund, nawet jeśli wpiszesz większą liczbę.

## Gra dla grupy: kto zatrzyma się bliżej ściany

Gdy kilka aut jest gotowych, można zrobić proste zawody. Wszyscy startują w tej samej odległości od ściany, a wygrywa auto, które zatrzyma się najbliżej niej i jej nie dotknie. Żeby wygrać, trzeba zmieniać i liczbę w bloku „Gdy dystans”, i moc. Więcej modeli do takich gier jest w kategorii [„Modele konkursowe”](https://sivochka.com/lego-catalog/pl/c/modeli-dlia-zmahan/).

Jeśli hub nie łączy się ze Scratch, przejdź po kolei przez sprawdzenia z poradnika [LEGO WeDo 2.0 nie łączy się przez Bluetooth](https://sivochka.com/pl/blog/lego-wedo-2-0-bluetooth-not-connecting/). Cały [katalog LEGO WeDo 2.0](https://sivochka.com/lego-catalog/pl/) to 582 instrukcje w 26 kategoriach.
