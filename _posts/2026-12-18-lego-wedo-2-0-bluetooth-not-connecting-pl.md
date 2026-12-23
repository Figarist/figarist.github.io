---
layout: "post"
title: "LEGO WeDo 2.0 nie łączy się przez Bluetooth: co sprawdzić"
description: "Smarthub LEGO WeDo 2.0 nie pojawia się w aplikacji ani w Scratchu? Co znaczy światło na hubie, baterie, uprawnienia Bluetooth i kilka hubów w klasie."
last_modified_at: null
date: "2026-12-18 10:00:00 +0200"
lang: "pl"
page_id: "lego-wedo-2-0-bluetooth-not-connecting"
permalink: "/blog/lego-wedo-2-0-bluetooth-not-connecting/"
excerpt: "Robot zbudowany, zielony przycisk wciśnięty, a tablet nie widzi huba. Ta kolejność sprawdzania usuwa większość problemów z Bluetooth w WeDo 2.0 w kilka minut."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-bluetooth-not-connecting-pl.webp"
image_alt: "LEGO WeDo 2.0 nie łączy się przez Bluetooth: co sprawdzić"
focus_keyword: "lego wedo 2.0 nie łączy się"
seo_title: "LEGO WeDo 2.0 nie łączy się przez Bluetooth: 6 kroków"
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

Model zbudowany, dzieci wciskają zielony przycisk na smarthubie LEGO WeDo 2.0, a tablet czy laptop go nie widzi. Kiedy LEGO WeDo 2.0 nie łączy się, przyczyna prawie zawsze leży w jednym z sześciu miejsc: baterie, cudze połączenie, systemowe menu Bluetooth, uprawnienia, Scratch Link albo pomyłka przy kilku hubach. Sprawdzajcie je właśnie w tej kolejności.

![Kolejność sprawdzania, gdy LEGO WeDo 2.0 się nie łączy: baterie, światło huba, systemowy Bluetooth, uprawnienia, Scratch, kilka hubów](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-check-order-pl.webp)

## Co oznacza światło na smarthubie

Smarthub WeDo 2.0 pokazuje swój stan kolorem diody. Według [instrukcji sprzętowej huba](https://manualmachine.com/legosystems/19071/11344426-hw-manual): migające białe światło znaczy „czekam na połączenie”, niebieskie znaczy „już połączony”, a migające pomarańczowe pojawia się, gdy silnik pracuje na granicy mocy.

![Światło na smarthubie WeDo 2.0: białe miga, niebieskie, pomarańczowe miga, nie świeci](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-hub-light-pl.webp)

| Co widać na hubie | Co to znaczy | Co zrobić |
|---|---|---|
| Białe, miga | Hub czeka na połączenie | Otworzyć okno połączenia w aplikacji i wybrać hub |
| Niebieskie, świeci | Hub jest już połączony z jakimś urządzeniem | Znaleźć urządzenie, które go „trzyma”, albo wyjąć baterię na kilka sekund |
| Pomarańczowe, miga | Silnikowi brakuje zasilania | Nowe baterie, mniej silników na jeden hub |
| Nic | Brak zasilania | Sprawdzić baterie i ich ułożenie |

## Krok 1. Baterie

Smarthub działa na dwóch bateriach AA albo na firmowym akumulatorze LEGO Education ([FAQ LEGO Education](https://education.lego.com/en-us/support/wedo-2/faqs)). Słabe baterie dają dziwne objawy: hub niby się włącza, ale połączenie się zrywa. Ta sama strona FAQ opisuje jeszcze jedną pułapkę: hub bez zasilania może wisieć w oknie połączenia nawet minutę, więc lista na ekranie czasem pokazuje hub, którego już nie ma.

Trzymajcie przy zestawie zapasową parę naładowanych AA. To tańsze niż pięć minut czekania całej klasy.

## Krok 2. Hub jest połączony z kimś innym

Niebieskie światło znaczy, że hub jest zajęty. W klasie to zwykle sąsiednia ławka, która złapała cudzego robota, albo laptop zostawiony po poprzedniej lekcji. Odłączcie hub w tej aplikacji, w której jest połączony. Jeśli nie da się jej znaleźć, wyjmijcie jedną baterię na kilka sekund: hub się wyłączy, połączenie zostanie przerwane, a po ponownym wciśnięciu zielonego przycisku znów zacznie migać na biało.

## Krok 3. Systemowe menu Bluetooth

Hub WeDo 2.0 łączy się w samym programie, a nie jak słuchawki w ustawieniach systemu. Na Windows 10 aplikacja WeDo 2.0 sama poprosi o zgodę na parowanie: wystarczy kliknąć „Zezwól”. Jeśli hub nadal się nie pojawia, LEGO radzi [usunąć stare sparowane huby](https://education.lego.com/en-us/product-resources/wedo-2/troubleshooting/how-to-connect-to-the-smarthub) w „Ustawienia → Urządzenia → Bluetooth” i połączyć je ponownie z programu.

Na Chromebooku LEGO zaleca: wyłączyć Bluetooth, odczekać dwie sekundy, włączyć go z powrotem, zamknąć WeDo 2.0 i usunąć stare urządzenia w ustawieniach Bluetooth. Nadal nic? Uruchomić Chromebooka ponownie.

## Krok 4. Urządzenie i uprawnienia

Hub potrzebuje Bluetooth 4.0 (Bluetooth Low Energy). Oto co najczęściej przeszkadza na różnych urządzeniach:

| Urządzenie | Typowa przyczyna | Co zrobić |
|---|---|---|
| Laptop z Windows 10 lub 11 | Brak Bluetooth 4.0 (BLE) | Sprawdzić specyfikację laptopa; w „Menedżerze urządzeń” powinien być Microsoft Bluetooth LE Enumerator |
| Tablet z Androidem | Wyłączona lokalizacja | Włączyć lokalizację i dać aplikacji dostęp: starsze wersje Androida bez niej nie szukają urządzeń Bluetooth |
| iPad lub Mac | Aplikacja nie ma dostępu do Bluetooth | „Ustawienia → Prywatność i ochrona → Bluetooth”, włączyć dla WeDo 2.0 lub Scratch Link |
| Stary komputer z Windows 7 | Potrzebny adapter BLED112 | LEGO zaleca z nim tylko jeden hub |

W [wymaganiach systemowych WeDo 2.0](https://education.lego.com/en-us/product-resources/wedo-2/downloads/system-requirements/) LEGO osobno zaznacza, że tablety Amazon Fire nie są obsługiwane, a niektóre tanie tablety z Androidem mogą w ogóle nie działać. Jeśli jedno urządzenie nie widzi huba, a drugie widzi, problem leży w urządzeniu.

## Krok 5. WeDo 2.0 w Scratchu

Na komputerze Scratch 3 potrzebuje darmowego programu [Scratch Link](https://scratch.mit.edu/download/scratch-link), który musi być uruchomiony przez cały czas pracy z hubem. Według [twórców programu](https://github.com/scratchfoundation/scratch-link) Scratch Link działa na Windows 10 (kompilacja 17763 lub nowsza) i macOS 10.15 Catalina lub nowszym. Starszego komputera nie da się w ten sposób połączyć ze Scratchem, nawet jeśli aplikacja WeDo 2.0 jeszcze na nim działa.

Tablety z Androidem i Chromebooki nie potrzebują Scratch Link: mają aplikację Scratch. Ale na liście urządzeń hub nie nazywa się WeDo, tylko `LPF2 Smart Hub 2 I/O` ([pomoc Scratcha](https://mitscratch.freshdesk.com/en/support/solutions/articles/4000177776)). Przez tę nazwę wiele osób myśli, że huba nie ma na liście.

Gdy hub się połączy, sprawdźcie połączenie najkrótszym skryptem. Podłączcie silnik i kliknijcie zieloną flagę: światło huba zmieni kolor, a silnik obróci się przez sekundę.

{% capture sb %}
when flag clicked
set light color to (50)
turn [motor v] on for (1) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="Test połączenia: jeśli światło zmieniło kolor i silnik się obrócił, hub jest połączony" %}

Jeśli światło się zmieniło, a silnik stoi, Bluetooth działa, a problem tkwi w silniku albo kablu. Sprawdźcie, czy wtyczka jest wciśnięta do końca.

## Krok 6. Kilka hubów w jednej klasie

Na ekranie wszystkie huby wyglądają tak samo, dlatego LEGO radzi oznaczyć każdy z nich i zmienić mu nazwę w aplikacji przed lekcją. Zmiana nazwy: połączyć hub w Centrum połączeń, przytrzymać jego nazwę i wpisać nową, na przykład „Pudełko 3”. Na pudełko nakleić ten sam numer.

Jeszcze jedno ograniczenie z FAQ LEGO: do jednego urządzenia można jednocześnie podłączyć do trzech hubów, a z adapterem BLED112 tylko jeden.

## LEGO WeDo 2.0 nie łączy się nawet po wszystkich krokach

Zamknijcie aplikację WeDo 2.0 albo Scratcha, wyłączcie i włączcie Bluetooth, uruchomcie program ponownie i powtórzcie wszystko od kroku 1. Warto też wiedzieć, że LEGO przeniosło WeDo 2.0 do działu [oprogramowania dla wycofanych produktów](https://education.lego.com/en-us/downloads/retiredproducts/): aplikację nadal można pobrać, ale na nowe aktualizacje nie ma co liczyć. Pod tym względem Scratch jest dla WeDo 2.0 pewniejszy.

Gdy połączenie działa, model na kolejne zajęcia łatwo wybrać w [katalogu LEGO WeDo 2.0](https://sivochka.com/lego-catalog/pl/). A jeśli dziecko chce już samo programować robota, zobaczcie, jak wyglądają [zajęcia ze Scratcha](https://sivochka.com/pl/tutoring/scratch/).
