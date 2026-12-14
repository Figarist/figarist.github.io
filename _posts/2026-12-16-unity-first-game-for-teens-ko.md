---
layout: "post"
title: "청소년 유니티 입문: 하룻저녁에 만드는 첫 2D 게임"
description: "청소년과 부모님을 위한 유니티 입문: 컴퓨터 사양 확인, Unity 6.7 LTS 설치, 코인을 모으는 2D 게임을 2~3시간 안에 만드는 방법."
last_modified_at: null
date: "2026-12-16 10:00:00 +0200"
lang: "ko"
page_id: "unity-first-game-for-teens"
permalink: "/blog/unity-first-game-for-teens/"
excerpt: "청소년의 유니티 첫날 저녁 계획: 컴퓨터 확인, Unity 6.7 LTS 설치, 플레이어와 코인, 점수까지 2~3시간."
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
image: "/assets/images/blog/cards/unity-first-game-for-teens-ko.webp"
image_alt: "글 표지: 청소년 유니티 입문, 하룻저녁에 만드는 첫 게임"
focus_keyword: "청소년 유니티"
seo_title: "청소년 유니티 입문: 첫 2D 게임 하룻저녁에 만들기"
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

청소년 유니티 입문은 하룻저녁에 끝낼 수 있는 작은 게임으로 시작하는 것이 가장 좋습니다. 네모가 화면을 돌아다니며 코인을 모으고, 콘솔에 점수가 올라가는 게임입니다. 아래는 2~3시간짜리 계획입니다. 부모님이 아이와 함께 따라 해도 되고, 아이에게 맡긴 뒤 마지막 표로 결과를 확인해도 됩니다.

![첫 게임 구성도: 네모 플레이어, 노란 코인, Console 창의 점수](/assets/images/blog/unity-first-game-for-teens/first-game-scene-ko.webp)

저는 Java Android 과정 하나를 빼면 끝까지 들은 강의가 없습니다. 주제마다 따로, 제 속도로, 실제 프로젝트 안에서 익혔습니다. 그래서 여기서도 이론을 먼저 늘어놓지 않습니다. 코드 편집기와 화면에 나오는 결과만 있습니다.

## 시작 전에 컴퓨터 확인하기

Unity 6는 Windows 10(21H1 이상)과 Windows 11, 그리고 macOS Ventura 13 이상에서 돌아갑니다. Mac은 Apple M1 이상 칩이 필요합니다. 공식 문서는 RAM을 최소 8GB 권장하고, 게임을 빌드할 때 에디터가 작은 파일을 아주 많이 읽고 쓴다고 설명합니다. 그래서 SSD 같은 빠른 저장장치가 시간을 꽤 줄여 줍니다([Unity 시스템 요구 사항](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)).

그래픽카드와 버전을 직접 따져 보기 번거롭다면 [Can I Run Unity](https://sivochka.com/canirunUnity/ko/)를 열어 보세요. 브라우저 테스트가 몇 초 만에 이 컴퓨터로 에디터를 돌릴 수 있는지 알려 줍니다.

버전은 LTS 표시가 있는 것을 고르세요. 2026년 12월 9일에 Unity 6 계열의 마지막 버전인 Unity 6.7 LTS가 나왔고, Unity는 2년간 수정 업데이트를 약속했습니다([Unity 발표](https://unity.com/blog/unity-6.7-lts-is-now-available)). 첫 게임에는 충분하고도 남습니다.

## 1단계. Unity Hub와 빈 2D 프로젝트

1. unity.com에서 Unity Hub를 내려받고 무료 계정을 만듭니다.
2. Installs 탭에서 Install Editor를 누르고 Unity 6.7 LTS를 고릅니다. 첫 게임에는 추가 모듈이 필요 없으니 체크를 해제해 몇 기가바이트를 아낄 수 있습니다.
3. Projects 탭에서 New project를 누르고 Universal 2D 템플릿을 고른 뒤, `FirstGame`처럼 영문으로 이름을 정하고 Create project를 누릅니다.

프로젝트를 처음 열 때는 몇 분 걸립니다. Unity가 파일을 준비하는 중이니 정상입니다.

## 2단계. 움직이는 플레이어

Hierarchy 창에서 마우스 오른쪽 버튼을 누르고 2D Object, Sprites, Square 순서로 고릅니다. 네모의 이름을 `Player`로 바꿉니다. Inspector 창에서:

- Add Component를 눌러 `Rigidbody 2D`를 추가하고, Gravity Scale을 0으로, Constraints에서 Freeze Rotation Z를 켭니다.
- `Box Collider 2D`를 추가합니다.

이제 Project 창에서 오른쪽 버튼을 누르고 Create, Scripting, MonoBehaviour Script를 차례로 골라 파일 이름을 `PlayerMove`로 정합니다. 파일 이름과 코드 속 클래스 이름이 같아야 합니다. 다르면 Unity가 스크립트를 붙이지 못합니다. 파일을 열어 내용을 전부 아래 코드로 바꿉니다.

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

파일을 저장하고 스크립트를 `Player`로 끌어다 놓습니다. 에디터 위쪽의 Play를 누르면 네모가 WASD와 방향키로 움직여야 합니다. `coins` 줄은 아직 아무 일도 하지 않고, 코인에서 쓰입니다.

이 코드는 새 입력 시스템(Input System)을 씁니다. 새 Unity 6 프로젝트에는 처음부터 설치되어 있기 때문입니다. 옛날 영상 강의의 `Input.GetAxis("Horizontal")` 코드는 새 시스템만 켜진 프로젝트에서 콘솔에 빨간 `InvalidOperationException` 오류를 냅니다. 그래서 아이들은 "다 망가졌다"고 생각하기 쉬운데, 사실은 다른 버전용 강의를 따라 한 것뿐입니다.

## 3단계. 코인과 점수

Square를 하나 더 만들어 이름을 `Coin`으로 정하고, Scale을 0.5로 줄인 뒤 Sprite Renderer 컴포넌트에서 노란색으로 바꿉니다. `Circle Collider 2D`를 추가하고 Is Trigger를 켭니다. 그다음 같은 방법으로 `Coin` 스크립트를 만듭니다.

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
            Debug.Log("코인: " + player.coins);
            Destroy(gameObject);
        }
    }
}
```

코인은 자기에게 닿은 오브젝트에서 `PlayerMove` 스크립트를 찾습니다. 찾으면 플레이어에게 1점을 주고 사라집니다. 스크립트를 코인으로 끌어다 놓고, 코인을 몇 개 복사(Ctrl+D, Mac은 Cmd+D)해서 장면 곳곳에 놓습니다. Play를 누르고 코인을 모은 뒤 Console 창을 보세요. 점수가 올라갑니다.

## 청소년 유니티 입문: 가장 자주 막히는 곳

첫날 저녁에 멈추는 지점은 대부분 비슷하고, 원인도 짧습니다.

![Unity 첫날 저녁에 자주 막히는 네 가지와 해결 방법](/assets/images/blog/unity-first-game-for-teens/where-teens-get-stuck-ko.webp)

| 아이가 보는 것 | 이유 | 해결 |
|---|---|---|
| 스크립트가 오브젝트에 붙지 않음 | 파일 이름과 클래스 이름이 다름 | 둘 중 하나의 이름을 바꿔 맞추기 |
| Input 관련 빨간 오류 | 옛날 강의 코드 | 2단계 코드 쓰기 |
| 코인이 사라지지 않음 | 코인의 Is Trigger가 꺼져 있거나 플레이어에 Rigidbody 2D가 없음 | 코인 콜라이더 체크와 플레이어 컴포넌트 확인 |
| 네모가 아래로 떨어짐 | Gravity Scale이 0이 아님 | Rigidbody 2D에서 0으로 설정 |

아이가 막히면 저는 과제를 작은 단계로 나눠 하나씩 확인합니다. 여기서도 마찬가지입니다. 코인이 안 되면 먼저 플레이어가 그냥 움직이는지부터 확인하고, 그다음에 코인에서 문제를 찾으세요.

## 프로젝트는 나중이 아니라 오늘 저장하세요

Unity는 Ctrl+S(Mac은 Cmd+S)를 눌러야 장면을 저장하고, 스크립트는 코드 편집기에서 따로 저장됩니다. 아이들은 백업을 스스로 거의 하지 않습니다. Scratch, Unity, Python, Blender 모두 마찬가지라 아주 흔한 문제입니다. 저녁이 끝나면 Unity를 닫고 프로젝트 폴더를 USB나 클라우드에 복사해 두세요.

## 첫날 저녁 뒤 부모님이 확인할 것

| 확인 항목 | "완료"의 모습 |
|---|---|
| Unity가 오류 없이 열림 | 프로젝트가 시작되고 Console에 빨간 줄이 없음 |
| 플레이어가 움직임 | 네모가 WASD와 방향키로 움직임 |
| 코인이 모아짐 | 코인이 사라지고 Console 점수가 올라감 |
| 아이가 자기 코드를 설명함 | 속도가 어디 있고 점수가 어디서 더해지는지 짚어 냄 |

네 가지가 다 되면 다음 저녁에는 타이머, TextMeshPro로 화면에 점수 띄우기, 간단한 적 만들기로 넘어갈 수 있습니다. 슬라이드 없이 실제 프로젝트로 Unity를 배우는 방식은 [어린이를 위한 Unity·C# 멘토링](https://sivochka.com/ko/blog/unity-csharp-mentoring-for-kids/) 글에 적어 두었습니다. 더 빨리 아이만의 게임으로 가고 싶다면 [Unity·C# 1:1 수업](https://sivochka.com/ko/tutoring/unity/)이 어떻게 진행되는지 확인해 보세요.
