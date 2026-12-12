---
layout: "post"
title: "Czym otworzyć plik .sb3: Scratch online, offline i na tablecie"
description: "Plik .sb3 to projekt Scratch 3. Jak otworzyć go w przeglądarce, w aplikacji Scratch bez internetu, na tablecie i jak zobaczyć skrypty jako kod Python."
last_modified_at: null
date: "2026-12-13 10:00:00 +0200"
lang: "pl"
page_id: "how-to-open-sb3-file"
permalink: "/blog/how-to-open-sb3-file/"
excerpt: "Dziecko przyniosło grę ze szkoły, a na komputerze leży niezrozumiały plik .sb3. To projekt Scratch 3 i otwiera się w minutę: oto 4 sposoby."
category: "education"
categories:
  - "education"
tags:
  - "scratch"
  - "education"
  - "tools"
author: "ihor"
image: "/assets/images/blog/cards/how-to-open-sb3-file-pl.webp"
image_alt: "Czym otworzyć plik .sb3: 4 sposoby na projekt Scratch"
focus_keyword: "czym otworzyć plik sb3"
seo_title: "Czym otworzyć plik .sb3: 4 sposoby na projekt Scratch"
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

Dziecko przysłało grę ze szkoły, nauczyciel wrzucił zadanie na czat, a na komputerze leży niezrozumiały plik z rozszerzeniem `.sb3`. Czym otworzyć plik .sb3? To projekt Scratch 3 i otwiera się w minutę: w przeglądarce, w darmowej aplikacji Scratch albo w narzędziu, które pokazuje skrypty jako tekst.

![Cztery sposoby otwarcia pliku .sb3: przeglądarka, aplikacja Scratch, tablet i pyScratch](/assets/images/blog/how-to-open-sb3-file/sb3-four-ways-pl.webp)

## Czym jest plik .sb3 i co ma w środku

`.sb3` to zwykłe archiwum ZIP z własnym rozszerzeniem ([opis formatu na FileInfo](https://fileinfo.com/extension/sb3)). W środku leży plik `project.json` ze skryptami, zmiennymi i nazwami, a obok kostiumy duszków i dźwięki jako osobne pliki. Dlatego Windows nie wie, co z nim zrobić: dla takiego archiwum nie ma przypisanego domyślnego programu.

![Co jest w pliku .sb3: project.json, kostiumy i dźwięki w jednym archiwum ZIP](/assets/images/blog/how-to-open-sb3-file/sb3-inside-pl.webp)

Starsze projekty Scratch 2 mają rozszerzenie `.sb2`, a jeszcze starsze `.sb`. Obecny edytor Scratch otwiera także je.

## Sposób 1. Edytor Scratch w przeglądarce

Najprostsza droga, działa na Windows, macOS, Linux i Chromebookach:

1. Otwórz [edytor Scratch](https://scratch.mit.edu/projects/editor/). Logowanie nie jest potrzebne.
2. W menu Plik wybierz „Wczytaj ze swojego komputera”.
3. Wskaż plik `.sb3`. Jeśli Scratch zapyta, czy zastąpić bieżący projekt, potwierdź.

Po zmianach zapisz projekt z powrotem na komputerze przez Plik → Zapisz na swoim komputerze. Bez konta nie ma kopii online, więc plik na dysku to właśnie twoja gra.

## Sposób 2. Aplikacja Scratch bez internetu

Jeśli internet jest niestabilny albo go nie ma, zainstaluj [edytor Scratch offline](https://scratch.mit.edu/download). Jest darmowy, dostępny na Windows, macOS, ChromeOS i tablety z Androidem. Plik otwiera się tak samo, przez menu Plik.

Edytor offline ratuje też wtedy, gdy strona Scratch nie chce zapisać projektu. Na lekcjach w takiej sytuacji po prostu zapisujemy grę jako `.sb3` i wtedy przynajmniej wszystko jest bezpieczne. Krok po kroku opisałem to w artykule [Projekt Scratch nie chce się zapisać](https://sivochka.com/pl/blog/scratch-project-wont-save/).

## Sposób 3. Na tablecie i telefonie

Osobnej aplikacji Scratch na iPada nie ma (ScratchJr to inny program, dla młodszych dzieci), ale edytor działa w przeglądarce: otwórz stronę, stuknij Plik i wybierz `.sb3` z aplikacji Pliki. Na tablecie z Androidem możesz użyć przeglądarki albo aplikacji.

Telefon do Scratcha się nie nadaje: bloki są malutkie, scena mała. Lepiej zapisać plik na telefonie i otworzyć go później na komputerze albo tablecie.

## Sposób 4. Zobaczyć skrypty .sb3 jako kod Python

Czasem nie trzeba otwierać projektu w Scratchu, wystarczy zrozumieć, co w nim jest. Na przykład gdy dziecko przechodzi na Pythona i chce zobaczyć swoją grę jako tekst. Właśnie dlatego zrobiłem [pyScratch](https://sivochka.com/pyScratch/pl/). Przeciągnij `.sb3` na stronę, wybierz duszka, a skrypty pojawią się jako kod w stylu Pythona obok tych samych bloków Scratch. Zakładka „Inspektor (.sb3)” pokaże też, ile projekt ma duszków i dźwięków oraz który plik waży najwięcej.

Tak to wygląda na małej grze-klikerze, którą dzieci często składają na pierwszych zajęciach. Po lewej skrypty jako tekst, po prawej te same bloki Scratch. Kliknij „Uruchom na scenie” i poklikaj w duszka: przy dziesiątym kliknięciu powie „Wygrana!”.

{% capture py %}
@when_flag_clicked
def main():
    punkty = 0
    goto(0, 0)
    say("Kliknij mnie!", 2)

@when_this_sprite_clicked
def on_sprite_clicked():
    punkty += 1
    change_size(10)
    wait(0.1)
    change_size(-10)
    if punkty == 10:
        say("Wygrana!", 2)
{% endcapture %}
{% capture sb %}
when flag clicked
set [punkty v] to (0)
go to x: (0) y: (0)
say [Kliknij mnie!] for (2) seconds

when this sprite clicked
change [punkty v] by (1)
change size by (10)
wait (0.1) seconds
change size by (-10)
if <(punkty) = (10)> then
  say [Wygrana!] for (2) seconds
end
{% endcapture %}
{% include py-scratch.html python=py blocks=sb %}

![Zakładka Inspektor (.sb3) w pyScratch: duszki, dźwięki, rozmiar project.json i lista plików projektu](/assets/images/blog/pyscratch-inspector.webp)

Między Scratchem a Pythonem zawsze była przepaść, a pyScratch ma być najprzyjaźniejszym krokiem przez nią. Uczciwie o ograniczeniach: działa jeszcze w trybie testowym i nie odtwarza Scratcha jeden do jednego. Plik jest przetwarzany w przeglądarce i nigdzie nie jest wysyłany, ale oryginał `.sb3` i tak trzymaj osobno.

## Dlaczego plik .sb3 się nie otwiera

| Co się dzieje | Prawdopodobna przyczyna | Co zrobić |
|---|---|---|
| Windows prosi o wybór programu | Podwójne kliknięcie pliku | Otwierać przez menu Plik w Scratchu |
| Scratch pisze, że nie udało się wczytać projektu | Plik jest uszkodzony albo nie pobrał się do końca | Poprosić o plik jeszcze raz, w archiwum |
| Nazwa kończy się na `.sb3.zip` albo `.zip` | Komunikator lub poczta zmieniły rozszerzenie | Zmienić nazwę z powrotem na `.sb3` |
| Projekt się otworzył, ale bez dźwięków lub kostiumów | Za duże pliki w środku | Sprawdzić rozmiary w inspektorze pyScratch |

## Jeden nawyk, który chroni projekty

Dzieci prawie nigdy nie robią kopii lokalnej bez przypomnienia. To powszechny problem i nie tylko w Scratchu. Na koniec każdych zajęć zapisz grę jako `.sb3` i odłóż plik zawsze do tego samego folderu. Jeśli dziecko wyrosło już z bloków i pyta, co dalej, zobacz, jak wyglądają [zajęcia ze Scratcha i przejścia na Pythona](https://sivochka.com/pl/tutoring/scratch/).
