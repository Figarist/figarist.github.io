---
layout: "post"
title: "제자가 만든 3D 게임을 itch.io에 출시하기까지: The Man Across the Street"
description: "제 학생 다냐는 1년 동안 수업을 들으며 Unity로 만든 3D 브라우저 게임을 itch.io에 출시했습니다. 출시 전에 고친 것들과 웹 출시 체크리스트를 정리했습니다."
last_modified_at: "2026-12-23 14:00:00 +0200"
date: "2026-12-23 10:00:00 +0200"
lang: "ko"
page_id: "student-game-itch-io-release"
permalink: "/blog/student-game-itch-io-release/"
excerpt: "1년간의 주간 수업, 출시를 위한 두 번의 수업, 그리고 itch.io에 올린 첫 게임. 출시 전에 무엇을 고쳤는지와 게임 페이지 체크리스트를 공유합니다."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "itch-io"
  - "education"
  - "csharp"
author: "ihor"
image: "/assets/images/blog/cards/student-game-itch-io-release-ko.webp"
image_alt: "글 표지: 학생이 3D 게임을 itch.io에 출시하기까지"
focus_keyword: "itch.io 게임 출시"
seo_title: "itch.io 게임 출시 방법: 학생의 Unity 게임 출시기"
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
video_game:
  name: "The Man Across the Street"
  url: "https://newftertwo.itch.io/the-man-across-the-street"
  image: "/assets/images/tutoring/dania-neighbour/cover.webp"
  genre: ["Survival horror", "Stealth"]
---

제 학생 다냐가 첫 번째 큰 게임 [The Man Across the Street](https://newftertwo.itch.io/the-man-across-the-street)를 itch.io에 출시했습니다. 브라우저에서 바로 플레이할 수 있는 게임입니다. Hello Neighbor에서 영감을 받은 1인칭 3D 게임으로, 넓은 집, 소리를 듣고 플레이어를 찾아다니는 이웃, 열쇠와 잠긴 문, 영화 같은 오프닝이 있습니다. 다냐는 1년 넘게 매주 수업에서 이 게임을 만들었고, 마지막 두 번의 수업은 모두 출시 준비에 썼습니다. 아래에서 출시 과정과 직접 따라 할 수 있는 itch.io 게임 출시 체크리스트를 공유합니다.

{% include blog/game-poster.html title='<span>The Man</span> Across the Street' event="student-game-itch-play-top" alt="The Man Across the Street의 안개 낀 복도: 벽의 발톱 자국과 멀리 보이는 이웃의 실루엣" hook="2층 집, 열쇠, 그리고 당신의 발소리를 모두 듣는 이웃." play="itch.io에서 플레이" note="제 학생 다냐가 만든 게임입니다. 브라우저에서 무료로 바로 플레이할 수 있습니다. 키보드와 마우스가 필요하고, 헤드폰을 쓰면 더 무섭습니다." %}

## 게임에 들어 있는 것

게임은 Unity 6로 만들었습니다. 플레이어는 마당이 있는 2층 집에 들어가 열쇠를 찾고, 그동안 이웃이 방을 순찰합니다.

- **AI 이웃:** 플레이어를 보고, 발소리와 던진 물건 소리를 듣고, 소리가 난 곳을 확인하러 가고, 추격하며, 밤에는 잠을 잡니다.
- **5칸 인벤토리:** 물건을 줍고, 던지고, 사용할 수 있으며 손전등도 있습니다.
- **열쇠와 문:** 잠긴 문은 맞는 열쇠로만 열리고, 사다리와 목표도 있습니다.
- **분위기:** 낮과 밤, 바람과 벽난로, 이웃의 발소리, 시작 컷씬.
- **메뉴와 일시정지:** 메인 메뉴, Esc 일시정지, 다시 하기와 메뉴 버튼이 있는 패배 화면.

게임 저장소에는 2025년 9월부터 쌓인 180개가 넘는 작업 기록이 있습니다. 집 모델은 기성 3D 에셋을 활용했고, 다냐는 스토리를 세심하게 구상하고 인벤토리, 애니메이션, 사운드, 오프닝을 직접 만들었습니다. 저는 이웃의 로직과 열쇠 시스템을 도왔습니다.

![The Man Across the Street에서 계단 옆 어두운 복도를 따라 플레이어에게 달려오는 이웃](/assets/images/tutoring/dania-neighbour/shot-1.webp)

## 다냐가 말하는 자신의 게임

출시 후 다냐에게 다섯 가지 질문을 했습니다. 말을 조금만 다듬은 답변입니다.

**왜 Hello Neighbor였나요?** "이웃에게서 도망치고, 여러 물건을 찾고, 그의 집에 몰래 들어가는 아이디어 자체가 좋았어요. 하지만 그대로 베끼고 싶지는 않았어요. 그래서 제 기능과 메커니즘을 더해서 비슷하지만 독창적인 경험이 되도록 했어요."

**가장 힘들었던 점은?** "자유 시간이 부족했어요. 학교와 공부에 힘이 많이 들었어요. 가끔은 수업 시간에만 게임을 만들 수 있어서 진도가 느렸고 의욕도 조금 떨어졌어요. 그래도 결국 마음을 다잡고 게임을 완성했어요."

**가장 자랑스러운 점은?** "비슷한 콘셉트인데도 다른 것을 만들어 냈다는 점이요. 저에게 이 게임은 Hello Neighbor의 복사본이 아니라 완전히 별개의 게임이에요."

**플레이어에게 주는 팁:** "서두르지 마세요. 자동 저장이 없어서 이웃에게 잡히면 물건을 다 모았어도 처음부터 다시 해야 해요."

**다음 계획은?** "콘텐츠를 더 넣고 이웃이 더 다양한 행동을 하게 만들고 싶어요. 덫 애니메이션은 이미 있지만 덫 자체는 아직 없어요. 아이템은 계속 무작위로 나오더라도 맵이 플레이어에게 어디로 갈지 알려 주면 좋겠어요."

![The Man Across the Street의 안개 낀 지붕, 철제 난간과 까마귀 풍향계](/assets/images/tutoring/dania-neighbour/shot-3.webp)

## 출시 전에 고친 것들

출시 며칠 전에 프로젝트를 다시 살펴보고 플레이를 방해하는 문제를 짧게 정리했습니다. 우리가 해결한 것은 다음과 같습니다.

- **일시정지:** 예전에는 E 키가 손전등을 켜면서 동시에 게임을 종료했습니다. 이제 메뉴 키는 일시정지 중에만 작동하고, 일시정지가 실제로 게임을 멈춥니다.
- **패배 화면:** 이웃에게 잡히면 바로 재시작하는 대신 다시 하기와 메뉴 버튼이 있는 화면이 나옵니다.
- **디버그 구체:** 이웃이 소리를 "듣는" 구체는 이제 디버그 모드에서만 보이고 일반 게임에서는 보이지 않습니다.
- **집 주변 세계:** 다냐는 울타리가 있는 마당, 주변 마을, 바람 소리가 나는 새 오프닝, 메인 메뉴를 추가했습니다.
- **빌드:** itch.io용 최종 웹 빌드(HTML5 / WebGL)는 제가 직접 만들었고, 다냐는 게임을 마무리하고 스크린샷을 찍었습니다.

출시 전에 큰 리팩터링은 일부러 하지 않았습니다. 출시까지 수업이 두 번 남았을 때는 플레이어가 보는 문제를 고치고, 이미 잘 돌아가는 코드는 건드리지 않는 편이 낫습니다.

## itch.io에 게임을 올리는 방법: 우리의 체크리스트

itch.io는 첫 출시에 잘 맞습니다. 하룻저녁이면 무료로 페이지를 만들 수 있고, 게임이 폴더 속에 머물지 않고 사람들에게 닿습니다. 우리는 **The Man Across the Street**를 `.exe` 다운로드가 아닌 **브라우저 전용 웹 게임(HTML5 / WebGL)**으로 출시했습니다. 낯선 `.exe` 파일을 내려받아 실행하는 것은 보안 경고나 악성코드 우려 때문에 위험해 보이고, 많은 플레이어가 아예 건너뛰기 때문입니다. 웹 빌드라면 클릭 한 번으로 안전하게 바로 시작할 수 있습니다. 다냐와 함께 거친 단계는 다음과 같습니다.

<ol class="scene-steps" role="list">
<li class="scene-step">
<p markdown="span">**WebGL 빌드 만들기.** Unity 6에서는 File → Build Profiles → Web입니다. 씬 순서가 맞는지 확인하고(우리 게임은 메뉴가 첫 번째), 비어 있는 별도 폴더에 빌드합니다.</p>
{% include blog/itch-step.html n=1 %}
</li>
<li class="scene-step">
<p markdown="span">**브라우저에서 테스트하기.** 에디터가 아니라 로컬 웹 서버에서 빌드를 실행하고 메뉴부터 처음 몇 분을 플레이해 봅니다. 에디터에서 보이지 않던 버그가 브라우저에서 자주 나타납니다.</p>
{% include blog/itch-step.html n=2 %}
</li>
<li class="scene-step">
<p markdown="span">**브라우저용 zip으로 묶기.** `index.html`이 `.zip` 파일의 루트에 오도록 묶습니다. itch.io에서 프로젝트 종류를 **HTML**로 고르고 브라우저에서 실행되도록 표시합니다. `.exe`는 필요하지 않습니다. 웹 게임 제한은 압축을 푼 뒤 파일 1,000개, 전체 500MB, 파일당 200MB까지입니다. ([itch.io HTML5 게임 규정](https://itch.io/docs/creators/html5))</p>
{% include blog/itch-step.html n=3 %}
</li>
<li class="scene-step">
<p markdown="span">**스크린샷 찍기.** itch.io는 스크린샷 3~5장을 권장합니다. 우리는 Unity Recorder 패키지로 UI 없이 게임 화면만 찍었습니다.</p>
{% include blog/itch-step.html n=4 %}
</li>
<li class="scene-step">
<p markdown="span">**표지 준비하기.** 비율은 315:250이고, 최소 크기보다 크게, 예를 들어 630×500 픽셀로 만드는 편이 좋습니다.</p>
{% include blog/itch-step.html n=5 %}
</li>
<li class="scene-step">
<p markdown="span">**설명 쓰기.** 게임 내용, 조작법, 이웃이 하는 일을 짧게 씁니다. 장르를 고르고 태그를 최대 10개까지 추가합니다.</p>
{% include blog/itch-step.html n=6 %}
</li>
<li class="scene-step">
<p markdown="span">**페이지 공개하기.** 새 itch.io 페이지는 기본적으로 비공개입니다. 페이지를 살펴보고 브라우저 실행을 확인한 다음에 공개로 바꿉니다.</p>
{% include blog/itch-step.html n=7 %}
</li>
</ol>

단계와 제한 사항은 [itch.io 공식 제작자 가이드](https://itch.io/docs/creators/getting-started)에 나와 있습니다.

itch.io 계정과 게임 페이지는 학생이 부모님과 함께 직접 만들고, 제가 빌드를 올릴 수 있도록 저를 페이지 관리자로 추가합니다. 학생의 게임이니 출시도 학생의 몫이어야 합니다.

## 자주 묻는 질문: itch.io 게임 출시

### itch.io에 게임을 올리는 것은 무료인가요?

네. 계정과 게임 페이지는 무료입니다. 게임을 무료로 공개하거나, 자발적인 후원을 받거나, 가격을 정할 수 있습니다.

### 웹 게임 로딩이 왜 0%에 오래 머무르나요?

대부분 빌드 크기 때문입니다. 다냐의 게임은 약 150MB라서 처음 실행할 때 파일을 내려받는 동안 진행 바가 최대 1분 정도 0%에 머무를 수 있습니다. 게임 설명에도 이 내용을 적어 두었습니다. 빌드가 작을수록 탭을 닫는 플레이어가 줄어듭니다.

### 휴대폰에서도 플레이할 수 있나요?

이 게임은 키보드와 마우스가 필요해서 할 수 없습니다. 여러분의 게임이 터치 조작을 지원한다면 itch.io 설정에서 Mobile friendly를 선택하세요.

## 출시가 학생에게 중요한 이유

게임이 에디터 안에만 있을 때는 학생과 선생님만 볼 수 있습니다. 출시하고 나면 친구, 반 친구, 처음 보는 사람들도 플레이할 수 있습니다. 학생은 시작한 일을 끝내는 법을 배웁니다. 작은 부분까지 다듬고, 플레이어의 눈으로 버그를 찾고, 설명을 쓰고, 자신의 작업을 보여 주는 법입니다.

저에게 1년 수업의 가장 좋은 결과는 수료증이 아니라 누구나 브라우저에서 바로 플레이할 수 있는 게임입니다.

## 자녀도 자신만의 게임을 만들고 싶다면

[청소년 유니티 입문: 하룻저녁에 만드는 첫 2D 게임](https://sivochka.com/ko/blog/unity-first-game-for-teens/)처럼 작은 게임부터 시작할 수 있습니다. 자녀에게 이미 큰 게임 아이디어가 있고 출시까지 가 보고 싶다면 [Unity와 C# 1:1 수업](https://sivochka.com/ko/tutoring/unity/)이 어떻게 진행되는지 살펴보세요.

[itch.io](https://newftertwo.itch.io/the-man-across-the-street)에서 플레이할 수 있습니다.
