---
layout: "post"
title: ".sb3 파일 여는 법: 스크래치 온라인, 오프라인, 태블릿"
description: ".sb3 파일은 스크래치 3 프로젝트입니다. 브라우저, 인터넷 없는 스크래치 앱, 태블릿에서 여는 법과 스크립트를 파이썬 코드로 보는 법을 정리했습니다."
last_modified_at: null
date: "2026-12-13 10:00:00 +0200"
lang: "ko"
page_id: "how-to-open-sb3-file"
permalink: "/blog/how-to-open-sb3-file/"
excerpt: "아이가 학교에서 게임을 가져왔는데 컴퓨터에 낯선 .sb3 파일이 있다면? 스크래치 3 프로젝트이고 1분이면 열 수 있습니다. 4가지 방법을 소개합니다."
category: "education"
categories:
  - "education"
tags:
  - "scratch"
  - "education"
  - "tools"
author: "ihor"
image: "/assets/images/blog/cards/how-to-open-sb3-file-ko.webp"
image_alt: ".sb3 파일 여는 법: 스크래치 프로젝트를 여는 4가지 방법"
focus_keyword: "sb3 파일 열기"
seo_title: ".sb3 파일 여는 법: 스크래치 프로젝트 4가지 방법"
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

아이가 학교에서 게임을 보내왔거나 선생님이 과제를 채팅방에 올렸는데, 컴퓨터에는 `.sb3` 확장자의 낯선 파일만 있습니다. .sb3 파일은 무엇으로 열까요? 스크래치 3 프로젝트이고 1분이면 열립니다. 브라우저, 무료 스크래치 앱, 또는 스크립트를 텍스트로 보여 주는 도구를 쓰면 됩니다.

![.sb3 파일을 여는 4가지 방법: 브라우저, 스크래치 앱, 태블릿, pyScratch](/assets/images/blog/how-to-open-sb3-file/sb3-four-ways-ko.webp)

## .sb3 파일이란 무엇이고 안에 무엇이 있나

`.sb3`는 확장자만 다른 평범한 ZIP 압축 파일입니다([FileInfo의 형식 설명](https://fileinfo.com/extension/sb3)). 안에는 스크립트, 변수, 이름이 담긴 `project.json` 파일이 있고, 그 옆에 스프라이트 모양과 소리가 각각 별도 파일로 들어 있습니다. 그래서 Windows는 이 파일을 어떻게 열지 모릅니다. 이런 압축 파일에 연결된 기본 프로그램이 없기 때문입니다.

![.sb3 파일 안의 구성: project.json, 모양, 소리가 ZIP 하나에 들어 있음](/assets/images/blog/how-to-open-sb3-file/sb3-inside-ko.webp)

스크래치 2의 예전 프로젝트는 `.sb2`, 그보다 더 오래된 것은 `.sb` 확장자를 씁니다. 지금의 스크래치 편집기는 이것들도 엽니다.

## 방법 1. 브라우저의 스크래치 편집기

가장 간단한 방법이며 Windows, macOS, Linux, 크롬북에서 됩니다.

1. [스크래치 편집기](https://scratch.mit.edu/projects/editor/)를 엽니다. 로그인은 필요 없습니다.
2. 「파일」 메뉴에서 컴퓨터에서 불러오기(Load from your computer)를 고릅니다.
3. `.sb3` 파일을 선택합니다. 「Replace contents of the current project?」라고 물으면 확인을 누릅니다.

수정한 뒤에는 「파일 → 컴퓨터에 저장하기」로 프로젝트를 다시 컴퓨터에 저장합니다. 로그인하지 않으면 온라인 사본이 없으니, 디스크에 있는 파일이 곧 여러분의 게임입니다.

## 방법 2. 인터넷 없이 쓰는 스크래치 앱

인터넷이 불안정하거나 아예 없다면 [오프라인 스크래치 편집기](https://scratch.mit.edu/download)를 설치하세요. 무료이고 Windows, macOS, ChromeOS, 안드로이드 태블릿용이 있습니다. 파일은 똑같이 「파일」 메뉴에서 엽니다.

오프라인 편집기는 스크래치 사이트가 프로젝트를 저장하지 못할 때도 도움이 됩니다. 수업에서는 그럴 때 게임을 `.sb3`로 저장해 두고, 그러면 적어도 모든 것이 남아 있습니다. 자세한 순서는 [스크래치 저장 안됨](https://sivochka.com/ko/blog/scratch-project-wont-save/) 글에 정리했습니다.

## 방법 3. 태블릿과 휴대폰에서

아이패드용 스크래치 앱은 따로 없지만(ScratchJr는 어린아이를 위한 다른 프로그램입니다) 편집기는 브라우저에서 돌아갑니다. 사이트를 열고 「파일」을 눌러 「파일」 앱에서 `.sb3`를 고르면 됩니다. 안드로이드 태블릿에서는 브라우저와 앱 모두 쓸 수 있습니다.

휴대폰은 스크래치에 불편합니다. 블록이 작고 무대도 작습니다. 휴대폰에서는 파일을 저장만 해 두고 나중에 컴퓨터나 태블릿에서 여는 편이 좋습니다.

## 방법 4. .sb3 스크립트를 파이썬 코드로 보기

스크래치에서 프로젝트를 열 필요 없이, 무엇이 쓰여 있는지만 알고 싶을 때가 있습니다. 예를 들어 아이가 파이썬으로 넘어가면서 자기 게임을 텍스트로 보고 싶어 할 때입니다. 그래서 저는 [pyScratch](https://sivochka.com/pyScratch/ko/)를 만들었습니다. `.sb3`를 페이지에 끌어다 놓고 스프라이트를 고르면, 스크립트가 파이썬 스타일 코드로 나타나고 옆에 같은 스크래치 블록이 보입니다. 「Inspector (.sb3)」 탭은 프로젝트에 스프라이트와 소리가 몇 개인지, 어떤 파일이 가장 무거운지도 보여 줍니다.

아이들이 첫 수업에서 자주 만드는 작은 클리커 게임으로 보면 이렇습니다. 왼쪽은 텍스트로 쓴 스크립트, 오른쪽은 같은 Scratch 블록입니다. 「무대에서 실행」을 누르고 스프라이트를 클릭해 보세요. 열 번째 클릭에서 「성공!」이라고 말합니다.

{% capture py %}
@when_flag_clicked
def main():
    점수 = 0
    goto(0, 0)
    say("나를 클릭해!", 2)

@when_this_sprite_clicked
def on_sprite_clicked():
    점수 += 1
    change_size(10)
    wait(0.1)
    change_size(-10)
    if 점수 == 10:
        say("성공!", 2)
{% endcapture %}
{% capture sb %}
when flag clicked
set [점수 v] to (0)
go to x: (0) y: (0)
say [나를 클릭해!] for (2) seconds

when this sprite clicked
change [점수 v] by (1)
change size by (10)
wait (0.1) seconds
change size by (-10)
if <(점수) = (10)> then
  say [성공!] for (2) seconds
end
{% endcapture %}
{% include py-scratch.html python=py blocks=sb %}

![pyScratch의 Inspector (.sb3) 탭: 스프라이트, 소리, project.json 크기, 프로젝트 파일 목록](/assets/images/blog/pyscratch-inspector.webp)

스크래치와 파이썬 사이에는 늘 큰 간격이 있었고, pyScratch는 그 간격을 건너는 가장 친절한 한 걸음이 되도록 만들었습니다. 한계도 솔직히 말씀드리면, 아직 테스트 단계라 스크래치를 그대로 재현하지는 못합니다. 파일은 브라우저 안에서만 처리되고 어디에도 업로드되지 않지만, 원본 `.sb3`는 따로 보관하세요.

## .sb3 파일이 열리지 않는 이유

| 증상 | 가능한 원인 | 해결 방법 |
|---|---|---|
| Windows가 프로그램을 고르라고 함 | 파일을 더블클릭함 | 스크래치의 「파일」 메뉴로 열기 |
| 스크래치가 프로젝트를 불러오지 못했다고 함 | 파일이 손상됐거나 끝까지 받아지지 않음 | 파일을 압축해서 다시 보내 달라고 하기 |
| 이름이 `.sb3.zip` 또는 `.zip`으로 끝남 | 메신저나 메일이 확장자를 바꿈 | 이름을 다시 `.sb3`로 바꾸기 |
| 프로젝트는 열리지만 소리나 모양이 없음 | 안의 파일이 너무 큼 | pyScratch 인스펙터에서 크기 확인 |

## 프로젝트를 지키는 습관 하나

아이들은 알려 주지 않으면 로컬 사본을 거의 만들지 않습니다. 아주 흔한 문제이고 스크래치만의 일도 아닙니다. 수업이 끝날 때마다 게임을 `.sb3`로 저장하고 항상 같은 폴더에 넣어 두세요. 아이가 블록을 넘어 다음 단계를 묻는다면 [스크래치와 파이썬 전환 수업](https://sivochka.com/ko/tutoring/scratch/)이 어떻게 진행되는지 확인해 보세요.
