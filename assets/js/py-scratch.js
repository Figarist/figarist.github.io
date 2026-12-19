/*
 * Python <-> Scratch cards (_includes/py-scratch.html).
 * 1. When a card comes near the viewport, loads the vendored scratchblocks (+ the page language) and draws the
 *    blocks, written once in English, as Scratch 3 blocks in the page language (menu values included).
 * 2. The "Run" button replaces itself with the pyScratch stage (?embed=stage&autorun=1&code=...) in an iframe;
 *    the stage reports its height with postMessage({ type: 'pyscratch:height' }).
 * 3. Blocks-only cards (e.g. LEGO WeDo 2.0) convert their Scratch 3 script to pyScratch Python DSL and offer
 *    direct "Open in pyScratch" (?tab=blocks) and "Download .sb3" (?dl=1) links.
 */
(function () {
  'use strict';
  var cards = document.querySelectorAll('[data-pysb]');
  if (!cards.length) return;

  var script = document.currentScript;
  var vendor = (script && script.getAttribute('data-vendor')) || '/assets/vendor/scratchblocks/';
  var loading = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function loadBlocks(lang) {
    if (!loading) {
      loading = loadScript(vendor + 'scratchblocks.min.js').then(function () {
        return lang === 'en' ? null : loadScript(vendor + lang + '.js').catch(function () { return null; });
      });
    }
    return loading;
  }

  // Document.translate() keeps menu values in English: swap "[left-right v]" / "(random position v)" ourselves.
  function translateMenus(text, lang) {
    var map = (window.pysbDropdowns || {})[lang];
    if (!map) return text;
    var swap = function (open, close) {
      return function (m, value) {
        return Object.prototype.hasOwnProperty.call(map, value) ? open + map[value] + ' v' + close : m;
      };
    };
    return text.replace(/\[([^\[\]\n]+?) v\]/g, swap('[', ']')).replace(/\(([^()\n]+?) v\)/g, swap('(', ')'));
  }

  function renderBlocks(card) {
    var pre = card.querySelector('.pysb__blocks');
    if (!pre || pre.getAttribute('data-done')) return;
    var sb = window.scratchblocks;
    var lang = card.getAttribute('data-lang') || 'en';
    var text = pre.textContent;
    var doc = sb.parse(text, { languages: ['en'] });
    if (lang !== 'en' && sb.allLanguages[lang]) {
      doc.translate(sb.allLanguages[lang]);
      text = translateMenus(doc.stringify(), lang);
      doc = sb.parse(text, { languages: [lang, 'en'] });
    }
    var scale = card.clientWidth >= 640 ? 0.85 : 0.78;
    var svg = sb.newView(doc, { style: 'scratch3', scale: scale }).render();
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', text);
    var box = document.createElement('div');
    box.className = 'pysb__svg';
    box.appendChild(svg);
    pre.setAttribute('data-done', '1');
    pre.hidden = true;
    pre.parentNode.insertBefore(box, pre.nextSibling);
  }

  function renderWhenNear(card) {
    var lang = card.getAttribute('data-lang') || 'en';
    var go = function () {
      loadBlocks(lang).then(function () { renderBlocks(card); }).catch(function (e) {
        console.warn('scratchblocks failed, showing the text version', e);
      });
    };
    if (!('IntersectionObserver' in window)) { go(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); go(); }
    }, { rootMargin: '600px 0px' });
    io.observe(card);
  }

  function b64url(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function convertCondition(expr) {
    var s = String(expr || '').trim();
    var m;
    if ((m = s.match(/^\(\s*distance\s*\)\s*([<>])\s*\((-?\d+(?:\.\d+)?)\)$/i))) {
      return 'wedo_distance() ' + m[1] + ' ' + m[2];
    }
    if ((m = s.match(/^tilted\s+\[([^\]]+?)\s+v\]\??$/i))) {
      return 'wedo_tilted(' + JSON.stringify(m[1].trim()) + ')';
    }
    if ((m = s.match(/^not\s+<(.+)>$/i))) {
      var inner = convertCondition(m[1]);
      return inner ? 'not (' + inner + ')' : null;
    }
    return null;
  }

  // Deterministic Scratch 3.0 (WeDo 2.0 + core) -> pyScratch Python DSL converter
  function scratchblocksToPython(raw) {
    var lines = String(raw || '').split('\n');
    var out = [];
    var indent = 0;
    var inScript = false;
    var fnIdx = 0;
    var pad = function (n) { return new Array(n + 1).join('    '); };
    var push = function (line) { out.push(pad(indent) + line); };

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].replace(/\s*::\s*[a-zA-Z0-9_-]+\s*$/, '').trim();
      if (!line) {
        if (inScript && indent === 1) {
          out.push('');
          indent = 0;
          inScript = false;
        }
        continue;
      }

      var m;
      // Hat blocks
      if (/^when\s+(?:green\s+)?flag\s+clicked$/i.test(line)) {
        if (inScript) out.push('');
        indent = 0;
        fnIdx++;
        out.push('@when_flag_clicked');
        out.push('def script_' + fnIdx + '():');
        indent = 1;
        inScript = true;
        continue;
      }
      if ((m = line.match(/^when\s+\[([^\]]+?)\s+v\]\s+key\s+pressed$/i))) {
        if (inScript) out.push('');
        indent = 0;
        fnIdx++;
        out.push('@when_key_pressed(' + JSON.stringify(m[1].trim()) + ')');
        out.push('def script_' + fnIdx + '():');
        indent = 1;
        inScript = true;
        continue;
      }
      if ((m = line.match(/^when\s+distance\s+\[([<>])\s+v\]\s+\((-?\d+(?:\.\d+)?)\)$/i))) {
        if (inScript) out.push('');
        indent = 0;
        fnIdx++;
        out.push('@when_wedo_distance(' + JSON.stringify(m[1]) + ', ' + m[2] + ')');
        out.push('def script_' + fnIdx + '():');
        indent = 1;
        inScript = true;
        continue;
      }
      if ((m = line.match(/^when\s+tilted\s+\[([^\]]+?)\s+v\]$/i))) {
        if (inScript) out.push('');
        indent = 0;
        fnIdx++;
        out.push('@when_wedo_tilted(' + JSON.stringify(m[1].trim()) + ')');
        out.push('def script_' + fnIdx + '():');
        indent = 1;
        inScript = true;
        continue;
      }

      if (!inScript) return null;

      // Control C-blocks
      if (/^forever$/i.test(line)) {
        push('while True:');
        indent++;
        continue;
      }
      if ((m = line.match(/^repeat\s+\((\d+)\)$/i))) {
        push('for _ in range(' + m[1] + '):');
        indent++;
        continue;
      }
      if ((m = line.match(/^if\s+<(.+)>\s+then$/i))) {
        var cond = convertCondition(m[1]);
        if (!cond) return null;
        push('if ' + cond + ':');
        indent++;
        continue;
      }
      if (/^else$/i.test(line)) {
        if (indent <= 1) return null;
        indent--;
        push('else:');
        indent++;
        continue;
      }
      if (/^end$/i.test(line)) {
        if (indent <= 1) return null;
        indent--;
        continue;
      }
      if ((m = line.match(/^wait\s+\((-?\d+(?:\.\d+)?)\)\s+seconds?$/i))) {
        push('wait(' + m[1] + ')');
        continue;
      }
      if ((m = line.match(/^wait\s+until\s+<(.+)>$/i))) {
        var wcond = convertCondition(m[1]);
        if (!wcond) return null;
        push('wait_until(' + wcond + ')');
        continue;
      }
      if ((m = line.match(/^stop\s+\[([^\]]+?)\s+v\]$/i))) {
        push('stop(' + JSON.stringify(m[1].trim()) + ')');
        continue;
      }

      // WeDo 2.0 stack blocks
      if ((m = line.match(/^turn\s+\[([^\]]+?)\s+v\]\s+on\s+for\s+\((-?\d+(?:\.\d+)?)\)\s+seconds?$/i))) {
        push('wedo_motor_on_for(' + JSON.stringify(m[1].trim()) + ', ' + m[2] + ')');
        continue;
      }
      if ((m = line.match(/^turn\s+\[([^\]]+?)\s+v\]\s+on$/i))) {
        push('wedo_motor_on(' + JSON.stringify(m[1].trim()) + ')');
        continue;
      }
      if ((m = line.match(/^turn\s+\[([^\]]+?)\s+v\]\s+off$/i))) {
        push('wedo_motor_off(' + JSON.stringify(m[1].trim()) + ')');
        continue;
      }
      if ((m = line.match(/^set\s+\[([^\]]+?)\s+v\]\s+power\s+to\s+\((-?\d+(?:\.\d+)?)\)$/i))) {
        push('wedo_set_motor_power(' + JSON.stringify(m[1].trim()) + ', ' + m[2] + ')');
        continue;
      }
      if ((m = line.match(/^set\s+\[([^\]]+?)\s+v\]\s+direction\s+to\s+\[([^\]]+?)\s+v\]$/i))) {
        push('wedo_set_motor_direction(' + JSON.stringify(m[1].trim()) + ', ' + JSON.stringify(m[2].trim()) + ')');
        continue;
      }
      if ((m = line.match(/^set\s+light\s+color\s+to\s+\((-?\d+(?:\.\d+)?)\)$/i))) {
        push('wedo_set_light_color(' + m[1] + ')');
        continue;
      }

      // Sound / Music / Looks blocks commonly used alongside WeDo
      if ((m = line.match(/^(?:play\s+sound\s+\[([^\]]+?)\s+v\]\s+until\s+done|start\s+sound\s+\[([^\]]+?)\s+v\])$/i))) {
        var snd = (m[1] || m[2]).trim();
        push((m[1] ? 'play_sound_until_done(' : 'play_sound(') + JSON.stringify(snd) + ')');
        continue;
      }
      if ((m = line.match(/^play\s+note\s+\((\d+)\)\s+for\s+\((-?\d+(?:\.\d+)?)\)\s+beats?$/i))) {
        push('play_note(' + m[1] + ', ' + m[2] + ')');
        continue;
      }
      if ((m = line.match(/^say\s+\[([^\]]*)\]\s+for\s+\((-?\d+(?:\.\d+)?)\)\s+seconds?$/i))) {
        push('say(' + JSON.stringify(m[1]) + ', ' + m[2] + ')');
        continue;
      }
      if ((m = line.match(/^say\s+\[([^\]]*)\]$/i))) {
        push('say(' + JSON.stringify(m[1]) + ')');
        continue;
      }

      return null;
    }

    if (!fnIdx || indent > 1) return null;
    return out.join('\n').replace(/\n+$/, '') + '\n';
  }

  function code(card) {
    var el = card.querySelector('.pysb__pane--py pre code') || card.querySelector('.pysb__pane--py pre');
    return el ? el.textContent.replace(/\s+$/, '') + '\n' : '';
  }

  function makeLink(href, label, cls, gcEvent) {
    var a = document.createElement('a');
    a.className = cls;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = label;
    if (gcEvent) a.setAttribute('data-goatcounter-click', gcEvent);
    return a;
  }

  function run(card) {
    var box = card.querySelector('.pysb__run');
    var param = 'code=' + b64url(code(card));
    var editor = card.getAttribute('data-editor') || '/pyScratch/en/';
    var slug = card.getAttribute('data-slug') || 'scratch-program';
    var frame = document.createElement('iframe');
    frame.className = 'pysb__frame';
    frame.title = card.getAttribute('data-frame-title') || 'pyScratch';
    frame.src = editor + '?embed=stage&autorun=1&' + param;
    frame.style.height = Math.round(Math.min(card.clientWidth, 640) * 0.75 + 50) + 'px';
    window.addEventListener('message', function (e) {
      if (e.source !== frame.contentWindow || !e.data || e.data.type !== 'pyscratch:height') return;
      var h = Number(e.data.height);
      if (h > 80 && h < 2000) frame.style.height = h + 'px';
    });
    var bar = document.createElement('div');
    bar.className = 'pysb__actions';
    bar.appendChild(makeLink(editor + '?' + param + '&name=' + encodeURIComponent(slug), (card.getAttribute('data-open-label') || 'Open in pyScratch') + ' ↗', 'pysb__action pysb__action--primary', 'pysb-open'));
    bar.appendChild(makeLink(editor + '?' + param + '&dl=1&name=' + encodeURIComponent(slug), (card.getAttribute('data-dl-label') || 'Download .sb3'), 'pysb__action', 'pysb-dl'));
    var stage = document.createElement('div');
    stage.className = 'pysb__stage';
    stage.appendChild(frame);
    stage.appendChild(bar);
    box.replaceWith(stage);
  }

  Array.prototype.forEach.call(cards, function (card) {
    renderWhenNear(card);
    var box = card.querySelector('.pysb__run');
    var btn = card.querySelector('[data-pysb-run]');
    if (box && btn) {
      box.hidden = false;
      btn.addEventListener('click', function () { run(card); });
      return;
    }
    var actions = card.querySelector('.pysb__actions');
    var pre = card.querySelector('.pysb__blocks');
    if (actions && pre) {
      var py = scratchblocksToPython(pre.textContent);
      if (py) {
        var editor = card.getAttribute('data-editor') || '/pyScratch/en/';
        var slug = card.getAttribute('data-slug') || 'wedo-program';
        var q = 'code=' + b64url(py) + '&tab=blocks&name=' + encodeURIComponent(slug);
        actions.appendChild(makeLink(editor + '?' + q, (card.getAttribute('data-open-label') || 'Open in pyScratch') + ' ↗', 'pysb__action pysb__action--primary', 'pysb-open-' + slug));
        actions.appendChild(makeLink(editor + '?' + q + '&dl=1', card.getAttribute('data-dl-label') || 'Download .sb3', 'pysb__action', 'pysb-dl-' + slug));
        actions.hidden = false;
      }
    }
  });
}());
