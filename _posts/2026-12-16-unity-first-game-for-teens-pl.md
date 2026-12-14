---
layout: "post"
title: "Unity dla nastolatka: pierwsza gra w jeden wieczór, plan dla rodziców"
description: "Unity dla nastolatka bez płatnego kursu: co sprawdzić w komputerze, jak zainstalować Unity 6.7 LTS i zrobić grę 2D z monetami w 2–3 godziny."
last_modified_at: null
date: "2026-12-16 10:00:00 +0200"
lang: "pl"
page_id: "unity-first-game-for-teens"
permalink: "/blog/unity-first-game-for-teens/"
excerpt: "Plan pierwszego wieczoru w Unity dla nastolatka: sprawdzenie komputera, Unity 6.7 LTS, gracz, monety i wynik w 2–3 godziny."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "csharp"
  - "gamedev"
  - "education"
  - "coding"
author: "ihor"
image: "/assets/images/blog/cards/unity-first-game-for-teens-pl.webp"
image_alt: "Okładka wpisu: Unity dla nastolatka, pierwsza gra w jeden wieczór"
focus_keyword: "unity dla nastolatków"
seo_title: "Unity dla nastolatków: pierwsza gra 2D w jeden wieczór"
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

Unity dla nastolatków najlepiej zacząć od małej gry, którą da się zrobić w jeden wieczór: kwadrat biega po ekranie i zbiera monety, a w konsoli rośnie wynik. Poniżej plan na 2–3 godziny. Można przejść go razem z dzieckiem albo dać go nastolatkowi i potem sprawdzić efekt w tabeli na końcu.

![Schemat pierwszej gry: kwadrat-gracz, żółte monety i wynik w oknie Console](/assets/images/blog/unity-first-game-for-teens/first-game-scene-pl.webp)

Sam nie skończyłem żadnego kursu poza Java Android. Każdy temat brałem osobno, we własnym tempie, w środku prawdziwego projektu. Dlatego tutaj też nie ma teorii na zapas: tylko edytor kodu i to, co pojawia się na ekranie.

## Co sprawdzić w komputerze przed startem

Unity 6 działa na Windows 10 (wersja 21H1 lub nowsza) i Windows 11, a także na macOS Ventura 13 i nowszych. Na Macu potrzebny jest procesor Apple M1 lub nowszy. Oficjalna dokumentacja zaleca co najmniej 8 GB RAM i pisze, że przy budowaniu gry edytor czyta i zapisuje bardzo dużo małych plików, więc szybki dysk, na przykład SSD, wyraźnie oszczędza czas ([wymagania systemowe Unity](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)).

Żeby nie sprawdzać kart graficznych i wersji ręcznie, otwórz [Can I Run Unity](https://sivochka.com/canirunUnity/pl/). Test w przeglądarce w kilka sekund pokaże, czy komputer udźwignie edytor.

Wybierz wersję oznaczoną LTS. 9 grudnia 2026 roku wyszła Unity 6.7 LTS, ostatnia wersja z rodziny Unity 6, a Unity obiecuje do niej dwa lata poprawek ([ogłoszenie Unity](https://unity.com/blog/unity-6.7-lts-is-now-available)). Na pierwszą grę to aż nadto.

## Krok 1. Unity Hub i pusty projekt 2D

1. Pobierz Unity Hub z unity.com i załóż darmowe konto.
2. W zakładce Installs kliknij Install Editor i wybierz Unity 6.7 LTS. Dodatkowe moduły do pierwszej gry nie są potrzebne, więc można je odznaczyć i zaoszczędzić kilka gigabajtów.
3. W zakładce Projects kliknij New project, wybierz szablon Universal 2D, nazwij projekt łacińskimi literami, na przykład `FirstGame`, i kliknij Create project.

Pierwsze otwarcie projektu trwa kilka minut. To normalne, Unity przygotowuje wtedy pliki.

## Krok 2. Gracz, który się porusza

W oknie Hierarchy kliknij prawym przyciskiem myszy, wybierz 2D Object, potem Sprites i Square. Zmień nazwę kwadratu na `Player`. W oknie Inspector:

- kliknij Add Component i dodaj `Rigidbody 2D`, ustaw Gravity Scale = 0 i w sekcji Constraints zaznacz Freeze Rotation Z;
- dodaj `Box Collider 2D`.

Teraz w oknie Project kliknij prawym przyciskiem, wybierz Create, potem Scripting i MonoBehaviour Script, i nazwij plik `PlayerMove`. Nazwa pliku musi być taka sama jak nazwa klasy w kodzie, inaczej Unity nie podepnie skryptu. Otwórz plik i zastąp cały tekst:

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerMove : MonoBehaviour
{
    public float speed = 5f;
    public int coins = 0;
    private Rigidbody2D body;

    void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        Keyboard keyboard = Keyboard.current;
        if (keyboard == null) return;

        Vector2 direction = Vector2.zero;
        if (keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed) direction.x -= 1f;
        if (keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed) direction.x += 1f;
        if (keyboard.sKey.isPressed || keyboard.downArrowKey.isPressed) direction.y -= 1f;
        if (keyboard.wKey.isPressed || keyboard.upArrowKey.isPressed) direction.y += 1f;

        body.linearVelocity = direction.normalized * speed;
    }
}
```

Zapisz plik i przeciągnij skrypt na `Player`. Kliknij Play na górze edytora: kwadrat powinien biegać na WASD i strzałkach. Linijka `coins` na razie nic nie robi, przyda się przy monetach.

Ten kod korzysta z nowego systemu wejścia (Input System), bo w nowych projektach Unity 6 jest on zainstalowany od razu. Kod ze starszych lekcji wideo, `Input.GetAxis("Horizontal")`, w projekcie, w którym włączony jest tylko nowy system, daje czerwony błąd `InvalidOperationException` w konsoli. Przez to nastolatki często myślą, że „wszystko się zepsuło”, choć po prostu wzięły lekcję pod inną wersję.

## Krok 3. Monety i wynik

Utwórz kolejny Square, nazwij go `Coin`, zmniejsz przez Scale do 0.5 i pomaluj na żółto w komponencie Sprite Renderer. Dodaj `Circle Collider 2D` i zaznacz w nim Is Trigger. Potem tak samo utwórz skrypt `Coin`:

```csharp
using UnityEngine;

public class Coin : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D other)
    {
        PlayerMove player = other.GetComponent<PlayerMove>();
        if (player != null)
        {
            player.coins++;
            Debug.Log("Monety: " + player.coins);
            Destroy(gameObject);
        }
    }
}
```

Moneta szuka skryptu `PlayerMove` na tym, kto jej dotknął. Jeśli go znajdzie, dodaje graczowi punkt i znika. Przeciągnij skrypt na monetę, skopiuj ją kilka razy (Ctrl+D, na Macu Cmd+D) i rozstaw po scenie. Kliknij Play, zbierz monety i zajrzyj do okna Console: wynik rośnie.

## Unity dla nastolatków: gdzie najczęściej się zacinają

Większość przystanków pierwszego wieczoru jest taka sama i każdy ma krótką przyczynę:

![Cztery typowe problemy pierwszego wieczoru w Unity i jak je naprawić](/assets/images/blog/unity-first-game-for-teens/where-teens-get-stuck-pl.webp)

| Co widzi dziecko | Dlaczego | Co zrobić |
|---|---|---|
| Skrypt nie daje się dodać do obiektu | Nazwa pliku i klasy są różne | Zmienić nazwę pliku albo klasy, żeby się zgadzały |
| Czerwony błąd o Input | Kod ze starej lekcji | Wziąć kod z kroku 2 |
| Moneta nie znika | Na monecie wyłączone Is Trigger albo gracz nie ma Rigidbody 2D | Sprawdzić zaznaczenie w colliderze monety i komponenty gracza |
| Kwadrat spada w dół | Gravity Scale nie jest 0 | Ustawić 0 w Rigidbody 2D |

Kiedy dziecko utknie, dzielę zadanie na małe kroki i przechodzę każdy osobno. Tu tak samo: jeśli monety nie działają, najpierw upewnij się, że gracz po prostu się porusza, a dopiero potem szukaj błędu w monetach.

## Zapisz projekt dziś, a nie później

Unity zapisuje scenę dopiero po Ctrl+S (na Macu Cmd+S), a skrypty zapisują się osobno w edytorze kodu. Dzieci prawie nigdy same nie robią kopii zapasowych i dotyczy to wszystkiego: Scratcha, Unity, Pythona, Blendera. To bardzo częsty problem. Na koniec wieczoru zamknij Unity i skopiuj folder projektu na pendrive albo do chmury.

## Co rodzice mogą sprawdzić po pierwszym wieczorze

| Sprawdzenie | Jak wygląda „gotowe” |
|---|---|
| Unity otwiera się bez błędów | Projekt startuje, w Console nie ma czerwonych linijek |
| Gracz się porusza | Kwadrat słucha WASD i strzałek |
| Monety się zbierają | Znikają, a w Console rośnie wynik |
| Dziecko tłumaczy swój kod | Potrafi pokazać, gdzie jest prędkość i gdzie dodaje się punkt |

Jeśli wszystkie cztery punkty się zgadzają, kolejny wieczór można poświęcić na licznik czasu, wynik na ekranie przez TextMeshPro albo prostego przeciwnika. Jak wygląda nauka Unity bez slajdów, na własnym projekcie, opisałem we wpisie o [mentoringu z Unity i C# dla dzieci](https://sivochka.com/pl/blog/unity-csharp-mentoring-for-kids/). A jeśli chcesz iść szybciej, od razu w stronę własnej gry, zobacz, jak wyglądają [indywidualne zajęcia z Unity i C#](https://sivochka.com/pl/tutoring/unity/).
