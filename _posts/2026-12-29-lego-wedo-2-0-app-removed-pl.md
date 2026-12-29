---
layout: "post"
title: "Aplikacja LEGO WeDo 2.0 zniknęła ze sklepów: co robić"
description: "Aplikacja LEGO WeDo 2.0 zniknęła z Google Play i App Store. Zestawy działają bez niej: plik APK na tablecie z Androidem albo Scratch na komputerze."
last_modified_at: null
date: "2026-12-29 10:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-app-removed"
permalink: "/blog/lego-wedo-2-0-app-removed/"
excerpt: "Aplikacja LEGO WeDo 2.0 zniknęła ze sklepów, ale zestawy działają. Dwa sposoby, z których korzystam na zajęciach: APK na tablecie i Scratch na komputerze."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
focus_keyword: "aplikacja lego wedo 2.0"
seo_title: "Aplikacja LEGO WeDo 2.0 zniknęła: APK albo Scratch"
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
image: "/assets/images/blog/cards/lego-wedo-2-0-app-removed-pl.webp"
image_alt: "Aplikacja LEGO WeDo 2.0 zniknęła: APK albo Scratch"
---
Zestaw leży na stole, hub mruga, a aplikacja LEGO WeDo 2.0 nie wyświetla się w Google Play. LEGO obiecywało, że zostanie w sklepach do 31 lipca 2026 roku. Teraz nie ma jej ani w Google Play, ani w App Store.

Sam zestaw się od tego nie zepsuł. Pracuję z WeDo w klasach 1–6 i u mnie wszystko działa na dwa sposoby: aplikacja LEGO z pliku APK na tabletach z Androidem oraz Scratch na komputerze. Wyrzucać zestawy? Po co? Dzieci je uwielbiają, nawet szóstoklasiści.

## Czym zastąpić aplikację LEGO WeDo 2.0

| Co masz | Co zainstalować | O czym pamiętać |
|---|---|---|
| Tablet z Androidem | Aplikacja LEGO z pliku APK | Obrazkowe bloki, które dzieci już znają, ale bez aktualizacji |
| Komputer z Windows lub Mac | Scratch i Scratch Link | Potrzebny Bluetooth oraz Windows 10 (kompilacja 17763) lub macOS 10.15 albo nowsze |
| Tablet z Androidem bez APK | Aplikacja Scratch z Google Play | Scratch Link nie jest potrzebny |
| iPad | Stara aplikacja LEGO, jeśli nadal jest zainstalowana | Nie usuwaj jej. Na iPadzie tego nie sprawdzałem |

W aplikacji LEGO program układa się z obrazków, prawie nic nie trzeba czytać. W Scratchu bloki mają tekst, za to do robota można dodać własną grę na ekranie.

## APK na tablecie z Androidem

APK to plik, z którego Android instaluje program bez sklepu. Na moich tabletach WeDo 2.0 jest zainstalowane właśnie tak i działa.

1. Sprawdź, czy aplikacja nie została na którymś ze starszych tabletów. Jeśli jest, nie usuwaj jej i nie przywracaj tego tabletu do ustawień fabrycznych.
2. Jeśli nigdzie jej nie ma, weź APK ze znanego archiwum. Na przykład na [APKMirror](https://www.apkmirror.com/apk/lego-education/wedo-2-0-lego-education/) jest wersja 1.10.259. To nie jest strona LEGO, więc pobieraj plik tylko ze źródła, któremu ufasz.
3. Otwórz plik na tablecie. Android zapyta, czy zezwolić na instalację z tego źródła. Zezwól, zainstaluj program, a potem wyłącz to zezwolenie.
4. Włącz Bluetooth i lokalizację, połącz jeden hub i uruchom silnik.
5. Dopiero wtedy instaluj na pozostałych tabletach.

Omijaj strony, które razem z APK proponują „downloader” albo „zmodyfikowaną wersję”. Jeśli tablety należą do szkoły, najpierw porozmawiaj z osobą, która za nie odpowiada.

Jest jeszcze jeden powód, żeby nie zwlekać. Google wprowadza [weryfikację deweloperów Androida](https://developer.android.com/developer-verification) i zapowiada, że w 2027 roku obejmie ona cały świat. Instalowanie programów spoza sklepu nadal będzie możliwe, ale przy niezweryfikowanych deweloperach kroków będzie więcej.

## Scratch na komputerze

Scratch obsługuje WeDo 2.0 przez wbudowane rozszerzenie, więc aplikacja LEGO w ogóle nie jest tu potrzebna. U mnie na PC ten duet działa świetnie.

1. Zainstaluj [Scratch Link](https://scratch.mit.edu/download/scratch-link) i uruchom go. Musi działać przez cały czas, gdy korzystasz z huba.
2. Otwórz [edytor Scratcha](https://scratch.mit.edu/projects/editor/).
3. Kliknij „Dodaj rozszerzenie” w lewym dolnym rogu i wybierz LEGO Education WeDo 2.0.
4. Naciśnij zielony przycisk na hubie i wybierz go z listy.

Sprawdź połączenie na czymś wesołym. Ten skrypt jest dla auta: rusza powoli, przyspiesza i się zatrzymuje.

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
{% include py-scratch.html blocks=sb run=false caption="Auto rusza powoli, przyspiesza i się zatrzymuje" %}

Huba nie ma na liście? Przejdź przez [sześć testów Bluetooth](https://sivochka.com/pl/blog/lego-wedo-2-0-bluetooth-not-connecting/).

## Skąd wziąć instrukcje, skoro w Scratchu ich nie ma

Scratch steruje robotem, ale nie pokazuje, jak go zbudować. Dlatego zrobiłem [katalog LEGO WeDo 2.0](https://sivochka.com/lego-catalog/pl/) z 582 instrukcjami. Przeglądanie plików PDF jeden po drugim jest mało czytelne, a budowanie modelu, który wybrałem ja, dzieciom się nie podoba. Niech patrzą na zdjęcia i wybierają same.

Najczęściej budowano u mnie Batmobil. Jest dość prosty i wszyscy od razu go poznają. Można zacząć od [Batmobilu ze skrzydłami](https://sivochka.com/lego-catalog/pl/m/betmobil-z-krylamy/): ma hub i silnik, więc skrypt powyżej się przyda. Zimą dobrze sprawdzają się [choinki](https://sivochka.com/pl/blog/lego-wedo-2-0-christmas-models/).

## Na co naprawdę trzeba uważać

Najbardziej cierpią najmniejsze elementy: gubią się i łamią. Policz je teraz, zanim zestawy trafią do grupy, i odłóż osobno.

A potem weź jeden tablet lub laptop, jeden hub i jeden silnik. Jeśli silnik się obrócił, na spisanie reszty zestawów też jest za wcześnie.

Kiedy dziecko zechce więcej, niż potrafi silnik, zobacz, jak wyglądają moje [zajęcia ze Scratcha](https://sivochka.com/pl/tutoring/scratch/).
