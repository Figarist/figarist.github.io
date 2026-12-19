---
layout: "post"
title: "LEGO WeDo 2.0 프로젝트: 공식 수업 20개와 수업별 모델"
description: "LEGO WeDo 2.0 프로젝트 20개, 프로젝트마다 만드는 모델, PDF 조립 설명서가 있는 곳, 설명서가 없는 오픈 프로젝트에서 무엇을 만들지 정리했습니다."
last_modified_at: null
date: "2026-12-21 10:00:00 +0200"
lang: "ko"
page_id: "lego-wedo-2-0-projects"
permalink: "/blog/lego-wedo-2-0-projects/"
excerpt: "LEGO Education에는 WeDo 2.0 프로젝트가 20개 있고, 그중 12개는 정해진 모델이 필요합니다. 수업별 모델과 설명서 위치를 정리했습니다."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-projects-ko.webp"
image_alt: "LEGO WeDo 2.0 프로젝트: 공식 수업 20개와 수업별 모델"
focus_keyword: "lego wedo 2.0 프로젝트"
seo_title: "LEGO WeDo 2.0 프로젝트 20개: 수업별 모델과 PDF 설명서"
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

"LEGO WeDo 2.0 프로젝트 PDF"를 검색하는 사람은 대개 상황이 같습니다. 책상 위에 45300 세트가 있고, 곧 수업이 있고, 무엇을 조립할지 알아야 합니다. LEGO Education에는 WeDo 2.0용 프로젝트가 20개 있고, 그중 12개는 정해진 모델이 필요합니다. 이 모델들의 조립 설명서는 무료 LEGO WeDo 2.0 카탈로그의 [LEGO 공식 설명서](https://sivochka.com/lego-catalog/ko/c/ofitsiini-instruktsii-lego/) 카테고리에 모여 있습니다. 아래에서 프로젝트별 모델을 확인할 수 있습니다.

![LEGO WeDo 2.0 과정: Milo 시작 프로젝트 4단계, 가이드 프로젝트 8개, 오픈 프로젝트 8개](/assets/images/blog/lego-wedo-2-0-projects/wedo-projects-structure-ko.webp)

## LEGO WeDo 2.0 프로젝트의 구성: 4 + 8 + 8

LEGO Education의 [WeDo 2.0 수업 페이지](https://education.lego.com/en-us/lessons/wedo-2-science)에는 1~5학년용 프로젝트 20개가 있습니다. 프로젝트는 세 그룹으로 나뉘고, 그룹에 따라 조립 설명서가 있는지가 달라집니다.

| 그룹 | 개수 | 시간 | 모델 조립 설명서 |
|---|---|---|---|
| Milo 시작 프로젝트 | 4단계 | A 30~45분, B~D 30분 이내 | 단계마다 있음 |
| 가이드 프로젝트 | 8개 | 120분 이상 | 기본 모델만 있음 |
| 오픈 프로젝트 | 8개 | 120분 이상 | 정해진 모델 없음, 기본 모듈 3개 추천 |

가이드 프로젝트에서 설명서는 첫 모델에만 있습니다. 학생이 자기 해결책을 설계하는 단계에는 학생용 설명서와 예제 프로그램이 없다고 LEGO가 분명히 적어 두었습니다. 학생이 직접 모델을 바꾸도록 일부러 그렇게 만든 것입니다.

## Milo: 세트로 하는 첫 수업

과학 탐사 로버 Milo는 첫 수업용 모델입니다. A단계에서는 모터를 스마트허브에 연결하고, B단계에서는 동작 센서를, C단계에서는 기울기 센서를 더하며, D단계는 협동이 주제입니다. 카탈로그에는 네 가지가 모두 있습니다: "과학 탐사 로버 마일로", "앞에 모션 센서가 달린 마일로", "기울기 센서가 달린 마일로", "협동하는 마일로".

WeDo 2.0 앱 대신 스크래치로 수업한다면, 동작 센서를 단 Milo와 비슷한 동작을 이 스크립트로 만들 수 있습니다. 센서가 10보다 가까운 물체를 볼 때까지 로버가 달립니다.

{% capture sb %}
when flag clicked
turn [motor v] on

when distance [< v] (10)
turn [motor v] off
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="스크래치로 움직이는 Milo: 앞으로 가다가 물체 앞에서 멈춤" %}

## 가이드 프로젝트 8개와 모델

가이드 프로젝트마다 설명서가 있는 기본 모델이 하나씩 있습니다. 카탈로그의 모델 이름이 LEGO 프로젝트 이름과 다를 때가 있으니 오른쪽 열의 이름으로 찾으세요.

| LEGO 프로젝트 | 학생이 만드는 것 | 카탈로그의 모델 |
|---|---|---|
| Pulling | 바구니에 짐을 싣고 끄는 로봇 | 당기는 로봇 |
| Speed | 경주용 자동차 | 하얀 차체 레이싱카 |
| Robust Structures | 지진 시뮬레이터 | 지진 시뮬레이터 |
| Frog's Metamorphosis | 올챙이, 그다음 어린 개구리 | 올챙이(동물 카테고리에 아기 개구리 별도 수록) |
| Plants and Pollinators | 동작 센서가 달린 벌과 꽃 | 꽃과 벌 |
| Prevent Flooding | 수문 | 수문 |
| Drop and Rescue | 구조 헬리콥터 | 하얀 날개 헬리콥터 |
| Sort to Recycle | 쓰레기를 분류하는 트럭 | 짐을 실은 덤프트럭 |

![LEGO WeDo 2.0 가이드 프로젝트 8개와 모델: 끄는 로봇, 경주용 자동차, 지진, 올챙이, 꽃과 벌, 수문, 헬리콥터, 덤프트럭](/assets/images/blog/lego-wedo-2-0-projects/wedo-guided-models-ko.webp)

미리 알아 둘 한계가 하나 있습니다. 개구리 프로젝트의 공식 카테고리에는 올챙이 설명서가 있고, 어린 개구리는 '동물' 카테고리의 '아기 개구리'로 따로 들어 있습니다. 다 자란 개구리는 LEGO가 설명서를 주지 않아 학생이 직접 설계합니다.

LEGO의 예제 프로그램은 아주 짧습니다. 끄는 로봇의 프로그램은 모터를 파워 10으로 2초 동안 돌립니다. WeDo 2.0 앱의 파워 눈금은 10까지, 스크래치는 100까지라서 스크래치에서는 같은 동작이 이렇게 됩니다.

{% capture sb %}
when flag clicked
set [motor v] power to (100)
turn [motor v] on for (2) seconds
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="끄는 로봇 프로그램: 최대 파워로 2초" %}

## 오픈 프로젝트: 기본 모듈로 모델을 만듭니다

오픈 프로젝트 8개에는 정해진 모델이 없습니다. 대신 LEGO는 프로젝트 페이지마다 Design Library의 기본 모듈 3개를 추천하고 그 설명서를 연결해 둡니다.

| 오픈 프로젝트 | LEGO가 추천하는 모듈 |
|---|---|
| Predator and Prey | Walk, Grab, Push |
| Animal Expression | Tilt, Wobble, Walk |
| Extreme Habitats | Crank, Flex, Reel |
| Space Exploration | Drive, Grab, Sweep |
| Hazard Alarm | Spin, Revolve, Motion |
| Cleaning the Ocean | Reel, Sweep, Grab |
| Wildlife Crossing | Spin, Revolve, Flex |
| Moving Materials | Steer, Grab, Motion |

이 모듈 대부분은 같은 카탈로그 카테고리에 조금 다른 이름으로 들어 있습니다: 걷기(Walk), 포획 장치(Grab), 밀기(Push), 기울기(Tilt), 진동 메커니즘(Wobble), 실패(Reel), 운전(Drive), 회전: 자동차(Steer), 움직임(Motion), 구부리기(Flex). 모듈은 좋은 출발점입니다. 학생이 설명서대로 모듈을 만든 뒤 그 주위에 동물이나 탈것을 덧붙이면 됩니다.

## 수업 계획은 어디에, 설명서는 어디에

LEGO Education은 수업 계획을 프로젝트 페이지에 무료로 공개합니다. 예를 들어 [Pulling](https://education.lego.com/en-us/lessons/wedo-2-science/pulling/) 프로젝트는 준비(15~30분), 탐구(30~60분), 만들기(45~60분), 발표(45분 이상)로 나뉘고, 끝에 평가 기준이 있습니다. 같은 페이지에 기본 모델 설명서 PDF 링크도 있습니다.

카탈로그가 이 페이지를 대신하지는 않습니다. 수업 내용은 없고 조립 설명서만 있습니다. 대신 과정의 모든 모델이 한곳에 모여 있어 태블릿에서 바로 열 수 있으므로 수업 중에 LEGO 사이트에서 PDF를 찾을 필요가 없습니다. 모델 목록은 오프라인에서도 열리지만, PDF 설명서 자체는 Google Drive에서 불러오므로 인터넷 연결이 필요합니다.

소프트웨어에 대해 하나 더. LEGO는 WeDo 2.0을 [단종 제품용 소프트웨어](https://education.lego.com/en-us/downloads/retiredproducts/) 목록으로 옮겼습니다. 앱은 아직 내려받을 수 있지만 업데이트는 없습니다. 태블릿이 스마트허브를 찾지 못하면 [LEGO WeDo 2.0 블루투스 연결 문제 해결](/ko/blog/lego-wedo-2-0-bluetooth-not-connecting/) 글을 보세요.

## 어디서 시작할까

새 그룹과의 첫 수업에는 Milo A단계를, 두 번째 수업에는 표의 가이드 프로젝트 중 하나를 고르세요. 설명서는 [LEGO 공식 설명서 카테고리](https://sivochka.com/lego-catalog/ko/c/ofitsiini-instruktsii-lego/)에서 열 수 있습니다. 아이가 준비된 프로그램만으로는 부족해서 스크래치로 직접 만들고 싶어 하면 [스크래치 수업](https://sivochka.com/ko/tutoring/scratch/)이 어떻게 진행되는지 살펴보세요.
