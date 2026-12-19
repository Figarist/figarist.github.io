(function () {
  var root = document.getElementById("tutoring-calculator");
  if (!root) return;
  var lang = root.getAttribute("data-calc-lang") || "en";
  var base = root.getAttribute("data-base-url") || "/tutoring/";
  // age stays empty and devicePicked false until the visitor chooses: the message must never state a default as a fact.
  var state = { age: "", goal: "unity", device: "pc", devicePicked: false, hw: "" };

  var copy = {
    uk: {
      unity: ["Unity & C#", "За 1–3 місяці учень збере власну 2D/3D-гру з фізикою, UI та скриптами на C# (як кейси учнів Дані та Максима)."],
      python: ["Python (алгоритми, скрипти, боти)", "Синтаксис Python з нуля: змінні, функції, цикли, власні консольні ігри, боти та підготовка до алгоритміки."],
      minecraft: ["Python у Minecraft (Minescript)", "Автоматизація будівництва, міні-ігри та реальний синтаксис Python прямо у світі Minecraft Java."],
      scratch: ["Scratch (візуальне програмування)", "Ідеальний старт для логіки, циклів і координат без складного друку коду — перша гра вже на 1–2 уроці."],
      informatics: ["Шкільна інформатика та алгоритми", "Системне підтягування програми UA / EU / US / CA, логіка, структури даних і впевненість на уроках."],
      tabWarn: "Для Unity 6, Python та Minecraft Java/Minescript потрібен ПК або ноутбук (Windows/macOS). На планшеті доступний лише Scratch.",
      weakWarn: "На слабкому ноутбуці/Chromebook краще стартувати з Scratch або легкого Python/2D-логіки; 3D у Unity може гальмувати.",
      ageWarn: "Для віку 6–8 років зазвичай краще почати зі Scratch, якщо дитина ще не друкує впевнено англійською на клавіатурі.",
      msg: {
        hi: "Вітаю, Ігоре! Хочу дізнатися про індивідуальні заняття (сайт sivochka.com).",
        goal: "Напрям: ",
        tip: "Порада калькулятора: ",
        dev: "Техніка: ",
        rateOk: "Тариф 1000 грн / 20 € за 60 хв підходить.",
        rateNo: "Хочу обговорити тариф.",
        age: "Вік учня: "
      },
      hwOk: "Пристрій перевірено: {cores} потоків CPU, WebGL2 {webgl} — підходить для Unity/Python.",
      hwLow: "Пристрій перевірено: {cores} потоків CPU, WebGL2 {webgl} — краще підійде Scratch або легкий Python.",
      hwMobile: "Ви зараз зі смартфона чи планшета — цей тест перевіряє поточний пристрій. Для Unity, Python і Minecraft відкрийте перевірку з комп’ютера, за яким займатиметься дитина."
    },
    ru: {
      unity: ["Unity & C#", "За 1–3 месяца ученик соберёт свою 2D/3D-игру с физикой, UI и скриптами на C#."],
      python: ["Python (алгоритмы, скрипты, боты)", "Чистый Python с нуля: переменные, функции, циклы, свои мини-проекты, боты и уверенная база алгоритмов."],
      minecraft: ["Python в Minecraft (Minescript)", "Автоматизация строительства, мини-игры и настоящий синтаксис Python в Minecraft Java."],
      scratch: ["Scratch (визуальное программирование)", "Идеальный старт для логики, циклов и координат — первая игра уже на 1–2 занятии."],
      informatics: ["Школьная информатика и алгоритмы", "Системная подготовка по программе UA / EU / US / CA и алгоритмическое мышление."],
      tabWarn: "Для Unity 6, Python и Minecraft Java/Minescript нужен ПК или ноутбук (Windows/macOS). На планшете доступен только Scratch.",
      weakWarn: "На слабом ноутбуке/Chromebook лучше начать со Scratch или лёгкого Python.",
      ageWarn: "В 6–8 лет обычно комфортнее стартовать со Scratch, если ребёнок ещё не печатает уверенно на английской раскладке.",
      msg: {
        hi: "Здравствуйте, Игорь! Хочу узнать об индивидуальных занятиях (сайт sivochka.com).",
        goal: "Направление: ",
        tip: "Совет калькулятора: ",
        dev: "Техника: ",
        rateOk: "Тариф 1000 грн / 20 € за 60 мин подходит.",
        rateNo: "Хочу обсудить тариф.",
        age: "Возраст ученика: "
      },
      hwOk: "Проверено: {cores} потоков CPU, WebGL2 {webgl} — подходит для Unity/Python.",
      hwLow: "Проверено: {cores} потоков CPU, WebGL2 {webgl} — лучше начать со Scratch или лёгкого Python.",
      hwMobile: "Вы сейчас со смартфона или планшета — тест проверяет текущее устройство. Для Unity, Python и Minecraft откройте проверку с компьютера, за которым будет заниматься ребёнок."
    },
    ko: {
      unity: ["Unity & C#", "1~3개월 안에 C# 스크립트와 물리 엔진을 활용한 나만의 2D/3D 게임을 완성합니다."],
      python: ["Python (알고리즘·스크립트·봇)", "변수, 함수, 반복문 등 Python 핵심 문법부터 나만의 미니 프로그램과 봇 제작까지 탄탄하게 익힙니다."],
      minecraft: ["Minecraft Python (Minescript)", "마인크래프트 Java 월드 안에서 직접 Python 코드를 작성해 건축과 미니게임을 자동화합니다."],
      scratch: ["Scratch 블록 코딩", "복잡한 타이핑 없이 반복문, 좌표, 게임 로직을 1~2회차 만에 재미있게 익힙니다."],
      informatics: ["학교 정보/알고리즘", "기초 알고리즘, 자료구조 및 학교 정보 교과 과정을 체계적으로 보완합니다."],
      tabWarn: "Unity 6, Python 및 Minecraft Java는 Windows/macOS PC가 필요합니다. 태블릿에서는 Scratch만 가능합니다.",
      weakWarn: "저사양 노트북/Chromebook에서는 Scratch 또는 가벼운 Python으로 시작하는 것을 권장합니다.",
      ageWarn: "6~8세는 영문 타이핑이 아직 익숙하지 않다면 Scratch로 먼저 시작하는 것을 권장합니다.",
      msg: {
        hi: "안녕하세요, 이호르 선생님! 개인 수업에 대해 문의드리고 싶습니다 (sivochka.com).",
        goal: "분야: ",
        tip: "계산기 추천: ",
        dev: "기기: ",
        rateOk: "60분 €20 수업료에 동의합니다.",
        rateNo: "수업료를 상의하고 싶습니다.",
        age: "학생 나이: "
      },
      hwOk: "확인됨: CPU {cores}스레드, WebGL2 {webgl} — Unity/Python 가능.",
      hwLow: "확인됨: CPU {cores}스레드, WebGL2 {webgl} — Scratch/Python 권장.",
      hwMobile: "현재 스마트폰이나 태블릿에서 접속 중입니다. Unity, Python, Minecraft는 학생이 사용할 PC/노트북에서 확인해 주세요."
    },
    en: {
      unity: ["Unity & C#", "In 1–3 months, the student builds a playable 2D/3D game with physics, UI, and real C# scripts."],
      python: ["Python (Scripts, Bots & Algorithms)", "Core Python from scratch: variables, functions, loops, console games, automation scripts, and problem solving."],
      minecraft: ["Python in Minecraft (Minescript)", "Automate builds, create mini-games, and learn real Python syntax inside Minecraft Java."],
      scratch: ["Scratch (Visual Coding)", "Best start for logic, loops, and coordinates—first playable game within 1–2 lessons."],
      informatics: ["School CS & Algorithms", "Structured support for UA / EU / US / CA school computer science and problem solving."],
      tabWarn: "Unity 6, Python, and Minecraft Java require a Windows/macOS PC or laptop. Tablets only support Scratch.",
      weakWarn: "On a low-spec laptop or Chromebook, starting with Scratch or lightweight Python is smoother.",
      ageWarn: "For ages 6–8, starting with Scratch is usually smoother unless the student already types English syntax comfortably.",
      msg: {
        hi: "Hi Ihor! I would like to ask about 1-on-1 lessons (from sivochka.com).",
        goal: "Subject: ",
        tip: "Calculator suggests: ",
        dev: "Device: ",
        rateOk: "The rate of €20 (~$22) per 60 min works for us.",
        rateNo: "I would like to discuss the rate.",
        age: "Student's age: "
      },
      hwOk: "Device check: {cores} CPU threads, WebGL2 {webgl} — ready for Unity/Python.",
      hwLow: "Device check: {cores} CPU threads, WebGL2 {webgl} — Scratch or lightweight Python recommended.",
      hwMobile: "You are on a phone or tablet—this test checks the current device. For Unity, Python, or Minecraft, open it on the computer your child will use."
    },
    pl: {
      unity: ["Unity & C#", "W 1–3 miesiące uczeń zbuduje własną grę 2D/3D z fizyką, UI i prawdziwymi skryptami w C#."],
      python: ["Python (algorytmy, skrypty, boty)", "Czysty Python od podstaw: zmienne, funkcje, pętle, własne mini-projekty, boty i solidne podstawy algorytmiki."],
      minecraft: ["Python w Minecrafcie (Minescript)", "Automatyzacja budowania, mini-gry i prawdziwa składnia Pythona wewnątrz Minecraft Java."],
      scratch: ["Scratch (kodowanie wizualne)", "Najlepszy start dla logiki, pętli i współrzędnych — pierwsza grywalna gra już na 1–2 lekcji."],
      informatics: ["Szkolna informatyka i algorytmy", "Systemowe wsparcie w szkolnej informatyce (PL / UA / EU / US / CA) oraz rozwiązywaniu zadań."],
      tabWarn: "Unity 6, Python i Minecraft Java wymagają komputera lub laptopa z Windows/macOS. Na tablecie działa tylko Scratch.",
      weakWarn: "Na słabszym laptopie lub Chromebooku płynniejszy będzie start od Scratcha lub lekkiego Pythona.",
      ageWarn: "W wieku 6–8 lat zazwyczaj wygodniej zacząć od Scratcha, jeśli dziecko nie pisze jeszcze swobodnie na klawiaturze po angielsku.",
      msg: {
        hi: "Dzień dobry! Chcę zapytać o indywidualne lekcje (strona sivochka.com).",
        goal: "Kierunek: ",
        tip: "Kalkulator poleca: ",
        dev: "Sprzęt: ",
        rateOk: "Stawka 20 € (~$22) za 60 min jest w porządku.",
        rateNo: "Chcę omówić stawkę.",
        age: "Wiek ucznia: "
      },
      hwOk: "Test sprzętu: {cores} wątków CPU, WebGL2 {webgl} — gotowy do Unity/Pythona.",
      hwLow: "Test sprzętu: {cores} wątków CPU, WebGL2 {webgl} — zalecany Scratch lub lekki Python.",
      hwMobile: "Otwierasz test na telefonie lub tablecie — sprawdza on bieżące urządzenie. Dla Unity, Pythona i Minecrafta uruchom test na komputerze ucznia."
    }
  };
  var L = copy[lang] || copy.en;
  var titleEl = document.getElementById("calc-res-title");
  var descEl = document.getElementById("calc-res-desc");
  var warnEl = document.getElementById("calc-res-warn");
  var tgEl = document.getElementById("calc-tg-link");
  var trackEl = document.getElementById("calc-track-link");
  var budgetEl = document.getElementById("calc-budget-ok");
  var probeOut = document.getElementById("calc-probe-out");
  var specAgeEl = document.getElementById("calc-spec-age");
  var specDevEl = document.getElementById("calc-spec-dev");
  var jumpTitleEl = document.getElementById("calc-jump-title");

  function render() {
    var track = state.goal;
    var warns = [];
    if (state.device === "tablet") {
      warns.push(L.tabWarn);
      if (track === "unity" || track === "minecraft" || track === "python") track = "scratch";
    } else if (state.device === "weak") {
      warns.push(L.weakWarn);
    }
    if (state.age === "6-8" && (track === "unity" || track === "python" || track === "minecraft")) {
      warns.push(L.ageWarn);
      track = "scratch";
    }
    var warn = warns.join(" ");
    var info = L[track] || L.unity;
    if (titleEl) titleEl.textContent = info[0];
    if (jumpTitleEl) jumpTitleEl.textContent = info[0];
    if (descEl) descEl.textContent = info[1];
    if (warnEl) {
      warnEl.hidden = !warn;
      warnEl.textContent = warn;
    }
    var ageText = state.age.replace("-", "–");
    if (specAgeEl) specAgeEl.textContent = ageText || "—";
    var activeDev = root.querySelector("[data-calc-device].is-active");
    var devText = activeDev ? activeDev.textContent.trim() : state.device;
    if (specDevEl) specDevEl.textContent = devText;
    if (trackEl) trackEl.href = base + track + "/";
    var m = L.msg;
    var lines = [m.hi, m.goal + (L[state.goal] || L.unity)[0]];
    if (track !== state.goal) lines.push(m.tip + info[0]);
    if (state.devicePicked || state.hw) lines.push(m.dev + devText + (state.hw ? " (" + state.hw + ")" : ""));
    lines.push(budgetEl && budgetEl.checked ? m.rateOk : m.rateNo);
    // Age goes last: when it was not chosen, the visitor types it right at the cursor.
    lines.push(m.age + ageText);
    if (tgEl) {
      tgEl.href = "https://t.me/Figarist?text=" + encodeURIComponent(lines.join("\n"));
      tgEl.setAttribute("data-goatcounter-click", "tutoring-calc-telegram-" + state.goal + "-" + lang);
    }
  }

  root.addEventListener("click", function (e) {
    var btn = e.target.closest(".calc-pill");
    if (!btn) return;
    var group = btn.parentElement;
    group.querySelectorAll(".calc-pill").forEach(function (b) {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
    if (btn.dataset.calcAge) state.age = btn.dataset.calcAge;
    if (btn.dataset.calcGoal) state.goal = btn.dataset.calcGoal;
    if (btn.dataset.calcDevice) {
      state.device = btn.dataset.calcDevice;
      state.devicePicked = true;
    }
    render();
  });
  if (budgetEl) budgetEl.addEventListener("change", render);

  var probeBtn = document.getElementById("calc-probe-btn");
  if (probeBtn) {
    probeBtn.addEventListener("click", function () {
      var isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 900);
      if (isMobile) {
        state.hw = "";
        if (probeOut) {
          probeOut.hidden = false;
          probeOut.textContent = L.hwMobile;
        }
        render();
        return;
      }
      var cores = navigator.hardwareConcurrency || 4;
      var gl = !!document.createElement("canvas").getContext("webgl2");
      state.hw = cores + "c, WebGL2:" + (gl ? "OK" : "No");
      var tpl = (cores >= 4 && gl) ? L.hwOk : L.hwLow;
      if (probeOut) {
        probeOut.hidden = false;
        probeOut.textContent = tpl.replace("{cores}", cores).replace("{webgl}", gl ? "OK" : "No");
      }
      render();
    });
  }
  render();
})();
