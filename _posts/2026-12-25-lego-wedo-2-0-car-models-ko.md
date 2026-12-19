---
layout: "post"
title: "LEGO WeDo 2.0 자동차 조립 설명서 28개와 Scratch 프로그램"
description: "지프부터 포뮬러 1까지 LEGO WeDo 2.0 자동차와 오토바이 조립 설명서 28개(PDF). 벽 앞에서 스스로 멈추는 자동차를 만드는 Scratch 프로그램도 함께 소개합니다."
last_modified_at: null
date: "2026-12-25 10:00:00 +0200"
lang: "ko"
page_id: "lego-wedo-2-0-car-models"
permalink: "/blog/lego-wedo-2-0-car-models/"
excerpt: "지프, 몬스터 트럭, 포뮬러 1 등 LEGO WeDo 2.0 자동차 28개를 PDF로 볼 수 있습니다. 벽 앞에서 멈추는 프로그램과 화살표 키로 운전하는 프로그램도 Scratch로 만들어 봅니다."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-car-models-ko.webp"
image_alt: "LEGO WeDo 2.0 자동차 조립 설명서 28개와 Scratch 프로그램"
focus_keyword: "lego wedo 2.0 자동차"
seo_title: "LEGO WeDo 2.0 자동차 조립 설명서 28개 PDF와 Scratch 코드"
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

LEGO WeDo 2.0 자동차는 아이들이 가장 먼저 만드는 모델 중 하나입니다. 모터 하나와 바퀴 네 개만 있으면 바로 달립니다. 카탈로그에는 [자동차, 오토바이 카테고리](https://sivochka.com/lego-catalog/ko/c/avtomobili-mototsykly/)가 따로 있고, 조립 설명서 28개를 PDF로 무료로, 가입 없이 볼 수 있습니다. 아래에서 어떤 모델이 있는지 살펴보고, 자동차를 진짜 로봇으로 바꾸는 Scratch 프로그램 두 개를 만들어 봅니다.

## 카탈로그에 있는 LEGO WeDo 2.0 자동차

![LEGO WeDo 2.0 카탈로그의 자동차 8개: Toy Car, Race Car, Formula 1, Monster Truck, Jeep, Tow Truck, Buggy, Motorcycle](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-models-ko.webp)

카탈로그에서 모델 이름은 영어로 표시됩니다.

| 종류 | 모델 |
|---|---|
| 승용차 | Car, Toy Car, Tesla Car, Car "Gelik", Limousine, Retro Car, Convertible, Auto Show |
| 빠른 자동차 | Race Car, Formula 1, Supercar, Dragster, Hot Rod, Batmobile, Two-Speed Car |
| 오프로드와 트럭 | Jeep, Off-Road Vehicle, Hummer, Buggy, Monster Truck, Truck, Tow Truck, Rover |
| 오토바이 | Motorcycle, Motorcyclist, Chopper, Trike, Scooter |

카드를 누르면 노트북, 태블릿, 휴대폰 브라우저에서 PDF 설명서가 열립니다. 어디서 시작할지 몇 가지 팁입니다.

- Jeep와 Convertible은 "스마트 허브 없는 모델" 카테고리에도 있습니다. 수업에서 허브가 모둠 수보다 적을 때 좋습니다.
- Race Car는 "LEGO 공식 설명서"에도 들어 있습니다.
- 속도에 관심 있는 아이에게는 Dragster, Formula 1, Two-Speed Car를 권합니다.

## WeDo 2.0 자동차가 달리고 벽을 보는 방법

LEGO Education WeDo 2.0 기본 세트(45300)에는 스마트 허브, 중형 모터 하나, 동작 센서, 기울기 센서가 들어 있습니다. 자동차에서는 모터가 바퀴를 돌리고, 동작 센서는 앞쪽에 달아 앞을 보게 하면 좋습니다.

모델은 WeDo 2.0 앱이나 LEGO Education WeDo 2.0 확장 기능을 넣은 Scratch 3에서 프로그래밍할 수 있습니다. Scratch를 쓰려면 컴퓨터에 Scratch Link 프로그램이 필요합니다. 아래 예시는 Scratch 기준입니다.

## 프로그램 1: 벽 앞에서 스스로 멈추는 자동차

첫 번째 스크립트는 모터를 켭니다. "모터 강도를 정하기" 블록은 강도를 정하는 동시에 모터를 켜기 때문에 따로 "켜기" 블록이 필요 없습니다. 두 번째 스크립트는 동작 센서가 벽을 볼 때까지 기다렸다가 모터를 끕니다.

{% capture sb %}
when flag clicked
set [모터 v] direction to [이쪽 v]
set [모터 v] power to (60)

when distance [< v] (20)
turn [모터 v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="자동차가 앞으로 가다가 벽이 20보다 가까워지면 모터를 끕니다" %}

![자동차가 벽 앞에서 멈추는 방법: 초록 깃발, 앞쪽 동작 센서, 거리 20 미만, 모터 끄기](/assets/images/blog/lego-wedo-2-0-car-models/wedo-car-stop-ko.webp)

숫자 20은 자기 모델에 맞게 조정하세요. 센서는 0부터 100까지의 숫자를 돌려주며, 물체가 가까울수록 숫자가 작아집니다. 확장 기능 팔레트에서 "거리" 블록을 클릭하면 Scratch가 현재 값을 보여 줍니다. 그러면 어느 숫자에서 자동차가 제때 멈추는지 알 수 있습니다. 자동차가 뒤로 간다면 첫 번째 스크립트의 "이쪽"을 "저쪽"으로 바꾸세요.

## 프로그램 2: 화살표 키로 운전하기

위쪽 화살표는 앞으로, 아래쪽 화살표는 뒤로, 스페이스는 멈춤입니다.

{% capture sb %}
when [up arrow v] key pressed
set [모터 v] direction to [이쪽 v]
turn [모터 v] on

when [down arrow v] key pressed
set [모터 v] direction to [저쪽 v]
turn [모터 v] on

when [space v] key pressed
turn [모터 v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="화살표 키와 스페이스로 앞으로, 뒤로, 멈춤" %}

두 프로그램을 한 프로젝트에 함께 넣을 수 있습니다. 그러면 키보드로 운전하면서도 벽 앞에서는 스스로 멈춥니다.

## 자동차가 아주 느리게 가지 않는 이유

Scratch에서 강도는 0부터 100까지의 숫자로 정하지만, WeDo 2.0 허브는 최대 강도의 약 3분의 1보다 약하게 모터를 돌리지 않습니다. Scratch가 1부터 100까지의 값을 30부터 100 사이로 바꾸기 때문에 강도 10과 20은 거의 차이가 없습니다. 아주 느린 자동차가 필요하다면 프로그램보다 기계 구조를 바꿔야 합니다.

한 가지 더: "초 동안 켜기" 블록은 더 큰 숫자를 넣어도 최대 15초까지만 작동합니다.

## 모둠 놀이: 누가 벽에 더 가까이 멈출까

자동차가 여러 대 완성되면 간단한 시합을 할 수 있습니다. 모두 벽에서 같은 거리에서 출발하고, 벽에 닿지 않으면서 가장 가까이 멈춘 자동차가 이깁니다. 이기려면 "거리 일 때" 블록의 숫자와 강도를 모두 바꿔 봐야 합니다. 이런 놀이에 쓸 모델은 [대회용 모델 카테고리](https://sivochka.com/lego-catalog/ko/c/modeli-dlia-zmahan/)에 더 있습니다.

허브가 Scratch에 연결되지 않으면 [LEGO WeDo 2.0 블루투스 연결 문제 해결](https://sivochka.com/ko/blog/lego-wedo-2-0-bluetooth-not-connecting/)의 순서대로 확인해 보세요. [LEGO WeDo 2.0 카탈로그](https://sivochka.com/lego-catalog/ko/) 전체에는 26개 카테고리에 설명서 597개가 있습니다.
