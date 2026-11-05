/**
 * Figma 대조 검증 — 쇼케이스에 실제로 렌더된 값을 읽어 figma/spec.json 과 맞춘다.
 *
 * 왜 필요한가: 치수·색을 눈으로 대조하다 보면 놓친다(radio 점 크기, segment 폭이
 * 그렇게 새 나갔다). 기대값은 Figma MCP 로 읽은 것만 spec.json 에 적고, 여기서는
 * **브라우저가 실제로 그린 값**과 비교한다 — 코드가 아니라 결과를 본다.
 *
 * 실행: npm run verify:figma   (쇼케이스가 떠 있어야 한다)
 *      BASE=http://localhost:3000 로 주소 변경 가능
 */
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPEC = JSON.parse(readFileSync(join(ROOT, 'packages/pds-react/figma/spec.json'), 'utf8'));
const BASE = process.env.BASE || 'http://localhost:3000';

const fails = [];
const passes = [];

const check = (label, actual, expected) => {
  const ok = String(actual) === String(expected);
  (ok ? passes : fails).push({ label, actual, expected, ok });
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
const pageErrors = [];
page.on('pageerror', (e) => pageErrors.push(String(e)));

await page.goto(`${BASE}/showcase`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(4000);

/* ── Button: size 축 ── */
for (const [size, exp] of Object.entries(SPEC.button.sizes)) {
  const got = await page.evaluate((h) => {
    const b = [...document.querySelectorAll('button')].find((x) => x.offsetHeight === Number(h) && x.textContent === '버튼');
    if (!b) return null;
    const cs = getComputedStyle(b);
    return { height: b.offsetHeight, padding: cs.padding, fontSize: cs.fontSize, fontWeight: cs.fontWeight, borderRadius: cs.borderRadius };
  }, exp.height);
  if (!got) { fails.push({ label: `button/size ${size}`, actual: '못 찾음', expected: exp.height }); continue; }
  for (const k of Object.keys(exp)) check(`button/size ${size}/${k}`, got[k], exp[k]);
}

/* ── Button: variant 색 ── */
for (const [v, exp] of Object.entries(SPEC.button.variants)) {
  const got = await page.evaluate((bg) => {
    const b = [...document.querySelectorAll('button')].find((x) => getComputedStyle(x).backgroundColor === bg && x.offsetHeight === 48);
    return b ? { backgroundColor: getComputedStyle(b).backgroundColor, color: getComputedStyle(b).color } : null;
  }, exp.backgroundColor);
  if (!got) { fails.push({ label: `button/${v}`, actual: '못 찾음', expected: exp.backgroundColor }); continue; }
  check(`button/${v}/bg`, got.backgroundColor, exp.backgroundColor);
  check(`button/${v}/color`, got.color, exp.color);
}

/* ── Input ── */
{
  const got = await page.evaluate(() => {
    const inp = document.querySelector('input[type="text"], input:not([type])');
    const box = inp?.closest('div');
    if (!box) return null;
    const cs = getComputedStyle(box);
    return { height: box.offsetHeight, borderRadius: cs.borderRadius, padX: cs.paddingLeft, fontSize: getComputedStyle(inp).fontSize };
  });
  if (got) {
    check('input/height', got.height, SPEC.input.height);
    check('input/padX', got.padX, SPEC.input.padX);
    check('input/borderRadius', got.borderRadius, SPEC.input.borderRadius);
    check('input/fontSize', got.fontSize, SPEC.input.fontSize);
  } else fails.push({ label: 'input', actual: '못 찾음', expected: '-' });
}

/* ── Input lg 48 (2.0.0) ── */
{
  const got = await page.evaluate(() => {
    const box = document.querySelector('[data-showcase="input-lg"] input')?.closest('div');
    if (!box) return null;
    const cs = getComputedStyle(box);
    return { height: box.offsetHeight, borderRadius: cs.borderRadius, paddingLeft: cs.paddingLeft };
  });
  if (got) for (const k of Object.keys(SPEC.input.lg)) check(`input/lg/${k}`, got[k], SPEC.input.lg[k]);
  else fails.push({ label: 'input/lg', actual: '못 찾음', expected: '-' });
}

/* ── Toggle ── */
{
  const got = await page.evaluate(() => {
    const sw = [...document.querySelectorAll('[role="switch"]')];
    // 꺼짐 트랙을 재려면 aria-checked=false 를 명시해 골라야 한다 — 폭만 보면 켜진 것이 잡힌다
    const plain = sw.find((s) => s.offsetWidth === 40 && s.getAttribute('aria-checked') === 'false');
    const on = sw.find((s) => s.getAttribute('aria-checked') === 'true');
    return plain ? { w: plain.offsetWidth, h: plain.offsetHeight, off: getComputedStyle(plain).backgroundColor, on: on ? getComputedStyle(on).backgroundColor : null } : null;
  });
  if (got) {
    check('toggle/width', got.w, SPEC.toggle.width);
    check('toggle/height', got.h, SPEC.toggle.height);
    check('toggle/on', got.on, SPEC.toggle.on);
    check('toggle/off', got.off, SPEC.toggle.off);
  } else fails.push({ label: 'toggle', actual: '못 찾음', expected: '-' });
}

/* ── Checkbox / Radio ── */
{
  const got = await page.evaluate(() => {
    const cb = [...document.querySelectorAll('input[type=checkbox]')].map((i) => i.parentElement?.querySelector('span[aria-hidden]')).filter(Boolean);
    const on = cb.find((b) => getComputedStyle(b).backgroundColor === 'rgb(29, 127, 249)');
    const rad = [...document.querySelectorAll('input[type=radio]')].find((r) => r.checked);
    const ring = rad?.parentElement?.querySelector('span[aria-hidden]');
    // 점은 링 안 svg 의 circle 이다(firstElementChild 는 svg 전체라 21 로 잡혔다)
    const dot = ring?.querySelector('circle');
    return {
      cbBox: on?.offsetWidth, cbRadius: on ? getComputedStyle(on).borderRadius : null,
      ringBox: ring?.offsetWidth, ringBorder: ring ? getComputedStyle(ring).borderTopWidth : null,
      dot: dot ? +dot.getBoundingClientRect().width.toFixed(1) : null,
    };
  });
  check('checkbox/box', got.cbBox, SPEC.checkbox.box);
  check('checkbox/borderRadius', got.cbRadius, SPEC.checkbox.borderRadius);
  check('radio/box', got.ringBox, SPEC.radio.box);
  check('radio/borderWidth', got.ringBorder, SPEC.radio.borderWidth);
  // 피그마 점은 svg path 라 7.9, 코드는 정수 8 — 정수로 맞춰 비교한다
  check('radio/dot', Math.round(got.dot), Math.round(SPEC.radio.dot));
}

/* ── Tab ── */
{
  const got = await page.evaluate((H) => {
    // 탭 줄(아래 1px 구분선) 안의 medium 칸만 — Segment lg Pill 도 높이 48 이라 탭 줄로 가른다
    const t = [...document.querySelectorAll('[role="tablist"]')]
      .filter((l) => getComputedStyle(l).borderBottomWidth === '1px')
      .flatMap((l) => [...l.querySelectorAll(':scope > [role="tab"]')])
      .filter((x) => x.offsetHeight === H);
    const act = t.find((x) => x.getAttribute('aria-selected') === 'true');
    return act ? { h: act.offsetHeight, color: getComputedStyle(act).color, fw: getComputedStyle(act).fontWeight, fs: getComputedStyle(act).fontSize } : null;
  }, SPEC.tab.height);
  if (got) {
    check('tab/height', got.h, SPEC.tab.height);
    check('tab/fontSize', got.fs, SPEC.tab.fontSize);
    check('tab/primaryActive/color', got.color, SPEC.tab.primaryActive.color);
    check('tab/primaryActive/fontWeight', got.fw, SPEC.tab.primaryActive.fontWeight);
  } else fails.push({ label: 'tab', actual: '못 찾음', expected: '-' });
}

/* ── Tab 숫자(2.0.0) ── */
{
  const got = await page.evaluate(() => {
    const tabs = [...document.querySelectorAll('[role="tablist"]')]
      .filter((l) => getComputedStyle(l).borderBottomWidth === '1px')
      .flatMap((l) => [...l.querySelectorAll(':scope > [role="tab"]')])
      .filter((b) => b.querySelector(':scope > span'));
    const pick = (sel) => { const b = tabs.find((x) => x.getAttribute('aria-selected') === sel); const s = b && b.querySelector(':scope > span'); return s ? { size: getComputedStyle(s).fontSize, color: getComputedStyle(s).color } : null; };
    return { active: pick('true'), idle: pick('false') };
  });
  const C = SPEC.tab.count;
  if (!got.active || !got.idle) fails.push({ label: 'tab/숫자', actual: '못 찾음', expected: '-' });
  else {
    check('tab/숫자 크기', got.idle.size, C.fontSize);
    check('tab/숫자 색(고르지 않음)', got.idle.color, C.idleColor);
    check('tab/숫자 색(고름)', got.active.color, C.activeColor);
  }
}

/* ── Tab Small(2.0.0): 40 · 글자 14 · 숫자 12 ── */
{
  const got = await page.evaluate((H) => {
    const b = [...document.querySelectorAll('[role="tablist"]')]
      .filter((l) => getComputedStyle(l).borderBottomWidth === '1px')
      .flatMap((l) => [...l.querySelectorAll(':scope > [role="tab"]')])
      .find((x) => x.offsetHeight === H);
    const n = b && b.querySelector(':scope > span');
    return b ? { font: getComputedStyle(b).fontSize, count: n ? getComputedStyle(n).fontSize : null } : null;
  }, SPEC.tab.small.height);
  const T = SPEC.tab.small;
  if (!got) fails.push({ label: 'tab/small 높이', actual: '못 찾음', expected: T.height });
  else { check('tab/small 글자', got.font, T.fontSize); check('tab/small 숫자', got.count, T.countSize); }
}

/* ── Segment: 폭 불변이 규칙 ── */
{
  const got = await page.evaluate((H) => {
    // 상자형 md 칸 — 틀(여백 4) 안의 칸만. pill(모서리 999)과 탭 칸(높이가 겹친다)은 뺀다
    const t = [...document.querySelectorAll('[role="tab"]')].filter((x) => x.offsetHeight === H && getComputedStyle(x).borderRadius !== '999px' && getComputedStyle(x.parentElement).paddingTop === '4px');
    const sel = t.filter((x) => x.getAttribute('aria-selected') === 'true');
    const idle = t.filter((x) => x.getAttribute('aria-selected') !== 'true');
    // outlined 의 선택 면은 버튼이 아니라 형제 인디케이터가 그린다 — 그림자도 거기 붙는다
    const outlinedInd = [...document.querySelectorAll('span[aria-hidden="true"]')].find((el) => {
      const c = getComputedStyle(el);
      return c.position === 'absolute' && c.boxShadow !== 'none' && el.offsetHeight > 20;
    });
    // 상자형 바탕 틀(2.0.0) — 선택 면에 그림자가 있으면 outlined, 없으면 filled
    const groups = [...new Set(t.map((x) => x.parentElement))].map((g) => {
      const c = getComputedStyle(g);
      const ind = g.querySelector(':scope > span[aria-hidden="true"]');
      const kind = ind && getComputedStyle(ind).boxShadow !== 'none' ? 'outlined' : 'filled';
      return { kind, h: g.offsetHeight, pad: c.paddingTop, radius: c.borderRadius, bg: c.backgroundColor };
    });
    return { h: t[0]?.offsetHeight, selW: sel.map((x) => x.offsetWidth), idleW: idle.map((x) => x.offsetWidth),
      selRadius: sel[0] ? getComputedStyle(sel[0]).borderRadius : null,
      idleRadius: idle[0] ? getComputedStyle(idle[0]).borderRadius : null,
      outlinedShadow: outlinedInd ? getComputedStyle(outlinedInd).boxShadow : null, groups,
      // 보이는 글자 굵기 — StableLabel 의 첫 span(폭을 정하는 둘째 span 은 늘 700)
      weights: [...new Set(t.map((x) => x.parentElement))].map((g) => {
        const ind = g.querySelector(':scope > span[aria-hidden="true"]');
        const kind = ind && getComputedStyle(ind).boxShadow !== 'none' ? 'outlined' : 'filled';
        const s = g.querySelector('[role="tab"][aria-selected="true"] span > span');
        return { kind, w: s ? getComputedStyle(s).fontWeight : null };
      }) };
  }, SPEC.segment.boxHeight);
  check('segment/boxHeight', got.h, SPEC.segment.boxHeight);
  check('segment/activeRadius', got.selRadius, SPEC.segment.activeRadius);
  check('segment/idleRadius', got.idleRadius, SPEC.segment.idleRadius);
  check('segment/outlinedShadow', got.outlinedShadow, SPEC.segment.outlinedShadow);
  for (const kind of ['outlined', 'filled']) {
    const g = got.groups.find((x) => x.kind === kind);
    if (!g) { fails.push({ label: `segment/${kind} 틀`, actual: '못 찾음', expected: '-' }); continue; }
    check(`segment/${kind} 틀 높이`, g.h, SPEC.segment.groupHeight);
    check(`segment/${kind} 틀 여백`, g.pad, SPEC.segment.groupPadding);
    check(`segment/${kind} 틀 모서리`, g.radius, SPEC.segment.groupRadius);
    check(`segment/${kind} 틀 바탕`, g.bg, SPEC.segment[`${kind}GroupBg`]);
  }
  for (const x of got.weights) check(`segment/${x.kind} 선택 글자 굵기`, x.w, x.kind === 'outlined' ? '500' : '700');
  const widths = [...got.selW, ...got.idleW];
  check('segment/폭 불변(선택해도 안 변함)', new Set(widths).size, 1);
}

/* ── Segment Large · Small(2.0.0): 칸 40 · 24 + 틀 여백 4 = 48 · 32 ── */
for (const key of ['large', 'small']) {
  const got = await page.evaluate((h) => {
    const t = [...document.querySelectorAll('[role="tab"]')].filter((x) => x.offsetHeight === h && getComputedStyle(x).borderRadius !== '999px' && getComputedStyle(x.parentElement).paddingTop === '4px');
    const sel = t.filter((x) => x.getAttribute('aria-selected') === 'true');
    const groups = [...new Set(t.map((x) => x.parentElement))].map((g) => ({ h: g.offsetHeight, radius: getComputedStyle(g).borderRadius }));
    return { n: t.length, font: t[0] ? getComputedStyle(t[0]).fontSize : null, selRadius: sel[0] ? getComputedStyle(sel[0]).borderRadius : null, groups };
  }, SPEC.segment[key].itemHeight);
  const S = SPEC.segment[key];
  if (!got.n) fails.push({ label: `segment/${key}`, actual: '못 찾음', expected: '-' });
  else {
    check(`segment/${key} 글자`, got.font, S.fontSize);
    check(`segment/${key} 선택 모서리`, got.selRadius, S.activeRadius);
    for (const [i, g] of got.groups.entries()) {
      check(`segment/${key} 틀 높이 #${i + 1}`, g.h, S.groupHeight);
      check(`segment/${key} 틀 모서리 #${i + 1}`, g.radius, S.groupRadius);
    }
  }
}

/* ── Segment Pill: 높이 고정 md 40 · sm 32 ── */
{
  const got = await page.evaluate(() => {
    // pill = 틀 배경이 없는 tablist 의 칸 중 숫자(span 3개 이상)를 가진 것
    const lists = [...document.querySelectorAll('[role="tablist"]')].filter((l) => getComputedStyle(l).backgroundColor === 'rgba(0, 0, 0, 0)' && getComputedStyle(l.querySelector('[role="tab"]') || l).borderRadius === '999px');
    return lists.map((l) => {
      const tab = l.querySelector('[role="tab"]');
      const spans = tab.querySelectorAll(':scope > span');
      const count = spans[spans.length - 1];
      return { h: tab.offsetHeight, font: getComputedStyle(tab).fontSize, count: count ? getComputedStyle(count).fontSize : null };
    });
  });
  const P = SPEC.segment.pill;
  const md = got.find((x) => x.h === P.mdHeight);
  if (!got.some((x) => x.h === P.lgHeight)) fails.push({ label: 'segment/pill lg 높이', actual: JSON.stringify(got.map((x) => x.h)), expected: P.lgHeight });
  const sm = got.find((x) => x.font === P.smFontSize);
  if (!md) fails.push({ label: 'segment/pill md 높이', actual: JSON.stringify(got), expected: P.mdHeight });
  else check('segment/pill md 높이', md.h, P.mdHeight);
  if (!sm) fails.push({ label: 'segment/pill sm', actual: JSON.stringify(got), expected: '-' });
  else { check('segment/pill sm 높이', sm.h, P.smHeight); check('segment/pill sm 숫자', sm.count, P.smCountSize); }
}

/* ── Select ── */
for (const [size, exp] of Object.entries(SPEC.select.sizes)) {
  const got = await page.evaluate((h) => {
    const b = [...document.querySelectorAll('button[aria-haspopup="listbox"]')].find((x) => x.offsetHeight === Number(h));
    return b ? { height: b.offsetHeight, borderRadius: getComputedStyle(b).borderRadius, fontSize: getComputedStyle(b).fontSize } : null;
  }, exp.height);
  if (!got) { fails.push({ label: `select/${size}`, actual: '못 찾음', expected: exp.height }); continue; }
  for (const k of Object.keys(exp)) check(`select/${size}/${k}`, got[k], exp[k]);
}

/* ── Menu Item ── */
{
  const got = await page.evaluate(() => {
    const m = document.querySelector('[role="menu"]');
    const it = m?.querySelector('[role="menuitem"]');
    return m && it ? { h: it.offsetHeight, radius: getComputedStyle(it).borderRadius, fs: getComputedStyle(it).fontSize,
      menuMaxH: getComputedStyle(m).maxHeight, menuRadius: getComputedStyle(m).borderRadius, menuPad: getComputedStyle(m).padding, shadow: getComputedStyle(m).boxShadow } : null;
  });
  if (got) {
    check('menuItem/height', got.h, SPEC.menuItem.height);
    check('menuItem/borderRadius', got.radius, SPEC.menuItem.borderRadius);
    check('menuItem/fontSize', got.fs, SPEC.menuItem.fontSize);
    check('contextMenu/borderRadius', got.menuRadius, SPEC.menuItem.menuRadius);
    check('contextMenu/padding', got.menuPad, SPEC.menuItem.menuPadding);
    check('contextMenu/shadow', got.shadow, SPEC.menuItem.menuShadow);
    check('contextMenu/maxHeight', got.menuMaxH, SPEC.menuItem.menuMaxHeight);
  } else fails.push({ label: 'menuItem', actual: '못 찾음', expected: '-' });
}

/* ── Table ── */
{
  const got = await page.evaluate(() => {
    const t = document.querySelector('table');
    // 테두리 상자는 표 바깥 두 번째 요소다(1.2.0 부터 사이에 가로 스크롤 영역이 있다) — 테두리가 있는 조상을 찾는다
    let box = t?.parentElement;
    while (box && box.parentElement && getComputedStyle(box).borderTopWidth === '0px') box = box.parentElement;
    const th = t?.querySelector('th'), td = t?.querySelector('td');
    return t ? { radius: getComputedStyle(box).borderRadius, pad: getComputedStyle(th).padding, fs: getComputedStyle(th).fontSize, cellFs: getComputedStyle(td).fontSize,
      headerBg: getComputedStyle(th).backgroundColor, headerColor: getComputedStyle(th).color,
      cellBg: getComputedStyle(td).backgroundColor, cellColor: getComputedStyle(td).color } : null;
  });
  if (got) {
    check('table/containerRadius', got.radius, SPEC.table.containerRadius);
    check('table/cellPadding', got.pad, SPEC.table.cellPadding);
    check('table/headerFontSize', got.fs, SPEC.table.headerFontSize);
    check('table/cellFontSize', got.cellFs, SPEC.table.cellFontSize);
    check('table/headerBg', got.headerBg, SPEC.table.headerBg);
    check('table/headerColor', got.headerColor, SPEC.table.headerColor);
    check('table/cellColor', got.cellColor, SPEC.table.cellColor);
  } else fails.push({ label: 'table', actual: '못 찾음', expected: '-' });
}

/* ── Badge / Credit ── */
{
  const got = await page.evaluate(() => {
    // 2.0.0: Badge 는 읽기만 하는 네모 라벨(모서리 6). 쇼케이스 Badge 줄은 data-showcase="badge" 안
    const pick = (sel) => { const e = document.querySelector(sel); if (!e) return null; const c = getComputedStyle(e);
      return { h: e.getBoundingClientRect().height + 'px', pad: c.padding, fs: c.fontSize, fw: c.fontWeight, radius: c.borderRadius, bg: c.backgroundColor, color: c.color }; };
    const credits = [...document.querySelectorAll('span')].filter((e) => e.textContent?.trim() === '10' && e.querySelector('svg'));
    return {
      md: pick('[data-showcase="badge"] > span:nth-child(1)'), sm: pick('[data-showcase="badge"] > span:nth-child(2)'),
      creditOn: credits[0] ? { bg: getComputedStyle(credits[0]).backgroundColor, color: getComputedStyle(credits[0]).color } : null,
      creditOff: credits[1] ? { bg: getComputedStyle(credits[1]).backgroundColor, color: getComputedStyle(credits[1]).color } : null,
    };
  });
  if (got.md && got.sm) {
    for (const k of ['md', 'sm']) {
      check(`badge/${k}/height`, got[k].h, SPEC.badge[k].height);
      check(`badge/${k}/padding`, got[k].pad, SPEC.badge[k].padding);
      check(`badge/${k}/fontSize`, got[k].fs, SPEC.badge[k].fontSize);
    }
    check('badge/radius', got.md.radius, SPEC.badge.borderRadius);
    check('badge/fontWeight', got.md.fw, SPEC.badge.fontWeight);
    check('badge/bg', got.md.bg, SPEC.badge.backgroundColor);
    check('badge/color', got.md.color, SPEC.badge.color);
  } else fails.push({ label: 'badge', actual: '못 찾음', expected: '-' });
  if (got.creditOn) {
    check('credit/available/bg', got.creditOn.bg, SPEC.credit.available.backgroundColor);
    check('credit/available/color', got.creditOn.color, SPEC.credit.available.color);
  }
  if (got.creditOff) check('credit/unavailable/color', got.creditOff.color, SPEC.credit.unavailable.color);
}

/* ── Dim ── */
{
  const got = await page.evaluate(() => {
    const d = [...document.querySelectorAll('[aria-busy]')].find((x) => getComputedStyle(x).position === 'absolute');
    return d ? { bg: getComputedStyle(d).backgroundColor, spinner: d.querySelector('svg')?.getAttribute('width') } : null;
  });
  if (got) {
    check('dim/backgroundColor', got.bg, SPEC.dim.backgroundColor);
    check('dim/spinner', got.spinner, SPEC.dim.spinner);
  }
}

/* ── 상호작용이 필요한 것: Toast · Popup · Tooltip ── */
await page.locator('button', { hasText: '성공' }).first().click();
await page.waitForTimeout(500);
{
  const got = await page.evaluate(() => {
    const t = document.querySelector('[role="status"][aria-live]');
    if (!t) return null;
    const cs = getComputedStyle(t);
    return { h: t.offsetHeight, radius: cs.borderRadius, bg: cs.backgroundColor, blur: cs.backdropFilter, shadow: cs.boxShadow,
      offset: getComputedStyle(t.parentElement).bottom };
  });
  if (got) {
    check('toast/height', got.h, SPEC.toast.height);
    check('toast/borderRadius', got.radius, SPEC.toast.borderRadius);
    check('toast/backgroundColor', got.bg, SPEC.toast.backgroundColor);
    check('toast/backdropFilter', got.blur, SPEC.toast.backdropFilter);
    check('toast/boxShadow', got.shadow, SPEC.toast.boxShadow);
    check('toast/edgeOffset', got.offset, `${SPEC.toast.edgeOffset}px`);
  } else fails.push({ label: 'toast', actual: '못 찾음', expected: '-' });
}
await page.waitForTimeout(3200);

await page.locator('button', { hasText: 'TWO BTN' }).first().click();
await page.waitForTimeout(500);
{
  const got = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]');
    if (!d) return null;
    const cs = getComputedStyle(d);
    const acts = [...d.querySelectorAll('button')].filter((b) => b.getAttribute('aria-label') !== '닫기');
    return { w: d.offsetWidth, radius: cs.borderRadius, shadow: cs.boxShadow, dim: getComputedStyle(d.parentElement).backgroundColor,
      titleFs: getComputedStyle(d.querySelector('h2')).fontSize, btnH: acts[0]?.offsetHeight,
      // 내용폭이면 버튼 두 개 합이 패널 안쪽 폭보다 확실히 작다
      btnHugs: acts.length > 1 ? acts.reduce((a, b) => a + b.offsetWidth, 0) < d.offsetWidth - 64 : undefined };
  });
  if (got) {
    check('popup/width', got.w, SPEC.popup.width);
    check('popup/borderRadius', got.radius, SPEC.popup.borderRadius);
    check('popup/boxShadow', got.shadow, SPEC.popup.boxShadow);
    check('popup/dim', got.dim, SPEC.popup.dim);
    check('popup/titleFontSize', got.titleFs, SPEC.popup.titleFontSize);
    // 웹 변형은 ONE·TWO 모두 32px (모바일이 48/45 로 갈렸던 축이 사라졌다)
    check('popup/buttonHeight', got.btnH, SPEC.popup.buttonHeight);
    // 버튼은 내용폭 + 우측 정렬 — 전체폭 균등 분할(모바일)과 구분하는 축
    check('popup/buttonHugs(전체폭 아님)', got.btnHugs, true);
  } else fails.push({ label: 'popup', actual: '못 찾음', expected: '-' });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
}

await page.locator('button', { hasText: 'top' }).first().hover();
await page.waitForTimeout(900);
{
  const got = await page.evaluate(() => {
    const t = document.querySelector('[role="tooltip"]');
    if (!t) return null;
    const cs = getComputedStyle(t);
    // 말풍선은 svg path 한 도형이다(화살표와 이음새 없이) — 면 색은 path 의 fill, 모서리는 path 의 호(A r r) 반지름.
    // 화살표 쪽(top 이면 아래) padding 은 화살표 깊이만큼 커져 있어 위·오른쪽만 본다
    const path = t.querySelector('svg path');
    const arc = path?.getAttribute('d')?.match(/A (\d+(?:\.\d+)?) /);
    return { radius: arc ? `${arc[1]}px` : cs.borderRadius, pad: `${cs.paddingTop} ${cs.paddingRight}`, fs: cs.fontSize,
      bg: path ? getComputedStyle(path).fill : cs.backgroundColor, blur: cs.backdropFilter, maxW: cs.maxWidth };
  });
  if (got) {
    check('tooltip/borderRadius', got.radius, SPEC.tooltip.borderRadius);
    check('tooltip/padding', got.pad, SPEC.tooltip.padding);
    check('tooltip/fontSize', got.fs, SPEC.tooltip.fontSize);
    check('tooltip/backgroundColor', got.bg, SPEC.tooltip.backgroundColor);
    check('tooltip/backdropFilter', got.blur, SPEC.tooltip.backdropFilter);
    check('tooltip/maxWidth', got.maxW, SPEC.tooltip.maxWidth);
  } else fails.push({ label: 'tooltip', actual: '못 찾음', expected: '-' });
}

/* ── Page Header / Form Field / Textarea (2026-10-26) ── */
{
  const got = await page.evaluate(() => {
    const cs = (e) => (e ? getComputedStyle(e) : null);
    const ph = document.querySelector('[data-showcase="page-header"]');
    const h1 = ph?.querySelector('h1'); const h2 = ph?.querySelector('h2');
    const row = h1?.parentElement?.parentElement; const desc = h1?.nextElementSibling;
    const ff = document.querySelector('[data-showcase="form-field"]');
    const labels = ff ? [...ff.querySelectorAll('label')] : [];
    const msgs = ff ? [...ff.querySelectorAll('span[id$="-message"]')] : [];
    const ta = document.querySelector('[data-showcase="textarea"] textarea')?.parentElement;
    return {
      ph: h1 && { gap: cs(row).gap, textGap: cs(h1.parentElement).gap, title: cs(h1).fontSize, weight: cs(h1).fontWeight, color: cs(h1).color, section: cs(h2)?.fontSize, desc: cs(desc).fontSize, descColor: cs(desc).color },
      ff: labels[0] && { gap: cs(labels[0].parentElement).gap, size: cs(labels[0]).fontSize, weight: cs(labels[0]).fontWeight, color: cs(labels[0]).color, req: cs(labels[0].querySelector('span'))?.color, helper: cs(msgs[0])?.fontSize, helperColor: cs(msgs[0])?.color, error: cs(msgs[1]?.lastElementChild || msgs[1])?.color },
      ta: ta && { minH: cs(ta).minHeight, pad: cs(ta).padding, radius: cs(ta).borderRadius, border: cs(ta).borderTopColor, bw: cs(ta).borderTopWidth, bg: cs(ta).backgroundColor, fs: cs(ta.querySelector('textarea')).fontSize },
    };
  });
  if (got.ph) {
    check('pageHeader/gap', got.ph.gap, SPEC.pageHeader.gap);
    check('pageHeader/textGap', got.ph.textGap, SPEC.pageHeader.textGap);
    check('pageHeader/title/page', got.ph.title, SPEC.pageHeader.title.page.fontSize);
    check('pageHeader/title/weight', got.ph.weight, SPEC.pageHeader.title.page.fontWeight);
    check('pageHeader/title/color', got.ph.color, SPEC.pageHeader.title.page.color);
    check('pageHeader/title/section', got.ph.section, SPEC.pageHeader.title.section.fontSize);
    check('pageHeader/description', got.ph.desc, SPEC.pageHeader.description.fontSize);
    check('pageHeader/description/color', got.ph.descColor, SPEC.pageHeader.description.color);
  } else fails.push({ label: 'pageHeader', actual: '못 찾음', expected: '-' });
  if (got.ff) {
    check('formField/gap', got.ff.gap, SPEC.formField.gap);
    check('formField/label/size', got.ff.size, SPEC.formField.label.fontSize);
    check('formField/label/weight', got.ff.weight, SPEC.formField.label.fontWeight);
    check('formField/label/color', got.ff.color, SPEC.formField.label.color);
    check('formField/required', got.ff.req, SPEC.formField.required);
    check('formField/helper/size', got.ff.helper, SPEC.formField.helper.fontSize);
    check('formField/helper/color', got.ff.helperColor, SPEC.formField.helper.color);
    check('formField/error', got.ff.error, SPEC.formField.error);
  } else fails.push({ label: 'formField', actual: '못 찾음', expected: '-' });
  if (got.ta) {
    check('textarea/minHeight', got.ta.minH, SPEC.textarea.minHeight);
    check('textarea/padding', got.ta.pad, SPEC.textarea.padding);
    check('textarea/borderRadius', got.ta.radius, SPEC.textarea.borderRadius);
    check('textarea/border', got.ta.border, SPEC.textarea.border.default);
    check('textarea/borderWidth', got.ta.bw, SPEC.textarea.borderWidth);
    check('textarea/background', got.ta.bg, SPEC.textarea.background.default);
    check('textarea/fontSize', got.ta.fs, SPEC.textarea.fontSize);
  } else fails.push({ label: 'textarea', actual: '못 찾음', expected: '-' });
}

/* ── Status Badge / List Row / Action Bar (2.0.0) ── */
{
  const got = await page.evaluate(() => {
    const cs = (e) => (e ? getComputedStyle(e) : null);
    const sb = document.querySelector('[data-showcase="status-badge"] > span');
    const dot = sb?.querySelector('span');
    const lr = document.querySelector('[data-showcase="list-row"] > *');
    const texts = lr ? [...lr.querySelectorAll('span > span')] : [];
    const ab = document.querySelector('[data-showcase="action-bar"] > div');
    const btn = ab?.querySelector('button');
    return {
      sb: sb && { h: sb.offsetHeight, radius: cs(sb).borderRadius, fs: cs(sb).fontSize, fw: cs(sb).fontWeight, bg: cs(sb).backgroundColor, color: cs(sb).color, dot: dot?.offsetWidth },
      lr: lr && { minH: cs(lr).minHeight, pad: cs(lr).padding, gap: cs(lr).gap, title: cs(texts[0])?.fontSize, titleW: cs(texts[0])?.fontWeight, desc: cs(texts[1])?.fontSize, descColor: cs(texts[1])?.color },
      ab: ab && { pad: cs(ab).padding, gap: cs(ab).gap, border: cs(ab).borderTopColor, btnH: btn?.offsetHeight },
    };
  });
  if (got.sb) {
    check('statusBadge/height', got.sb.h, SPEC.statusBadge.height);
    check('statusBadge/borderRadius', got.sb.radius, SPEC.statusBadge.borderRadius);
    check('statusBadge/fontSize', got.sb.fs, SPEC.statusBadge.fontSize);
    check('statusBadge/fontWeight', got.sb.fw, SPEC.statusBadge.fontWeight);
    check('statusBadge/background', got.sb.bg, SPEC.statusBadge.background);
    check('statusBadge/color', got.sb.color, SPEC.statusBadge.color);
    check('statusBadge/dot', got.sb.dot, SPEC.statusBadge.dot);
  } else fails.push({ label: 'statusBadge', actual: '못 찾음', expected: '-' });
  if (got.lr) {
    check('listRow/minHeight', got.lr.minH, SPEC.listRow.minHeight);
    check('listRow/padding', got.lr.pad, SPEC.listRow.padding);
    check('listRow/gap', got.lr.gap, SPEC.listRow.gap);
    check('listRow/title/size', got.lr.title, SPEC.listRow.title.fontSize);
    check('listRow/title/weight', got.lr.titleW, SPEC.listRow.title.fontWeight);
    check('listRow/description/size', got.lr.desc, SPEC.listRow.description.fontSize);
    check('listRow/description/color', got.lr.descColor, SPEC.listRow.description.color);
  } else fails.push({ label: 'listRow', actual: '못 찾음', expected: '-' });
  if (got.ab) {
    check('actionBar/padding', got.ab.pad, SPEC.actionBar.padding);
    check('actionBar/gap', got.ab.gap, SPEC.actionBar.gap);
    check('actionBar/borderTop', got.ab.border, SPEC.actionBar.borderTop);
    check('actionBar/buttonHeight', got.ab.btnH, SPEC.actionBar.buttonHeight);
  } else fails.push({ label: 'actionBar', actual: '못 찾음', expected: '-' });
}

/* ── GNB · LNB (2.0.0) ── */
{
  const got = await page.evaluate(() => {
    const cs = (e) => (e ? getComputedStyle(e) : null);
    const header = document.querySelector('[data-showcase="gnb"] header');
    const bar = header?.firstElementChild;
    const nav = header?.querySelector('nav');
    const active = nav?.querySelector('[aria-current="page"]');
    const idle = nav && [...nav.children].find((e) => !e.hasAttribute('aria-current'));
    const lt = document.querySelector('[data-showcase="lnb-text"] nav');
    const ltItem = lt?.querySelector('li > *');
    const ltActive = lt?.querySelector('[aria-current="page"]');
    const ltLabel = lt?.querySelector(':scope > div > div');
    const li = document.querySelector('[data-showcase="lnb-icon"] nav');
    const liItem = li?.querySelector('li > *');
    const lr = document.querySelector('[data-showcase="lnb-rail"] nav');
    return {
      gnb: bar && { h: bar.offsetHeight, padX: cs(bar).paddingLeft, bg: cs(header).backgroundColor, brandFs: cs(bar.firstElementChild).fontSize, brandFw: cs(bar.firstElementChild).fontWeight, gap: cs(nav).columnGap, itemPad: cs(idle).padding, fs: cs(idle).fontSize, fw: cs(idle).fontWeight, active: cs(active).color, idle: cs(idle).color },
      lt: lt && { w: lt.offsetWidth, pad: cs(lt).padding, itemPad: cs(ltItem).padding, fs: cs(ltItem).fontSize, radius: cs(ltItem).borderRadius, activeBg: cs(ltActive).backgroundColor, activeW: cs(ltActive).fontWeight, labelFs: cs(ltLabel).fontSize, labelFw: cs(ltLabel).fontWeight, labelColor: cs(ltLabel).color },
      li: li && { w: li.offsetWidth, padX: cs(li).paddingLeft, itemH: liItem.offsetHeight, fs: cs(liItem).fontSize, gap: cs(liItem).columnGap, divider: `${cs(li).borderRightWidth} ${cs(li).borderRightStyle} ${cs(li).borderRightColor}` },
      lr: lr && { w: lr.offsetWidth, cell: lr.querySelector('li a, li button')?.offsetWidth },
    };
  });
  if (got.gnb) {
    check('gnb/height', got.gnb.h, SPEC.gnb.height);
    check('gnb/paddingX', got.gnb.padX, SPEC.gnb.paddingX);
    check('gnb/background', got.gnb.bg, SPEC.gnb.background);
    check('gnb/brand/size', got.gnb.brandFs, SPEC.gnb.brand.fontSize);
    check('gnb/brand/weight', got.gnb.brandFw, SPEC.gnb.brand.fontWeight);
    check('gnb/menuGap', got.gnb.gap, SPEC.gnb.menuGap);
    check('gnb/itemPadding', got.gnb.itemPad, SPEC.gnb.itemPadding);
    check('gnb/menu/size', got.gnb.fs, SPEC.gnb.menu.fontSize);
    check('gnb/menu/weight', got.gnb.fw, SPEC.gnb.menu.fontWeight);
    check('gnb/menu/active', got.gnb.active, SPEC.gnb.menu.active);
    check('gnb/menu/idle', got.gnb.idle, SPEC.gnb.menu.idle);
  } else fails.push({ label: 'gnb', actual: '못 찾음', expected: '-' });
  if (got.lt) {
    check('lnb/text/width', got.lt.w, SPEC.lnb.text.width);
    check('lnb/text/padding', got.lt.pad, SPEC.lnb.text.padding);
    check('lnb/text/itemPadding', got.lt.itemPad, SPEC.lnb.text.itemPadding);
    check('lnb/text/itemFontSize', got.lt.fs, SPEC.lnb.text.itemFontSize);
    check('lnb/text/radius', got.lt.radius, SPEC.lnb.text.radius);
    check('lnb/text/activeBackground', got.lt.activeBg, SPEC.lnb.text.activeBackground);
    check('lnb/text/activeWeight', got.lt.activeW, SPEC.lnb.text.activeWeight);
    check('lnb/label/size', got.lt.labelFs, SPEC.lnb.text.label.fontSize);
    check('lnb/label/weight', got.lt.labelFw, SPEC.lnb.text.label.fontWeight);
    check('lnb/label/color', got.lt.labelColor, SPEC.lnb.text.label.color);
  } else fails.push({ label: 'lnb/text', actual: '못 찾음', expected: '-' });
  if (got.li) {
    check('lnb/icon/width', got.li.w, SPEC.lnb.icon.width);
    check('lnb/icon/paddingX', got.li.padX, SPEC.lnb.icon.paddingX);
    check('lnb/icon/itemHeight', got.li.itemH, SPEC.lnb.icon.itemHeight);
    check('lnb/icon/itemFontSize', got.li.fs, SPEC.lnb.icon.itemFontSize);
    check('lnb/icon/gap', got.li.gap, SPEC.lnb.icon.gap);
    check('lnb/icon/divider', got.li.divider, SPEC.lnb.icon.divider);
  } else fails.push({ label: 'lnb/icon', actual: '못 찾음', expected: '-' });
  if (got.lr) {
    check('lnb/rail/width', got.lr.w, SPEC.lnb.rail.width);
    check('lnb/rail/cell', got.lr.cell, SPEC.lnb.rail.cell);
  } else fails.push({ label: 'lnb/rail', actual: '못 찾음', expected: '-' });
}

await browser.close();

/* ── 보고 ── */
console.log(`\n검사 ${passes.length + fails.length}건 — 통과 ${passes.length} / 불일치 ${fails.length}`);
if (pageErrors.length) console.log(`\n콘솔 에러 ${pageErrors.length}건:\n  ${pageErrors.slice(0, 3).join('\n  ')}`);
if (fails.length) {
  console.log('\n디자인과 다른 값:');
  for (const f of fails) console.log(`  ✗ ${f.label}\n      기대(Figma) ${f.expected}\n      실제(렌더)  ${f.actual}`);
  process.exit(1);
}
console.log('\n전부 Figma 값과 일치합니다.');
