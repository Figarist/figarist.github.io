---
layout: "post"
title: "LEGO WeDo 2.0 앱이 스토어에서 사라졌을 때 해결 방법"
description: "LEGO WeDo 2.0 앱이 Google Play와 App Store에서 사라졌습니다. 세트는 그대로 쓸 수 있습니다. 안드로이드 태블릿의 APK와 컴퓨터의 Scratch, 두 가지 방법을 소개합니다."
last_modified_at: null
date: "2026-12-29 10:00:00 +0200"
lang: "ko"
page_id: "lego-wedo-2-0-app-removed"
permalink: "/blog/lego-wedo-2-0-app-removed/"
excerpt: "LEGO WeDo 2.0 앱은 스토어에서 사라졌지만 세트는 잘 작동합니다. 제가 수업에서 쓰는 두 가지 방법, 태블릿의 APK와 컴퓨터의 Scratch를 정리했습니다."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
focus_keyword: "lego wedo 2.0 앱"
seo_title: "LEGO WeDo 2.0 앱이 없을 때: 안드로이드 APK와 Scratch"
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
image: "/assets/images/blog/cards/lego-wedo-2-0-app-removed-ko.webp"
image_alt: "LEGO WeDo 2.0 앱이 없을 때: 안드로이드 APK와 Scratch"
---
세트는 책상 위에 있고 허브는 깜빡이는데, Google Play에서 LEGO WeDo 2.0 앱이 검색되지 않습니다. LEGO는 2026년 7월 31일까지 스토어에 두겠다고 안내했습니다. 지금은 Google Play에도 App Store에도 없습니다.

그렇다고 세트가 고장 난 것은 아닙니다. 저는 1~6학년 수업에서 WeDo를 쓰고 있고, 두 가지 방법으로 모두 잘 돌아갑니다. 안드로이드 태블릿에는 APK로 설치한 LEGO 앱을, 컴퓨터에서는 Scratch를 씁니다. 세트를 버려야 할까요? 왜요? 아이들이 정말 좋아합니다. 6학년도요.

## LEGO WeDo 2.0 앱을 대신할 방법

| 가지고 있는 기기 | 설치할 것 | 참고할 점 |
|---|---|---|
| 안드로이드 태블릿 | APK로 설치하는 LEGO 앱 | 아이들에게 익숙한 그림 블록, 단 업데이트는 더 이상 없음 |
| Windows 또는 Mac 컴퓨터 | Scratch와 Scratch Link | 블루투스와 Windows 10(빌드 17763) 또는 macOS 10.15 이상 필요 |
| APK가 없는 안드로이드 태블릿 | Google Play의 Scratch 앱 | Scratch Link 필요 없음 |
| iPad | 이미 설치되어 있는 기존 LEGO 앱 | 삭제하지 마세요. iPad에서는 제가 직접 확인하지 못했습니다 |

LEGO 앱에서는 그림으로 프로그램을 만들기 때문에 읽을 글이 거의 없습니다. Scratch 블록에는 글이 있지만, 로봇에 직접 만든 화면 게임을 붙일 수 있습니다.

## 안드로이드 태블릿에 APK 설치하기

APK는 스토어 없이 안드로이드에 앱을 설치하는 파일입니다. 제 태블릿에도 WeDo 2.0이 이렇게 설치되어 있고 잘 작동합니다.

1. 예전 태블릿 중에 앱이 남아 있는 기기가 있는지 확인하세요. 있다면 앱을 지우지 말고 그 태블릿을 초기화하지도 마세요.
2. 어디에도 없다면 잘 알려진 아카이브에서 APK를 받으세요. 예를 들어 [APKMirror](https://www.apkmirror.com/apk/lego-education/wedo-2-0-lego-education/)에 1.10.259 버전이 있습니다. LEGO 사이트가 아니므로 믿을 수 있는 곳에서만 받으세요.
3. 태블릿에서 파일을 엽니다. 안드로이드가 이 출처의 설치를 허용할지 묻습니다. 허용하고 앱을 설치한 뒤 그 권한을 다시 끄세요.
4. 블루투스와 위치를 켜고, 허브 하나를 연결해 모터를 돌려 보세요.
5. 그다음에 나머지 태블릿에 설치하세요.

APK와 함께 "다운로더"나 "수정 버전"을 권하는 사이트는 피하세요. 학교 태블릿이라면 먼저 담당자와 상의하세요.

미루지 않는 편이 좋은 이유가 하나 더 있습니다. Google은 [안드로이드 개발자 인증](https://developer.android.com/developer-verification)을 도입하고 있으며 2027년에 전 세계로 넓힐 예정입니다. 스토어 밖에서 앱을 설치하는 것은 계속 가능하지만, 인증되지 않은 개발자의 앱은 단계가 늘어납니다.

## 컴퓨터에서 Scratch 쓰기

Scratch는 내장 확장 기능으로 WeDo 2.0을 지원하므로 LEGO 앱이 전혀 필요 없습니다. 제 PC에서는 이 조합이 아주 잘 돌아갑니다.

1. [Scratch Link](https://scratch.mit.edu/download/scratch-link)를 설치하고 실행하세요. 허브를 쓰는 동안 계속 켜져 있어야 합니다.
2. [Scratch 편집기](https://scratch.mit.edu/projects/editor/)를 여세요.
3. 왼쪽 아래의 "확장 기능 추가하기"를 누르고 LEGO Education WeDo 2.0을 선택하세요.
4. 허브의 초록 버튼을 누르고 목록에서 허브를 고르세요.

재미있는 것으로 연결을 확인해 보세요. 이 스크립트는 자동차용입니다. 천천히 출발해 속도를 높인 뒤 멈춥니다.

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
{% include py-scratch.html blocks=sb run=false caption="자동차가 천천히 출발해 속도를 높인 뒤 멈춥니다" %}

목록에 허브가 없나요? [블루투스 확인 여섯 가지](https://sivochka.com/ko/blog/lego-wedo-2-0-bluetooth-not-connecting/)를 차례로 살펴보세요.

## Scratch에 없는 조립 설명서는 어디서 찾을까

Scratch는 로봇을 움직이지만 조립 방법은 알려 주지 않습니다. 그래서 설명서 582개를 모은 [LEGO WeDo 2.0 카탈로그](https://sivochka.com/lego-catalog/ko/)를 만들었습니다. PDF를 하나씩 넘겨 보는 것은 불편하고, 제가 골라 준 모델은 아이들이 좋아하지 않습니다. 사진을 보고 직접 고르게 해 주세요.

제 수업에서 가장 많이 만든 모델은 배트모빌입니다. 꽤 단순하면서도 누구나 바로 알아봅니다. [날개가 달린 배트모빌](https://sivochka.com/lego-catalog/ko/m/betmobil-z-krylamy/)부터 시작해 보세요. 허브와 모터가 있어 위 스크립트를 그대로 쓸 수 있습니다. 겨울에는 [크리스마스트리](https://sivochka.com/ko/blog/lego-wedo-2-0-christmas-models/)도 인기가 많습니다.

## 정말 신경 써야 할 것

가장 작은 부품이 제일 많이 없어지고 부러집니다. 세트를 나눠 주기 전에 지금 개수를 세고 따로 보관하세요.

그다음 태블릿이나 노트북 하나, 허브 하나, 모터 하나를 꺼내세요. 모터가 돌아간다면 나머지 세트를 버리기에도 아직 이릅니다.

아이가 모터로 할 수 있는 것보다 더 많은 것을 원하면 [Scratch 수업](https://sivochka.com/ko/tutoring/scratch/)이 어떻게 진행되는지 살펴보세요.
