---
layout: "post"
title: "LEGO WeDo 2.0 블루투스 연결 안 될 때 확인할 것"
description: "LEGO WeDo 2.0 스마트허브가 앱이나 Scratch에서 보이지 않나요? 허브 불빛의 의미, 배터리, 블루투스 권한, 한 교실에서 여러 허브를 쓰는 방법을 정리했습니다."
last_modified_at: null
date: "2026-12-18 10:00:00 +0200"
lang: "ko"
page_id: "lego-wedo-2-0-bluetooth-not-connecting"
permalink: "/blog/lego-wedo-2-0-bluetooth-not-connecting/"
excerpt: "로봇은 다 만들었고 초록 버튼도 눌렀는데 태블릿이 허브를 찾지 못합니다. 이 순서대로 확인하면 WeDo 2.0 블루투스 문제 대부분이 몇 분 안에 해결됩니다."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-bluetooth-not-connecting-ko.webp"
image_alt: "LEGO WeDo 2.0 블루투스 연결 안 될 때 확인할 것"
focus_keyword: "lego wedo 2.0 연결 안됨"
seo_title: "LEGO WeDo 2.0 연결 안됨: 블루투스 문제 6단계 해결법"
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

모델은 다 만들었고 아이들이 LEGO WeDo 2.0 스마트허브의 초록 버튼을 누르는데, 태블릿이나 노트북이 허브를 찾지 못합니다. LEGO WeDo 2.0 연결 안됨 문제의 원인은 거의 항상 여섯 곳 중 하나입니다. 배터리, 다른 기기와의 연결, 시스템 블루투스 메뉴, 권한, Scratch Link, 그리고 여러 허브가 섞이는 경우입니다. 이 순서대로 확인하세요.

![LEGO WeDo 2.0 연결이 안 될 때 확인 순서: 배터리, 허브 불빛, 시스템 블루투스, 권한, Scratch, 허브 여러 개](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-check-order-ko.webp)

## 스마트허브 불빛이 뜻하는 것

WeDo 2.0 스마트허브는 LED 색으로 상태를 알려 줍니다. [허브 하드웨어 설명서](https://manualmachine.com/legosystems/19071/11344426-hw-manual)에 따르면 흰색으로 깜빡이면 "연결 대기 중", 파란색이면 "이미 연결됨", 주황색으로 깜빡이면 모터가 낼 수 있는 힘의 한계에 도달했다는 뜻입니다.

![WeDo 2.0 스마트허브 불빛: 흰색 깜빡임, 파란색, 주황색 깜빡임, 꺼짐](/assets/images/blog/lego-wedo-2-0-bluetooth-not-connecting/wedo-hub-light-ko.webp)

| 허브에 보이는 것 | 의미 | 할 일 |
|---|---|---|
| 흰색, 깜빡임 | 허브가 연결을 기다리는 중 | 앱에서 연결 창을 열고 허브 선택 |
| 파란색, 켜짐 | 허브가 이미 어떤 기기와 연결됨 | 허브를 잡고 있는 기기를 찾거나 배터리를 몇 초 빼기 |
| 주황색, 깜빡임 | 모터 전력이 부족함 | 새 배터리로 교체, 허브 하나에 모터 수 줄이기 |
| 꺼짐 | 전원 없음 | 배터리와 방향 확인 |

## 1단계. 배터리

스마트허브는 AA 배터리 2개 또는 LEGO Education 전용 충전식 배터리로 작동합니다([LEGO Education FAQ](https://education.lego.com/en-us/support/wedo-2/faqs)). 배터리가 약하면 허브가 켜진 것처럼 보여도 연결이 자꾸 끊깁니다. 같은 FAQ에는 함정이 하나 더 있습니다. 전원이 없는 허브도 최대 1분 동안 연결 창에 남아 있을 수 있어서, 화면 목록이 이미 꺼진 허브를 보여 주기도 합니다.

세트 옆에 충전된 AA 배터리 한 쌍을 두세요. 반 전체가 5분 동안 기다리는 것보다 훨씬 쌉니다.

## 2단계. 허브가 다른 기기에 연결되어 있음

파란 불은 허브가 이미 사용 중이라는 뜻입니다. 교실에서는 보통 옆자리에서 다른 로봇을 잡았거나, 지난 수업 때 켜 둔 노트북이 원인입니다. 허브가 연결된 앱에서 연결을 끊으세요. 그 기기를 찾을 수 없다면 배터리 하나를 몇 초간 빼면 됩니다. 허브가 꺼지면서 연결이 끊기고, 초록 버튼을 다시 누르면 흰색으로 깜빡입니다.

## 3단계. 시스템 블루투스 메뉴

WeDo 2.0 허브는 헤드폰처럼 시스템 설정에서 연결하는 것이 아니라 프로그램 안에서 연결합니다. Windows 10에서는 WeDo 2.0 앱이 직접 페어링 허락을 요청하니 "허용"을 누르면 됩니다. 그래도 허브가 보이지 않으면 LEGO는 "설정 → 장치 → Bluetooth"에서 [예전에 페어링한 허브를 제거](https://education.lego.com/en-us/product-resources/wedo-2/troubleshooting/how-to-connect-to-the-smarthub)하고 앱에서 다시 연결하라고 안내합니다.

Chromebook에서는 블루투스를 끄고 2초 정도 기다린 뒤 다시 켜고, WeDo 2.0을 닫고, 블루투스 설정에서 예전 기기를 지우는 것이 LEGO의 방법입니다. 그래도 안 되면 Chromebook을 다시 시작하세요.

## 4단계. 기기와 권한

허브에는 Bluetooth 4.0(Bluetooth Low Energy)이 필요합니다. 기기별로 자주 막히는 지점은 다음과 같습니다.

| 기기 | 흔한 원인 | 해결 |
|---|---|---|
| Windows 10/11 노트북 | Bluetooth 4.0(BLE) 미지원 | 노트북 사양 확인, "장치 관리자"에 Microsoft Bluetooth LE Enumerator가 있어야 함 |
| Android 태블릿 | 위치 꺼짐 | 위치를 켜고 앱에 권한 허용: 예전 Android 버전은 위치 없이 블루투스 기기를 검색하지 않음 |
| iPad 또는 Mac | 앱에 블루투스 권한 없음 | "설정 → 개인정보 보호 및 보안 → Bluetooth"에서 WeDo 2.0 또는 Scratch Link 허용 |
| 오래된 Windows 7 PC | BLED112 동글 필요 | 이 경우 LEGO는 허브 1개만 권장 |

[WeDo 2.0 시스템 요구 사항](https://education.lego.com/en-us/product-resources/wedo-2/downloads/system-requirements/)에는 Amazon Fire 태블릿은 지원하지 않으며 일부 저가형 Android 기기는 아예 작동하지 않을 수 있다고 따로 적혀 있습니다. 한 기기에서는 허브가 안 보이고 다른 기기에서는 보인다면 문제는 기기 쪽입니다.

## 5단계. Scratch에서 WeDo 2.0 쓰기

컴퓨터에서 Scratch 3로 허브를 쓰려면 무료 프로그램 [Scratch Link](https://scratch.mit.edu/download/scratch-link)가 필요하고, 아이가 허브로 작업하는 동안 계속 실행되어 있어야 합니다. [개발자 안내](https://github.com/scratchfoundation/scratch-link)에 따르면 Scratch Link는 Windows 10(빌드 17763 이상)과 macOS 10.15 Catalina 이상에서 작동합니다. 그보다 오래된 컴퓨터는 WeDo 2.0 앱이 돌아가더라도 이 방법으로 Scratch에 연결할 수 없습니다.

Android 태블릿과 Chromebook에는 Scratch 앱이 있어서 Scratch Link가 필요 없습니다. 다만 기기 목록에서 허브 이름은 WeDo가 아니라 `LPF2 Smart Hub 2 I/O`로 나옵니다([Scratch 도움말](https://mitscratch.freshdesk.com/en/support/solutions/articles/4000177776)). 이 이름 때문에 목록에 허브가 없다고 생각하는 경우가 많습니다.

허브가 연결되면 가장 짧은 스크립트로 확인해 보세요. 모터를 꽂고 초록 깃발을 누르면 허브 불빛 색이 바뀌고 모터가 1초 동안 돕니다.

{% capture sb %}
when flag clicked
set light color to (50)
turn [motor v] on for (1) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="연결 확인: 불빛 색이 바뀌고 모터가 돌면 허브가 연결된 것" %}

불빛은 바뀌었는데 모터가 돌지 않는다면 블루투스는 정상이고 모터나 케이블이 문제입니다. 플러그가 끝까지 꽂혔는지 확인하세요.

## 6단계. 한 교실에서 여러 허브 쓰기

화면에서는 모든 허브가 똑같이 보이기 때문에 LEGO는 수업 전에 허브마다 표시를 하고 앱에서 이름을 바꾸라고 권합니다. 이름 바꾸기: 연결 센터에서 허브를 연결하고, 이름을 길게 누른 뒤 "상자 3"처럼 새 이름을 입력합니다. 상자에도 같은 번호를 붙이세요.

LEGO FAQ의 제한도 하나 기억해 두세요. 기기 하나에 허브를 최대 3개까지 동시에 연결할 수 있지만, BLED112 동글을 쓸 때는 1개뿐입니다.

## 모든 단계 후에도 LEGO WeDo 2.0 연결 안됨

WeDo 2.0 앱이나 Scratch를 닫고, 블루투스를 껐다 켜고, 프로그램을 다시 실행해 1단계부터 반복하세요. 알아 둘 점도 있습니다. LEGO는 WeDo 2.0을 [단종 제품용 소프트웨어](https://education.lego.com/en-us/downloads/retiredproducts/) 목록으로 옮겼습니다. 앱은 아직 내려받을 수 있지만 새 업데이트는 기대하기 어렵습니다. 그런 의미에서 WeDo 2.0 프로젝트에는 Scratch가 더 안정적인 선택입니다.

연결이 되면 다음 수업 모델은 [LEGO WeDo 2.0 카탈로그](https://sivochka.com/lego-catalog/ko/)에서 고르면 편합니다. 아이가 이미 로봇을 직접 프로그래밍하고 싶어 한다면 [Scratch 수업](https://sivochka.com/ko/tutoring/scratch/)이 어떻게 진행되는지 살펴보세요.
