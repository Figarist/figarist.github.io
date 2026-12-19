---
layout: "post"
title: "LEGO WeDo 2.0 크리스마스 모델: 무료 조립 설명서 10종 (PDF)"
description: "산타, 순록, 증기기관차, 트리까지 LEGO WeDo 2.0 크리스마스 모델 10종 PDF 설명서와 모델이 음악에 맞춰 움직이는 Scratch Jingle Bells 프로그램."
last_modified_at: null
date: "2026-12-12 13:00:00 +0200"
lang: "ko"
page_id: "lego-wedo-2-0-christmas-models"
permalink: "/blog/lego-wedo-2-0-christmas-models/"
excerpt: "산타, 순록, 크리스마스 기차와 트리: 무료 LEGO WeDo 2.0 설명서 10종 PDF와 연말 수업용 간단한 Scratch Jingle Bells 프로그램."
category: "workshop"
categories:
  - "workshop"
tags:
  - "robotics"
  - "lego-wedo"
  - "education"
  - "scratch"
author: "ihor"
image: "/assets/images/blog/cards/lego-wedo-2-0-christmas-models-ko.webp"
image_alt: "LEGO WeDo 2.0 크리스마스 모델: 무료 조립 설명서 10종"
focus_keyword: "lego wedo 2.0 크리스마스"
seo_title: "LEGO WeDo 2.0 크리스마스 모델: 무료 조립 설명서 10종 PDF"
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

12월이 되면 로봇 공학 동아리에서 거의 항상 같은 부탁을 듣습니다. "크리스마스 느낌 나는 걸 만들 수 있어요?" 카탈로그에는 이를 위한 별도 카테고리가 있습니다. **LEGO WeDo 2.0 크리스마스 모델** 10종의 조립 설명서 PDF를 무료로, 가입 없이 볼 수 있습니다.

## 카탈로그의 LEGO WeDo 2.0 크리스마스 모델

[크리스마스 카테고리](https://sivochka.com/lego-catalog/ko/c/novorichni/)에는 LEGO Education WeDo 2.0 기본 세트(45300)용 축제 모델 10종이 있습니다. "새 설명서" 카테고리에 크리스마스 트리 설명서가 두 개 더 있어 트리는 모두 세 가지입니다.

| 주제 | 모델 |
|---|---|
| 산타 | 산타클로스, 스키 타는 산타, 날아다니는 산타 |
| 순록 | 순록 루돌프, 순록 스벤 |
| 탈것 | 새해 특급열차, 새해 증기기관차, 산타의 수레 |
| 연말 | 크리스마스 트리, 산타의 공장 |

각 카드는 Google Drive의 PDF 설명서를 노트북, 태블릿, 휴대폰 브라우저에서 바로 엽니다. "조립 완료! ✅" 표시는 완성한 모델을 브라우저에 기억하고, 모델 룰렛은 다음에 무엇을 만들지 정하지 못할 때 도움이 됩니다.

한 가지 제한이 있습니다. PDF는 Google Drive에 있으므로 인터넷 연결이 필요합니다. 오프라인에서는 카탈로그와 모델 목록만 열립니다.

## Scratch로 Jingle Bells: 음악이 나오는 크리스마스 기차

WeDo 2.0 허브에는 스피커가 없어서 멜로디는 컴퓨터가 연주하고 모델은 그동안 움직입니다. Scratch 3에는 이를 위한 공식 확장 기능이 두 가지 있습니다. **LEGO Education WeDo 2.0**(모터와 센서)과 **음악**(음표와 악기)입니다. 컴퓨터에서 허브와 연결하려면 Scratch Link를 설치해야 합니다.

증기기관차나 특급열차로 할 수 있는 가장 간단한 방법은 이렇습니다. 아이가 거리 센서에 손을 가까이 대면 기차가 움직이고 Scratch가 Jingle Bells를 연주합니다. Scratch는 같은 이벤트 블록으로 시작하는 스크립트를 동시에 실행하므로 스크립트 두 개가 필요합니다. 첫 번째는 모터를 돌리고, 두 번째는 후렴의 앞부분을 연주합니다.

{% capture sb %}
when distance [< v] (20)
turn [motor v] on for (6) seconds

when distance [< v] (20)
repeat (2)
  play note (64) for (0.5) beats
  play note (64) for (0.5) beats
  play note (64) for (1) beats
end
play note (64) for (0.5) beats
play note (67) for (0.5) beats
play note (60) for (0.75) beats
play note (62) for (0.25) beats
play note (64) for (2) beats
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="모터 스크립트와 Jingle Bells 후렴 앞부분" %}

후렴을 끝까지 연주하려면 마지막 블록 아래에 뒷부분을 붙입니다.

{% capture sb %}
play note (65) for (0.5) beats
play note (65) for (0.5) beats
play note (65) for (0.75) beats
play note (65) for (0.25) beats
play note (65) for (0.5) beats
repeat (4)
  play note (64) for (0.5) beats
end
play note (62) for (0.5) beats
play note (62) for (0.5) beats
play note (64) for (0.5) beats
play note (62) for (1) beats
play note (67) for (1) beats
{% endcapture %}
{% include py-scratch.html blocks=sb run=false caption="후렴 뒷부분: 마지막 음표 아래에 이어 붙이는 블록" %}

60은 도, 62는 레, 64는 미, 65는 파, 67은 솔입니다. Jingle Bells는 19세기에 만들어진 곡으로 오래전부터 퍼블릭 도메인이므로 수업에서 자유롭게 쓸 수 있습니다. 루돌프나 스벤에서는 같은 방법을 기울기 센서로 쓸 수 있습니다. 모델을 기울이면 음악이 시작됩니다.

## 다음에 만들 것

크리스마스 모델을 다 만들었다면 [LEGO WeDo 2.0 카탈로그](https://sivochka.com/lego-catalog/ko/)에 26개 카테고리, 587개의 설명서가 더 있습니다. 아이가 Scratch로 모델을 프로그래밍하는 것을 좋아하고 자기만의 게임과 애니메이션을 만들고 싶어 한다면 다음 단계는 [1:1 온라인 Scratch 수업](https://sivochka.com/ko/tutoring/scratch/)입니다.
