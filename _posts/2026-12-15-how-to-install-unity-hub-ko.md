---
layout: "post"
title: "Unity Hub와 Unity 6 설치법: 불필요한 기가바이트 없이"
description: "Unity Hub와 Unity 6 LTS 설치 단계, 꼭 필요한 모듈, 디스크 용량, 내 컴퓨터에서 돌아가는지까지 정리했습니다. 청소년과 학부모를 위한 안내입니다."
last_modified_at: "2026-12-22 10:00:00 +0200"
date: "2026-12-15 10:00:00 +0200"
lang: "ko"
page_id: "how-to-install-unity-hub"
permalink: "/blog/how-to-install-unity-hub/"
excerpt: "아이가 첫 게임을 만들고 싶어 하는데 Unity 설치 프로그램은 모듈 열 개를 권하며 디스크 절반을 차지합니다. 모듈 두 개로 Unity Hub와 Unity 6 LTS를 설치하는 방법입니다."
category: "education"
categories:
  - "education"
tags:
  - "unity"
  - "gamedev"
  - "education"
author: "ihor"
image: "/assets/images/blog/cards/how-to-install-unity-hub-ko.webp"
image_alt: "Unity Hub와 Unity 6 설치법: 불필요한 기가바이트 없이"
focus_keyword: "유니티 설치 방법"
seo_title: "Unity Hub와 Unity 6 설치 방법: 모듈, 용량, 단계별 안내"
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

아이가 첫 게임을 만들겠다며 Unity를 내려받았는데, 설치 프로그램이 Android, iOS, Linux, 문서, 언어 팩까지 긴 모듈 목록을 보여 줍니다. 전부 체크하면 첫 장면을 만들기도 전에 C 드라이브가 가득 찹니다. 유니티 설치 방법은 생각보다 간단합니다. 필요한 것은 세 가지입니다. Unity Hub, LTS 표시가 붙은 에디터 한 버전, 그리고 모듈 두 개. 나머지는 정말 필요해질 때 추가하면 됩니다.

![Unity 설치 시 고를 모듈: Visual Studio와 WebGL은 선택, Android, iOS, 문서, 언어 팩은 해제](/assets/images/blog/how-to-install-unity-hub/unity-modules-ko.webp)

## 내 컴퓨터에서 Unity 6가 돌아갈까

Unity 6.7 LTS는 Windows 10 21H1 이상(64비트), Windows 11, macOS Ventura 13 이상, Ubuntu 24.04와 26.04에서 동작합니다. Unity는 RAM을 최소 8GB 이상 권장합니다. 전체 목록은 [공식 시스템 요구 사항](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements)에 있습니다.

| 시스템 | Unity 6.7 에디터 최소 조건 | 참고 |
|---|---|---|
| Windows | Windows 10 21H1(x64) 또는 Windows 11 | DirectX 10/11/12 또는 Vulkan 지원 그래픽 카드 |
| macOS | Ventura 13 이상 | Apple M1 이상 Mac. Intel Mac 지원은 지원 중단 예정으로 표시됨 |
| Linux | Ubuntu 24.04 또는 26.04 | GNOME 데스크톱 |
| 크롬북, 아이패드, 휴대폰 | 지원 안 됨 | 에디터는 일반 노트북이나 PC가 필요함 |

특정 노트북을 빠르게 확인하려면 [Can I Run Unity](https://sivochka.com/canirunUnity/ko/)를 열어 보세요. 아무것도 내려받기 전에 메모리와 그래픽 카드가 충분한지 알려 줍니다.

## Unity는 디스크를 얼마나 차지할까

Windows용 Unity 6.7 LTS 에디터는 설치 후 약 9.2GB를 차지하고, Android와 WebGL 모듈까지 설치하면 약 27GB가 됩니다. 모듈별 크기는 [Unity 6 용량 표](https://sivochka.com/canirunUnity/ko/#unity-size)에서 볼 수 있습니다. 하지만 설치 중에는 공간이 더 필요합니다. 설치 프로그램이 먼저 임시 파일을 풀기 때문입니다. 작은 구성도 마찬가지입니다. [Unity 포럼의 한 테스트](https://discussions.unity.com/t/unity-hub-feature-request-optimise-installation-of-editor/1690858)에서는 Unity 6.2 설치 중 사용량이 최대 약 26GB까지 올라갔고, 설치가 끝난 뒤 약 8.5GB가 남았습니다.

![Unity 용량: 설치 후 약 8.5GB, 설치 도중 최대 26GB (Unity 6.2)](/assets/images/blog/how-to-install-unity-hub/unity-disk-ko.webp)

그래서 규칙은 간단합니다. 에디터만 설치한다면 약 30GB, Android와 WebGL까지 설치한다면 약 50GB를 미리 비워 두세요. 쓰지 않는 플랫폼 모듈 하나, 두 번째 에디터 버전 하나마다 몇 기가바이트씩 늘어납니다. 패키지 캐시도 시간이 지나며 커지므로, 256GB 노트북에 Unity를 "혹시 몰라서" 두세 버전 깔아 두면 금방 문제가 됩니다.

## 유니티 설치 방법: Unity Hub 단계별 안내

Unity Hub는 관리 프로그램입니다. 에디터와 모듈을 여기서 설치하고 프로젝트도 여기서 엽니다. 순서는 다음과 같습니다([Unity 안내](https://docs.unity.com/en-us/hub/add-editor)).

1. [Unity 공식 페이지](https://unity.com/download)에서 Unity Hub를 내려받고 Unity 계정으로 로그인합니다. 학습용으로는 무료 Personal 라이선스면 충분하고, Hub가 활성화를 안내합니다.
2. C 드라이브가 작다면 먼저 설치 폴더를 바꾸세요. 톱니바퀴 **Settings** → **Installs** → **Installs location**([Hub 설정](https://docs.unity.com/en-us/hub/settings)).
3. 왼쪽에서 **Installs**를 열고 **Install Editor**를 누릅니다. **Official releases** 탭에 장기 지원 LTS 버전이 있습니다. Unity 6.7 LTS는 2026년 12월 9일 2년 지원으로 출시되었습니다([GameDev.net 소식](https://gamedev.net/news/7634-unity-67-released/)).
4. 모듈 창에서는 **Microsoft Visual Studio Community**(Windows 전용)와 브라우저에 게임을 올릴 수 있는 **WebGL Build Support**만 남기세요. Android, iOS, Linux, macOS, 문서, 언어 팩은 해제합니다.
5. **Install**을 누르고 Downloads에서 진행 상황을 확인합니다.
6. 첫 프로젝트를 만듭니다: Projects → New project → Universal 2D 또는 Universal 3D 템플릿.

나중에 모듈이 필요해지면(예: 휴대폰 게임용 Android) 다시 설치할 필요 없이 Installs → Manage → Manage modules에서 추가합니다([모듈 추가 방법](https://docs.unity.com/en-us/hub/add-modules)).

버전에 관한 팁 하나 더. 강의나 선생님이 특정 Unity 버전을 쓴다면 그 버전을 설치하세요. 프로젝트는 에디터 버전에 묶여 있어서, 이유 없이 다른 버전으로 열지 않는 편이 좋습니다.

프로젝트는 `D:\UnityProjects\FirstGame`처럼 영문 이름의 별도 폴더에 두세요. 바탕화면이나 OneDrive, Google Drive로 동기화되는 폴더는 피하는 것이 좋습니다. Unity는 `Library` 폴더에 작은 파일 수천 개를 계속 쓰기 때문에 동기화가 방해만 됩니다.

## 코드 에디터: Visual Studio, VS Code, Rider

Unity 스크립트는 C#으로 작성하며, 자동 완성이 되는 별도의 코드 에디터가 필요합니다.

- **Windows:** Visual Studio Community가 Unity와 함께 설치됩니다. Visual Studio 설치 프로그램에서는 Game development with Unity 워크로드만 있으면 됩니다.
- **Mac:** Microsoft는 [2024년 8월 31일 Visual Studio for Mac 지원을 종료](https://learn.microsoft.com/en-us/lifecycle/announcements/visual-studio-mac-end-of-servicing)했습니다. 대신 Unity 확장을 설치한 VS Code나 비상업적 용도로 무료인 JetBrains Rider를 씁니다.

그다음 Unity에 사용할 에디터를 알려 줍니다. Windows는 **Edit → Preferences → External Tools**, Mac은 **Unity → Settings → External Tools**에서 **External Script Editor**를 고릅니다.

모든 것이 잘 동작하는지 보려면 `InstallCheck.cs` 스크립트를 만들어 Main Camera에 끌어다 놓고 Play를 누르세요.

```csharp
using UnityEngine;

public class InstallCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("Unity 준비 완료!");
        Debug.Log("시스템: " + SystemInfo.operatingSystem);
        Debug.Log("그래픽 카드: " + SystemInfo.graphicsDeviceName);
    }
}
```

Console 탭에 빨간 오류 없이 세 줄이 보이면 Unity, C# 컴파일러, 코드 에디터가 함께 잘 동작하는 것입니다.

## Unity가 설치되지 않을 때

| 문제 | 가능한 원인 | 해결 방법 |
|---|---|---|
| 설치가 중간에 멈춤 | 디스크 공간 부족 | 30~50GB 확보 또는 Installs location 변경 |
| 스크립트가 메모장으로 열리고 자동 완성이 없음 | 코드 에디터 미선택 | External Tools → 에디터 선택 → Regenerate project files |
| 첫 프로젝트 열기에 몇 분이 걸림 | Unity가 `Library` 폴더를 처음 만드는 중 | 기다리기. 다음부터는 더 빠름 |
| 오래된 Mac에 Unity 6가 설치되지 않음 | macOS가 Ventura 13보다 오래됨 | macOS 업데이트 또는 다른 Unity 버전 사용 |

## 프로젝트를 지키는 습관 하나

아이들은 스스로 백업을 거의 하지 않습니다. 아주 흔한 문제이고 Unity도 예외가 아닙니다. 실험 한 번이 일주일 동안 만든 장면을 망가뜨릴 수 있습니다. 일주일에 한 번 `Library`를 뺀 프로젝트 폴더를 압축하거나(Unity가 다시 만듭니다), Unity용 `.gitignore`가 있는 Git 저장소를 만드세요.

설치 프로그램과 씨름하지 않고 바로 게임을 만들고 싶다면 [Unity와 C# 수업](https://sivochka.com/ko/tutoring/unity/)이 어떻게 진행되는지 살펴보세요.
