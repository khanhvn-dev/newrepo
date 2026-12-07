// HFR – Houses For Rent: dựng Design System (mục 3 của prompts/1-designer.md)
// Chạy một lần trong file Figma: Plugins → Development → HFR Design System

const FONT = 'Inter';
const PAGE_NAME = '🎨 Design System';
const SCREEN_W = 393;
const CONTENT_W = 361; // 393 - 2 × 16

// ---------- Token ----------

const COLORS = [
  ['brand/primary', '#005FCC', '#409CFF', 'Logo, link, tab đang chọn, trạng thái chọn'],
  ['action/cta', '#B93D0A', '#FF8A3D', 'Chỉ dùng cho nút hành động chính, mỗi màn một nút'],
  ['status/success', '#13773A', '#30D158', 'Đã xác thực, đã xác nhận, minh bạch'],
  ['status/warning', '#9A4A06', '#FFD60A', 'Chờ duyệt'],
  ['status/danger', '#B42318', '#FF453A', 'Xoá, Huỷ, Đăng xuất'],
  ['label/primary', '#111827', '#FFFFFF', 'Tiêu đề, nội dung chính'],
  ['label/secondary', '#4B5563', '#A1A1AA', 'Mô tả, chú thích'],
  ['label/tertiary', '#636B78', '#98989D', 'Placeholder, metadata'],
  ['label/on-accent', '#FFFFFF', '#000000', 'Chữ và icon trên nền màu nhấn'],
  ['bg/primary', '#FFFFFF', '#000000', 'Nền màn'],
  ['bg/grouped', '#F2F2F7', '#1C1C1E', 'Nền màn dạng danh sách nhóm'],
  ['bg/elevated', '#FFFFFF', '#1C1C1E', 'Card, sheet nổi trên nền grouped'],
  ['fill/secondary', '#F2F4F7', '#2C2C2E', 'Ô input, chip chưa chọn'],
  ['separator', '#E5E7EB', '#38383A', 'Đường kẻ 0.5 pt'],
];

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40];

const RADIUS = [
  ['icon', 7], ['image', 12], ['input', 12], ['button', 14],
  ['card', 16], ['sheet', 20], ['full', 999],
];

const TYPE = [
  ['Large Title', 34, 41, 'Bold', 'Tiêu đề màn gốc của tab'],
  ['Title 1', 28, 34, 'Bold', 'Tiêu đề onboarding'],
  ['Title 2', 22, 28, 'Bold', 'Tên phòng ở trang chi tiết'],
  ['Title 3', 20, 25, 'Semi Bold', 'Tiêu đề section'],
  ['Headline', 17, 22, 'Semi Bold', 'Tiêu đề card, nút'],
  ['Body', 17, 22, 'Regular', 'Nội dung'],
  ['Callout', 16, 21, 'Regular', 'Mô tả trong form'],
  ['Subheadline', 15, 20, 'Regular', 'Địa chỉ, thông tin phụ'],
  ['Subheadline Semibold', 15, 20, 'Semi Bold', 'Nhãn chip, nút nhỏ'],
  ['Footnote', 14, 19, 'Regular', 'Ghi chú dưới input'],
  ['Footnote Semibold', 14, 19, 'Semi Bold', 'Label của input, segmented'],
  ['Caption', 13, 18, 'Medium', 'Tag, badge, thời gian'],
  ['Tab Label', 12, 16, 'Medium', 'Nhãn tab bar'],
];

const C = {};   // màu → Variable
const CD = {};  // màu Dark (khi gói Figma không cho thêm mode)
const N = {};   // số → Variable
const T = {};   // text style
const E = {};   // effect style
let colorCollection = null;
let modeDark = null;
let darkAsMode = false;
let page = null;
let cursorY = 0;

// ---------- Tiện ích ----------

function hex(h) {
  const s = h.replace('#', '');
  return {
    r: parseInt(s.slice(0, 2), 16) / 255,
    g: parseInt(s.slice(2, 4), 16) / 255,
    b: parseInt(s.slice(4, 6), 16) / 255,
    a: 1,
  };
}

function paint(name, opacity, map) {
  const v = (map || C)[name];
  const p = { type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: opacity == null ? 1 : opacity };
  return figma.variables.setBoundVariableForPaint(p, 'color', v);
}

function bindRadius(node, key) {
  const v = N['radius/' + key];
  ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach(function (f) {
    node.setBoundVariable(f, v);
  });
}

// Frame auto layout. o: { component, gap, pad:[t,r,b,l] | số, w, h, main, cross, fill, fillOpacity, radius, wrap }
function box(name, dir, o) {
  o = o || {};
  const f = o.component ? figma.createComponent() : figma.createFrame();
  f.name = name;
  f.fills = [];
  f.clipsContent = false;
  if (dir) {
    f.layoutMode = dir;
    f.itemSpacing = o.gap || 0;
    const p = o.pad == null ? 0 : o.pad;
    const pads = typeof p === 'number' ? [p, p, p, p] : p;
    f.paddingTop = pads[0]; f.paddingRight = pads[1]; f.paddingBottom = pads[2]; f.paddingLeft = pads[3];
    f.primaryAxisAlignItems = o.main || 'MIN';
    f.counterAxisAlignItems = o.cross || 'MIN';
    if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.gap || 0; }
  }
  if (o.w || o.h) f.resize(o.w || 100, o.h || 100);
  if (dir) {
    f.layoutSizingHorizontal = o.w ? 'FIXED' : 'HUG';
    f.layoutSizingVertical = o.h ? 'FIXED' : 'HUG';
  }
  if (o.fill) f.fills = [paint(o.fill, o.fillOpacity)];
  if (o.radius != null) {
    if (typeof o.radius === 'string') bindRadius(f, o.radius);
    else f.cornerRadius = o.radius;
  }
  return f;
}

function add(parent, child, fillW, fillH) {
  parent.appendChild(child);
  if (fillW) child.layoutSizingHorizontal = 'FILL';
  if (fillH) child.layoutSizingVertical = 'FILL';
  return child;
}

async function text(str, style, color, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = { family: FONT, style: T[style].fontName.style };
  t.characters = str;
  await t.setTextStyleIdAsync(T[style].id);
  t.fills = [paint(color || 'label/primary', o.opacity, o.map)];
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.oneLine) { t.textTruncation = 'ENDING'; t.maxLines = 1; }
  t.name = o.name || str;
  return t;
}

function rect(name, w, h, fill, radius, fillOpacity) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = fill ? [paint(fill, fillOpacity)] : [];
  if (radius != null) r.cornerRadius = radius;
  return r;
}

// Chỗ đặt icon: thay bằng SF Symbols / Phosphor sau khi dựng xong.
function iconSlot(name, size, color, opacity) {
  const f = figma.createFrame();
  f.name = 'Icon/' + name;
  f.resize(size, size);
  f.fills = [];
  const r = rect('placeholder', size * 0.75, size * 0.75, color, size * 0.2, opacity == null ? 1 : opacity);
  r.x = size * 0.125; r.y = size * 0.125;
  f.appendChild(r);
  return f;
}

function checkIcon(color, size) {
  const s = size || 12;
  const v = figma.createVector();
  v.name = 'Icon/check';
  v.vectorPaths = [{ windingRule: 'NONE', data: 'M 1 6 L 4.5 9.5 L 11 2' }];
  v.strokes = [paint(color)];
  v.strokeWeight = 2;
  v.strokeCap = 'ROUND';
  v.strokeJoin = 'ROUND';
  v.fills = [];
  v.resize(s, s * 0.75);
  return v;
}

function starIcon(color) {
  const s = figma.createStar();
  s.name = 'Icon/star';
  s.resize(12, 12);
  s.pointCount = 5;
  s.innerRadius = 0.45;
  s.fills = [paint(color)];
  return s;
}

async function section(title, subtitle) {
  const s = box(title, 'VERTICAL', { gap: 40, pad: 64, fill: 'bg/primary', radius: 32 });
  s.appendChild(await text(title, 'Large Title'));
  if (subtitle) {
    const sub = await text(subtitle, 'Body', 'label/secondary');
    s.appendChild(sub);
  }
  page.appendChild(s);
  return s;
}

function place(s) {
  s.x = 0;
  s.y = cursorY;
  cursorY += s.height + 160;
}

function arrangeVariants(set, cols, gap) {
  set.layoutMode = 'HORIZONTAL';
  set.layoutWrap = 'WRAP';
  set.itemSpacing = gap;
  set.counterAxisSpacing = gap;
  set.paddingTop = set.paddingRight = set.paddingBottom = set.paddingLeft = 32;
  let maxW = 0;
  set.children.forEach(function (c) { if (c.width > maxW) maxW = c.width; });
  set.resize(cols * maxW + (cols - 1) * gap + 64, set.height);
  set.layoutSizingHorizontal = 'FIXED';
  set.layoutSizingVertical = 'HUG';
}

async function componentBlock(parent, title, note, set) {
  const wrap = box('Khối · ' + title, 'VERTICAL', { gap: 16 });
  wrap.appendChild(await text(title, 'Title 2'));
  if (note) wrap.appendChild(await text(note, 'Subheadline', 'label/secondary'));
  wrap.appendChild(set);
  parent.appendChild(wrap);
}

// ---------- 1. Variables ----------

function setupVariables() {
  colorCollection = figma.variables.createVariableCollection('HFR / Màu');
  const modeLight = colorCollection.modes[0].modeId;
  colorCollection.renameMode(modeLight, 'Light');
  try {
    modeDark = colorCollection.addMode('Dark');
    darkAsMode = true;
  } catch (e) {
    darkAsMode = false; // Gói Free chỉ cho 1 mode → tạo collection Dark riêng
  }

  let darkCollection = null;
  let darkModeId = null;
  if (!darkAsMode) {
    darkCollection = figma.variables.createVariableCollection('HFR / Màu (Dark)');
    darkModeId = darkCollection.modes[0].modeId;
    darkCollection.renameMode(darkModeId, 'Dark');
  }

  COLORS.forEach(function (c) {
    const v = figma.variables.createVariable(c[0], colorCollection, 'COLOR');
    v.description = c[3];
    v.setValueForMode(modeLight, hex(c[1]));
    if (darkAsMode) v.setValueForMode(modeDark, hex(c[2]));
    C[c[0]] = v;
    if (!darkAsMode) {
      const vd = figma.variables.createVariable(c[0], darkCollection, 'COLOR');
      vd.description = c[3];
      vd.setValueForMode(darkModeId, hex(c[2]));
      CD[c[0]] = vd;
    }
  });

  const num = figma.variables.createVariableCollection('HFR / Kích thước');
  const m = num.modes[0].modeId;
  num.renameMode(m, 'Mặc định');
  SPACING.forEach(function (s) {
    const v = figma.variables.createVariable('spacing/' + s, num, 'FLOAT');
    v.setValueForMode(m, s);
    v.scopes = ['GAP', 'WIDTH_HEIGHT'];
    N['spacing/' + s] = v;
  });
  RADIUS.forEach(function (r) {
    const v = figma.variables.createVariable('radius/' + r[0], num, 'FLOAT');
    v.setValueForMode(m, r[1]);
    v.scopes = ['CORNER_RADIUS'];
    N['radius/' + r[0]] = v;
  });
}

// ---------- 2. Styles ----------

async function setupStyles() {
  for (const w of ['Regular', 'Medium', 'Semi Bold', 'Bold']) {
    await figma.loadFontAsync({ family: FONT, style: w });
  }
  TYPE.forEach(function (t) {
    const s = figma.createTextStyle();
    s.name = 'HFR/' + t[0];
    s.description = t[4];
    s.fontName = { family: FONT, style: t[3] };
    s.fontSize = t[1];
    s.lineHeight = { value: t[2], unit: 'PIXELS' };
    T[t[0]] = s;
  });

  const card = figma.createEffectStyle();
  card.name = 'HFR/Bóng/Card nổi';
  card.effects = [
    { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.04 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: 'NORMAL' },
    { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 4 }, radius: 16, spread: 0, visible: true, blendMode: 'NORMAL' },
  ];
  E.card = card;


}

// ---------- 3. Trang tài liệu nền tảng ----------

async function swatchGrid(title, map, darkFrame) {
  const g = box(title, 'HORIZONTAL', { gap: 24, w: 1488, wrap: true, pad: 32, radius: 24 });
  g.fills = [paint('bg/grouped', 1, map)];
  for (const c of COLORS) {
    const card = box(c[0], 'VERTICAL', { gap: 8, w: 168 });
    const sw = rect('swatch', 168, 96, null, 12);
    sw.fills = [paint(c[0], 1, map)];
    sw.strokes = [paint('separator', 1, map)];
    sw.strokeWeight = 1;
    add(card, sw);
    add(card, await text(c[0], 'Subheadline Semibold', 'label/primary', { map: map }), true);
    add(card, await text(c[1] + ' / ' + c[2], 'Footnote', 'label/secondary', { map: map }), true);
    add(card, await text(c[3], 'Caption', 'label/tertiary', { map: map }), true);
    g.appendChild(card);
  }
  if (darkFrame && darkAsMode) g.setExplicitVariableModeForCollection(colorCollection, modeDark);
  return g;
}

async function foundations() {
  // Màu
  const sColor = await section('Màu sắc', 'Variables trong collection "HFR / Màu". Luôn dùng token, không dùng mã màu trực tiếp.');
  sColor.appendChild(await text('Light', 'Title 3'));
  sColor.appendChild(await swatchGrid('Bảng màu · Light', C, false));
  sColor.appendChild(await text('Dark', 'Title 3'));
  sColor.appendChild(await swatchGrid('Bảng màu · Dark', darkAsMode ? C : CD, true));
  if (!darkAsMode) {
    sColor.appendChild(await text('Gói Figma hiện tại chỉ cho 1 mode, nên màu Dark nằm ở collection riêng "HFR / Màu (Dark)". Khi nâng cấp gói, gộp thành mode Dark của "HFR / Màu".', 'Footnote', 'status/warning'));
  }
  place(sColor);

  // Chữ
  const sType = await section('Chữ', 'Font Inter, dùng cho cả Figma và app (iOS, Android). Text Styles nhóm "HFR/".');
  for (const t of TYPE) {
    const row = box('Dòng · ' + t[0], 'HORIZONTAL', { gap: 32, cross: 'CENTER', w: 1488 });
    const meta = box('meta', 'VERTICAL', { gap: 4, w: 260 });
    add(meta, await text(t[0], 'Subheadline Semibold'), true);
    add(meta, await text(t[1] + ' / ' + t[2] + ' · ' + t[3] + ' — ' + t[4], 'Footnote', 'label/secondary'), true);
    row.appendChild(meta);
    add(row, await text('Tìm phòng trọ ưng ý chỉ trong 1 phút', t[0]), true);
    sType.appendChild(row);
  }
  sType.appendChild(await text('Định dạng số: giá ở card và tiêu đề viết "3,6 triệu/tháng"; ở form viết "3.600.000 đ"; diện tích "28 m²". Dùng chữ số đều rộng (tabular).', 'Callout', 'label/secondary'));
  place(sType);

  // Khoảng cách, bo góc, bóng
  const sSpace = await section('Khoảng cách · Bo góc · Bóng đổ', 'Lưới 4 pt. Lề ngang 16 pt (danh sách) / 20 pt (nội dung đọc). Vùng chạm tối thiểu 48 × 48 pt. Frame màn hình 393 × 852.');
  const spRow = box('Khoảng cách', 'HORIZONTAL', { gap: 32, cross: 'MAX' });
  for (const s of SPACING) {
    const col = box('spacing/' + s, 'VERTICAL', { gap: 8, cross: 'CENTER' });
    const bar = rect('bar', 24, s, 'brand/primary', 2, 0.4);
    bar.setBoundVariable('height', N['spacing/' + s]);
    col.appendChild(bar);
    col.appendChild(await text(String(s), 'Footnote', 'label/secondary'));
    spRow.appendChild(col);
  }
  sSpace.appendChild(spRow);

  const rRow = box('Bo góc', 'HORIZONTAL', { gap: 32 });
  for (const r of RADIUS) {
    const col = box('radius/' + r[0], 'VERTICAL', { gap: 8, cross: 'CENTER' });
    const sq = rect('mẫu', 96, 96, 'fill/secondary', null);
    sq.strokes = [paint('separator')];
    bindRadius(sq, r[0]);
    col.appendChild(sq);
    col.appendChild(await text(r[0] + ' · ' + (r[1] === 999 ? 'tròn hẳn' : r[1]), 'Footnote', 'label/secondary'));
    rRow.appendChild(col);
  }
  sSpace.appendChild(rRow);

  const shRow = box('Bóng đổ', 'HORIZONTAL', { gap: 40, pad: 32, radius: 24, fill: 'bg/grouped' });
  const shCard = box('HFR/Bóng/Card nổi', 'VERTICAL', { pad: 24, w: 240, h: 120, fill: 'bg/elevated', radius: 'card', main: 'CENTER' });
  await shCard.setEffectStyleIdAsync(E.card.id);
  add(shCard, await text('Card nổi', 'Headline'), true);
  add(shCard, await text('Chỉ dùng cho bottom sheet, toast, card trên bản đồ', 'Footnote', 'label/secondary'), true);
  shRow.appendChild(shCard);
  const blCard = box('Nền đặc + đường kẻ', 'VERTICAL', { pad: 24, w: 240, h: 120, fill: 'bg/primary', radius: 'card', main: 'CENTER' });
  blCard.strokes = [paint('separator')];
  add(blCard, await text('Nền đặc + đường kẻ', 'Headline'), true);
  add(blCard, await text('Tab bar, navigation bar, thanh hành động dưới. Không dùng nền mờ.', 'Footnote', 'label/secondary'), true);
  shRow.appendChild(blCard);
  sSpace.appendChild(shRow);
  place(sSpace);
}

// ---------- 4. Components ----------

// Đổi chữ của instance (font Inter đã nạp ở setupStyles)
function setLabel(instance, value) {
  const t = instance.findOne(function (n) { return n.type === 'TEXT' && n.name === 'Nhãn'; });
  if (t) t.characters = value;
}

const BTN_KINDS = [
  ['Primary', 'action/cta', 'label/on-accent'],
  ['Secondary', 'fill/secondary', 'brand/primary'],
  ['Text', null, 'brand/primary'],
  ['Destructive', 'fill/secondary', 'status/danger'],
];
const BTN_STATES = ['Mặc định', 'Nhấn', 'Vô hiệu', 'Đang tải'];
const refs = {};

async function makeButton(kind, state, size) {
  const large = size === 'Lớn';
  const b = box('Loại=' + kind[0] + ', Trạng thái=' + state + ', Kích thước=' + size, 'HORIZONTAL', {
    component: true, gap: 8, main: 'CENTER', cross: 'CENTER',
    pad: large ? [0, 20, 0, 20] : [0, 16, 0, 16],
    w: large ? CONTENT_W : null, h: large ? 52 : 40,
    radius: large ? 'button' : 'full',
  });
  if (kind[1]) b.fills = [paint(kind[1])];
  if (state === 'Đang tải') {
    const sp = figma.createEllipse();
    sp.name = 'Spinner';
    sp.resize(large ? 18 : 14, large ? 18 : 14);
    sp.arcData = { startingAngle: 0, endingAngle: Math.PI * 1.5, innerRadius: 0.78 };
    sp.fills = [paint(kind[2])];
    b.appendChild(sp);
  }
  const label = state === 'Đang tải' ? 'Đang xử lý…' : (large ? 'Tiếp tục' : 'Chỉ đường');
  b.appendChild(await text(label, large ? 'Headline' : 'Subheadline Semibold', kind[2], { name: 'Nhãn' }));
  if (state === 'Nhấn') b.opacity = 0.75;
  if (state === 'Vô hiệu') b.opacity = 0.4;
  return b;
}

async function buttons(parent) {
  const list = [];
  for (const k of BTN_KINDS) for (const s of BTN_STATES) list.push(await makeButton(k, s, 'Lớn'));
  for (const k of BTN_KINDS) for (const s of BTN_STATES) list.push(await makeButton(k, s, 'Nhỏ'));
  const set = figma.combineAsVariants(list, page);
  set.name = 'Button';
  arrangeVariants(set, 4, 24);
  refs.btnPrimary = set.children[0];
  refs.btnSecondarySmall = set.children[16 + 4];
  await componentBlock(parent, 'Button', 'Primary chỉ một nút mỗi màn. Lớn: cao 52, bo 14. Nhỏ: cao 40, bo tròn. Nhấn: opacity 75%. Vô hiệu: 40%.', set);
}

async function inputs(parent) {
  const states = [
    ['Mặc định', 'Nhập số điện thoại', 'label/tertiary', null, 'Chúng tôi sẽ gửi mã xác thực qua SMS', 'label/secondary'],
    ['Đang nhập', '0912 345 678', 'label/primary', 'brand/primary', 'Chúng tôi sẽ gửi mã xác thực qua SMS', 'label/secondary'],
    ['Lỗi', '0912 34', 'label/primary', 'status/danger', 'Số điện thoại chưa đúng định dạng', 'status/danger'],
    ['Vô hiệu', '0912 345 678', 'label/tertiary', null, 'Không thể sửa số điện thoại đã xác minh', 'label/tertiary'],
  ];
  const list = [];
  for (const s of states) {
    const c = box('Trạng thái=' + s[0], 'VERTICAL', { component: true, gap: 8, w: CONTENT_W });
    add(c, await text('Số điện thoại', 'Footnote Semibold', 'label/secondary', { name: 'Label' }), true);
    const field = box('Ô nhập', 'HORIZONTAL', { gap: 8, pad: [0, 16, 0, 16], h: 48, cross: 'CENTER', fill: 'fill/secondary', radius: 'input' });
    add(c, field, true);
    add(field, await text('🇻🇳 +84', 'Body', 'label/secondary', { name: 'Tiền tố' }));
    add(field, await text(s[1], 'Body', s[2], { name: 'Giá trị' }), true);
    if (s[3]) { field.strokes = [paint(s[3])]; field.strokeWeight = 1.5; }
    add(c, await text(s[4], 'Footnote', s[5], { name: 'Chú thích' }), true);
    if (s[0] === 'Vô hiệu') c.opacity = 0.6;
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'Input';
  arrangeVariants(set, 4, 24);
  await componentBlock(parent, 'Input', 'Cao 48, nền fill/secondary, label phía trên. Focus: viền brand. Lỗi: viền danger + chú thích đỏ.', set);
}

async function chips(parent) {
  const list = [];
  for (const sel of [false, true]) {
    const c = box('Trạng thái=' + (sel ? 'Đã chọn' : 'Chưa chọn'), 'HORIZONTAL', {
      component: true, gap: 8, pad: [0, 16, 0, 16], h: 40, cross: 'CENTER', radius: 'full',
      fill: sel ? 'brand/primary' : 'fill/secondary', fillOpacity: sel ? 0.12 : 1,
    });
    if (sel) c.appendChild(checkIcon('brand/primary', 12));
    c.appendChild(await text('Phòng trọ', 'Subheadline Semibold', sel ? 'brand/primary' : 'label/primary', { name: 'Nhãn' }));
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'Chip';
  arrangeVariants(set, 2, 16);
  refs.chip = set.children[0];
  refs.chipSel = set.children[1];
  await componentBlock(parent, 'Chip', 'Cao 40, bo tròn hẳn. Đã chọn: nền brand 12% + chữ brand + dấu ✓.', set);
}

async function badges(parent) {
  const kinds = [
    ['Thành công', 'status/success', 'Đã xác nhận'],
    ['Cảnh báo', 'status/warning', 'Chờ duyệt'],
    ['Nguy hiểm', 'status/danger', 'Quá hạn 3 ngày'],
    ['Thương hiệu', 'brand/primary', 'Mới'],
    ['Trung tính', 'label/secondary', 'Phòng trống'],
    ['Ưu tiên', 'brand/primary', 'Tin ưu tiên'],
  ];
  const list = [];
  for (const k of kinds) {
    const c = box('Loại=' + k[0], 'HORIZONTAL', {
      component: true, gap: 4, pad: [4, 8, 4, 8], cross: 'CENTER', radius: 'icon',
      fill: k[0] === 'Trung tính' ? 'fill/secondary' : k[1], fillOpacity: k[0] === 'Trung tính' ? 1 : 0.08,
    });
    c.appendChild(await text(k[2], 'Caption', k[1], { name: 'Nhãn' }));
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'Badge trạng thái';
  arrangeVariants(set, 6, 16);
  refs.badgeOk = set.children[0];
  refs.badgeBrand = set.children[3];
  refs.badgeNeutral = set.children[4];
  await componentBlock(parent, 'Badge trạng thái', 'Nền màu trạng thái 8%, chữ Caption cùng màu. Tin được đẩy luôn dùng "Tin ưu tiên".', set);
}

async function segmented(parent) {
  const sets = [['2', ['Người thuê', 'Chủ trọ']], ['3', ['Sắp tới', 'Chờ duyệt', 'Đã qua']]];
  const list = [];
  for (const s of sets) {
    const c = box('Số mục=' + s[0], 'HORIZONTAL', { component: true, gap: 4, pad: 4, w: CONTENT_W, h: 40, fill: 'fill/secondary', radius: 9 });
    for (let i = 0; i < s[1].length; i++) {
      const seg = box('Mục ' + (i + 1), 'HORIZONTAL', { main: 'CENTER', cross: 'CENTER', radius: 7 });
      if (i === 0) {
        seg.fills = [paint('bg/elevated')];
        seg.strokes = [paint('separator')];
        seg.strokeWeight = 0.5;
      }
      seg.appendChild(await text(s[1][i], 'Footnote Semibold', i === 0 ? 'label/primary' : 'label/secondary', { name: 'Nhãn' }));
      add(c, seg, true, true);
    }
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'Segmented Control';
  arrangeVariants(set, 2, 24);
  await componentBlock(parent, 'Segmented Control', 'Chuyển vai trò Người thuê | Chủ trọ, chia tab trong màn.', set);
}

async function makeToggle(on) {
  const t = box('Công tắc', 'HORIZONTAL', { w: 51, h: 31, pad: 2, main: on ? 'MAX' : 'MIN', cross: 'CENTER', radius: 16, fill: on ? 'status/success' : 'fill/secondary' });
  const knob = figma.createEllipse();
  knob.name = 'Núm';
  knob.resize(27, 27);
  // Núm công tắc luôn trắng như iOS (component hệ thống, ngoại lệ D-015)
  knob.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  knob.strokes = [paint('separator')];
  knob.strokeWeight = 0.5;
  t.appendChild(knob);
  return t;
}

async function listRows(parent) {
  const kinds = ['Điều hướng', 'Giá trị', 'Công tắc', 'Nguy hiểm'];
  const list = [];
  for (const k of kinds) {
    const c = box('Loại=' + k, 'HORIZONTAL', { component: true, gap: 12, pad: [0, 16, 0, 16], w: CONTENT_W, h: 52, cross: 'CENTER', fill: 'bg/elevated' });
    if (k === 'Nguy hiểm') {
      c.primaryAxisAlignItems = 'CENTER';
      c.appendChild(await text('Đăng xuất', 'Body', 'status/danger', { name: 'Nhãn' }));
    } else {
      const ic = box('Ô icon', 'HORIZONTAL', { w: 30, h: 30, main: 'CENTER', cross: 'CENTER', radius: 'icon', fill: 'fill/secondary' });
      ic.appendChild(iconSlot('menu', 18, 'label/primary'));
      c.appendChild(ic);
      const label = k === 'Công tắc' ? 'Bật Face ID khi mở app' : (k === 'Giá trị' ? 'Ngôn ngữ' : 'Lịch hẹn của tôi');
      add(c, await text(label, 'Body', 'label/primary', { name: 'Nhãn' }), true);
      if (k === 'Giá trị') c.appendChild(await text('Tiếng Việt', 'Body', 'label/secondary', { name: 'Giá trị' }));
      if (k === 'Công tắc') c.appendChild(await makeToggle(true));
      else c.appendChild(await text('›', 'Title 3', 'label/tertiary', { name: 'Chevron' }));
    }
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'List Row';
  arrangeVariants(set, 2, 24);
  refs.rowNav = set.children[0];
  await componentBlock(parent, 'List Row (Inset Grouped)', 'Cao 52, icon trong ô vuông bo 7, chevron ›. Gom nhiều dòng trong một nhóm bo 12 trên nền bg/grouped.', set);
}

async function statusBar() {
  const c = box('Status Bar', 'HORIZONTAL', { component: true, pad: [18, 32, 0, 40], w: SCREEN_W, h: 54, main: 'SPACE_BETWEEN', cross: 'CENTER' });
  c.appendChild(await text('9:41', 'Headline', 'label/primary', { name: 'Giờ' }));
  const right = box('Trạng thái máy', 'HORIZONTAL', { gap: 6, cross: 'CENTER' });
  right.appendChild(rect('Sóng', 18, 11, 'label/primary', 2));
  right.appendChild(rect('Wifi', 16, 11, 'label/primary', 3));
  const bat = box('Pin', 'HORIZONTAL', { w: 26, h: 12, pad: 2, radius: 4 });
  bat.strokes = [paint('label/primary', 0.4)];
  bat.strokeWeight = 1;
  add(bat, rect('Mức pin', 18, 8, 'label/primary', 2), true, true);
  right.appendChild(bat);
  c.appendChild(right);
  return c;
}

async function navBars(parent) {
  const list = [];
  // Large Title
  const lg = box('Kiểu=Large Title', 'VERTICAL', { component: true, w: SCREEN_W, pad: [0, 16, 8, 16], gap: 4, fill: 'bg/primary' });
  // Mỗi icon nằm trong vùng chạm 48 × 48 trong suốt, để hai vùng chạm không chồng nhau
  const lgTop = box('Hàng nút', 'HORIZONTAL', { h: 48, main: 'MAX', cross: 'CENTER' });
  for (const ic of ['bell', 'heart']) {
    const hit = box('Vùng chạm · ' + ic, 'HORIZONTAL', { w: 48, h: 48, main: 'CENTER', cross: 'CENTER' });
    hit.appendChild(iconSlot(ic, 22, 'brand/primary'));
    lgTop.appendChild(hit);
  }
  add(lg, lgTop, true);
  add(lg, await text('Tin nhắn', 'Large Title', 'label/primary', { name: 'Tiêu đề' }), true);
  list.push(lg);
  // Inline
  const il = box('Kiểu=Inline', 'HORIZONTAL', { component: true, w: SCREEN_W, h: 44, pad: [0, 8, 0, 8], main: 'SPACE_BETWEEN', cross: 'CENTER', fill: 'bg/primary' });
  il.strokes = [paint('separator')];
  il.strokeTopWeight = 0; il.strokeLeftWeight = 0; il.strokeRightWeight = 0; il.strokeBottomWeight = 0.5;
  const back = box('Trái', 'HORIZONTAL', { w: 110, gap: 4, cross: 'CENTER' });
  back.appendChild(await text('‹', 'Title 1', 'brand/primary', { name: 'Chevron' }));
  back.appendChild(await text('Tài khoản', 'Body', 'brand/primary', { name: 'Màn trước' }));
  il.appendChild(back);
  il.appendChild(await text('Cài đặt thông báo', 'Headline', 'label/primary', { name: 'Tiêu đề' }));
  const ilRight = box('Phải', 'HORIZONTAL', { w: 110, main: 'MAX', cross: 'CENTER' });
  ilRight.appendChild(iconSlot('more', 22, 'brand/primary'));
  il.appendChild(ilRight);
  list.push(il);
  // Modal
  const md = box('Kiểu=Modal', 'HORIZONTAL', { component: true, w: SCREEN_W, h: 56, pad: [0, 16, 0, 16], main: 'SPACE_BETWEEN', cross: 'CENTER', fill: 'bg/primary' });
  const mdL = box('Trái', 'HORIZONTAL', { w: 90 });
  mdL.appendChild(await text('Huỷ', 'Body', 'brand/primary', { name: 'Huỷ' }));
  md.appendChild(mdL);
  md.appendChild(await text('Báo cáo tin', 'Headline', 'label/primary', { name: 'Tiêu đề' }));
  const mdR = box('Phải', 'HORIZONTAL', { w: 90, main: 'MAX' });
  mdR.appendChild(await text('Lưu nháp', 'Headline', 'brand/primary', { name: 'Hành động' }));
  md.appendChild(mdR);
  list.push(md);

  const set = figma.combineAsVariants(list, page);
  set.name = 'Navigation Bar';
  arrangeVariants(set, 3, 24);
  refs.navLarge = set.children[0];
  await componentBlock(parent, 'Navigation Bar', 'Màn gốc của tab: Large Title, thu thành Inline khi cuộn (nền đặc + đường kẻ). Màn con: "‹" kèm tên màn trước. Modal: Huỷ / Tiêu đề / Hành động.', set);

  const sb = await statusBar();
  refs.statusBar = sb;
  const sbWrap = box('Status Bar wrap', 'HORIZONTAL', { pad: 16, radius: 16, fill: 'bg/grouped' });
  sbWrap.appendChild(sb);
  await componentBlock(parent, 'Status Bar', 'Chuẩn iOS "9:41". Safe area trên 59 pt, dưới 34 pt.', sbWrap);
}

async function tabBars(parent) {
  const roles = [
    ['Người thuê', ['Khám phá', 'Bản đồ', '+', 'Tin nhắn', 'Tài khoản']],
    ['Chủ trọ', ['Nhà trọ', 'Tin của tôi', '+', 'Tin nhắn', 'Tài khoản']],
  ];
  const list = [];
  for (const r of roles) {
    const c = box('Vai trò=' + r[0], 'HORIZONTAL', { component: true, w: SCREEN_W, pad: [8, 8, 34, 8], cross: 'CENTER', fill: 'bg/primary' });
    c.strokes = [paint('separator')];
    c.strokeTopWeight = 0.5; c.strokeLeftWeight = 0; c.strokeRightWeight = 0; c.strokeBottomWeight = 0;
    for (let i = 0; i < r[1].length; i++) {
      const name = r[1][i];
      const item = box('Tab ' + (i + 1), 'VERTICAL', { gap: 4, h: 49, main: 'CENTER', cross: 'CENTER' });
      if (name === '+') {
        const plus = box('Nút Đăng tin', 'HORIZONTAL', { w: 28, h: 28, main: 'CENTER', cross: 'CENTER', radius: 'full', fill: 'label/primary' });
        plus.appendChild(await text('+', 'Headline', 'label/on-accent', { name: 'Dấu +' }));
        item.appendChild(plus);
        item.appendChild(await text('Đăng tin', 'Tab Label', 'label/tertiary', { name: 'Nhãn' }));
      } else {
        const active = i === 0;
        item.appendChild(iconSlot(name, 22, active ? 'brand/primary' : 'label/tertiary'));
        item.appendChild(await text(name, 'Tab Label', active ? 'brand/primary' : 'label/tertiary', { name: 'Nhãn' }));
      }
      add(c, item, true);
    }
    list.push(c);
  }
  const set = figma.combineAsVariants(list, page);
  set.name = 'Tab Bar';
  arrangeVariants(set, 2, 24);
  refs.tabTenant = set.children[0];
  await componentBlock(parent, 'Tab Bar', 'Cao 49 + 34 safe area, nền đặc + đường kẻ trên. Nút (+) Đăng tin tròn đen ở giữa. Dùng một component cho mọi màn.', set);
}

async function roomCards(parent) {
  // Card Lớn
  const lg = box('Kích thước=Lớn', 'VERTICAL', { component: true, w: CONTENT_W, fill: 'bg/elevated', radius: 'card' });
  lg.clipsContent = true;
  const img = figma.createFrame();
  img.name = 'Ảnh 16:10';
  img.resize(CONTENT_W, 226);
  img.fills = [paint('fill/secondary')];
  const tag = refs.badgeNeutral.createInstance();
  setLabel(tag, 'Phòng trọ');
  tag.x = 12; tag.y = 12;
  img.appendChild(tag);
  const heart = box('Nút lưu', 'HORIZONTAL', { w: 36, h: 36, main: 'CENTER', cross: 'CENTER', radius: 'full', fill: 'bg/primary' });
  heart.appendChild(iconSlot('heart', 20, 'label/primary'));
  img.appendChild(heart);
  heart.x = CONTENT_W - 48; heart.y = 12;
  add(lg, img, true);
  const body = box('Nội dung', 'VERTICAL', { gap: 4, pad: [12, 16, 16, 16] });
  add(lg, body, true);
  add(body, await text('3,6 triệu/tháng', 'Headline', 'label/primary', { name: 'Giá' }), true);
  add(body, await text('Phòng trọ gác lửng đúc cao cấp', 'Headline', 'label/primary', { name: 'Tên phòng', oneLine: true }), true);
  add(body, await text('Đường D2, Phường 25, Bình Thạnh, TP.HCM', 'Subheadline', 'label/secondary', { name: 'Địa chỉ', oneLine: true }), true);
  const meta = box('Thông số', 'HORIZONTAL', { gap: 8, cross: 'CENTER' });
  meta.appendChild(await text('28 m² · 1 PN · Tầng 2 ·', 'Footnote', 'label/secondary', { name: 'Thông số' }));
  meta.appendChild(starIcon('status/warning'));
  meta.appendChild(await text('4,9 (28)', 'Footnote', 'label/secondary', { name: 'Đánh giá' }));
  add(body, meta, true);

  // Card Gọn
  const sm = box('Kích thước=Gọn', 'HORIZONTAL', { component: true, gap: 12, pad: 12, w: CONTENT_W, cross: 'CENTER', fill: 'bg/elevated', radius: 'card' });
  const thumb = rect('Ảnh vuông', 96, 96, 'fill/secondary', 12);
  sm.appendChild(thumb);
  const info = box('Thông tin', 'VERTICAL', { gap: 4 });
  add(sm, info, true);
  add(info, await text('3,6 triệu/tháng', 'Headline', 'label/primary', { name: 'Giá' }), true);
  add(info, await text('Phòng trọ gác lửng đúc cao cấp', 'Subheadline Semibold', 'label/primary', { name: 'Tên phòng', oneLine: true }), true);
  add(info, await text('Bình Thạnh · 1,2 km', 'Footnote', 'label/secondary', { name: 'Địa chỉ', oneLine: true }), true);
  const row = box('Hàng dưới', 'HORIZONTAL', { gap: 8, cross: 'CENTER' });
  row.appendChild(await text('28 m² · 1 PN', 'Footnote', 'label/secondary', { name: 'Thông số' }));
  const verified = refs.badgeOk.createInstance();
  setLabel(verified, 'Đã xác thực');
  row.appendChild(verified);
  add(info, row, true);
  sm.appendChild(iconSlot('heart', 22, 'label/tertiary'));

  const set = figma.combineAsVariants([lg, sm], page);
  set.name = 'Card phòng';
  arrangeVariants(set, 2, 32);
  refs.cardLarge = set.children[0];
  refs.cardSmall = set.children[1];
  await componentBlock(parent, 'Card phòng', 'Lớn: ảnh 16:10 (Trang chủ, Đã lưu). Gọn: ảnh vuông 96 (Kết quả tìm kiếm, chat, lịch hẹn). Giá chữ đen đậm, không đổ bóng.', set);
}

async function feedback(parent) {
  // Toast
  const toast = box('Toast', 'HORIZONTAL', { component: true, gap: 8, pad: [12, 16, 12, 16], cross: 'CENTER', radius: 'button', fill: 'label/primary' });
  await toast.setEffectStyleIdAsync(E.card.id);
  toast.appendChild(checkIcon('status/success', 14));
  toast.appendChild(await text('Đã lưu phòng', 'Subheadline Semibold', 'bg/primary', { name: 'Nội dung' }));

  // Bottom sheet
  const sheet = box('Bottom Sheet', 'VERTICAL', { component: true, w: SCREEN_W, pad: [8, 16, 34, 16], gap: 16, cross: 'CENTER', fill: 'bg/primary' });
  sheet.topLeftRadius = 20; sheet.topRightRadius = 20;
  await sheet.setEffectStyleIdAsync(E.card.id);
  sheet.appendChild(rect('Thanh kéo', 36, 5, 'label/tertiary', 3, 0.5));
  const head = box('Đầu sheet', 'HORIZONTAL', { h: 44, main: 'SPACE_BETWEEN', cross: 'CENTER' });
  head.appendChild(await text('Huỷ', 'Body', 'brand/primary', { name: 'Trái' }));
  head.appendChild(await text('Bộ lọc', 'Headline', 'label/primary', { name: 'Tiêu đề' }));
  head.appendChild(await text('Đặt lại', 'Body', 'brand/primary', { name: 'Phải' }));
  add(sheet, head, true);
  const slot = box('Vùng nội dung', 'VERTICAL', { h: 240, main: 'CENTER', cross: 'CENTER', radius: 'input', fill: 'fill/secondary', fillOpacity: 0.6 });
  slot.appendChild(await text('Thay nội dung tại đây', 'Footnote', 'label/tertiary'));
  add(sheet, slot, true);
  const btn = refs.btnPrimary.createInstance();
  add(sheet, btn, true);

  // Skeleton
  const sk = box('Skeleton · Card Gọn', 'HORIZONTAL', { component: true, gap: 12, pad: 12, w: CONTENT_W, cross: 'CENTER', fill: 'bg/elevated', radius: 'card' });
  sk.appendChild(rect('Ảnh', 96, 96, 'fill/secondary', 12));
  const skCol = box('Dòng', 'VERTICAL', { gap: 8 });
  add(skCol, rect('Dòng 1', 120, 14, 'fill/secondary', 4));
  add(skCol, rect('Dòng 2', 200, 14, 'fill/secondary', 4));
  add(skCol, rect('Dòng 3', 160, 12, 'fill/secondary', 4));
  add(sk, skCol, true);

  // Empty state
  const em = box('Empty State', 'VERTICAL', { component: true, gap: 12, pad: [32, 24, 32, 24], w: CONTENT_W, cross: 'CENTER' });
  em.appendChild(iconSlot('heart', 56, 'brand/primary'));
  add(em, await text('Chưa có phòng nào được lưu', 'Title 3', 'label/primary', { align: 'CENTER', name: 'Tiêu đề' }), true);
  add(em, await text('Nhấn ♡ ở phòng bạn thích để xem lại sau', 'Body', 'label/secondary', { align: 'CENTER', name: 'Mô tả' }), true);
  const emBtn = refs.btnSecondarySmall.createInstance();
  setLabel(emBtn, 'Khám phá ngay');
  em.appendChild(emBtn);

  // Banner mất mạng
  const off = box('Banner · Mất mạng', 'HORIZONTAL', { component: true, gap: 8, pad: [12, 16, 12, 16], w: SCREEN_W, cross: 'CENTER', fill: 'status/warning', fillOpacity: 0.16 });
  off.appendChild(iconSlot('wifi-off', 18, 'status/warning'));
  add(off, await text('Không có kết nối mạng', 'Footnote Semibold', 'label/primary', { name: 'Nội dung' }), true);

  const row = box('Phản hồi', 'HORIZONTAL', { gap: 48, wrap: true, w: 1488, pad: 32, radius: 24, fill: 'bg/grouped' });
  [toast, sheet, sk, em, off].forEach(function (n) { row.appendChild(n); });
  await componentBlock(parent, 'Toast · Bottom Sheet · Skeleton · Empty State · Banner', 'Toast tự ẩn sau 3 giây. Sheet có thanh kéo 36 × 5, mức medium và large. Empty state: minh hoạ, tiêu đề, 1 dòng mô tả, 1 nút.', row);
}

async function exampleScreen() {
  const s = await section('Ví dụ ghép màn', 'Màn "Phòng đã lưu" dựng hoàn toàn từ component ở trên, để kiểm tra design system.');
  const screens = box('Màn mẫu', 'HORIZONTAL', { gap: 64 });
  for (const dark of [false, true]) {
    const scr = box('Ví dụ/Phòng đã lưu' + (dark ? ' · Dark' : ''), 'VERTICAL', { w: SCREEN_W, h: 852, fill: 'bg/grouped', radius: 0 });
    scr.clipsContent = true;
    add(scr, refs.statusBar.createInstance(), true);
    const nav = refs.navLarge.createInstance();
    add(scr, nav, true);
    const t = nav.findOne(function (n) { return n.type === 'TEXT' && n.name === 'Tiêu đề'; });
    if (t) t.characters = 'Đã lưu';
    nav.fills = [paint('bg/grouped')];
    const chipsRow = box('Chip', 'HORIZONTAL', { gap: 8, pad: [4, 16, 12, 16] });
    const c1 = refs.chipSel.createInstance();
    chipsRow.appendChild(c1);
    chipsRow.appendChild(refs.chip.createInstance());
    chipsRow.appendChild(refs.chip.createInstance());
    add(scr, chipsRow, true);
    const list = box('Danh sách', 'VERTICAL', { gap: 16, pad: [0, 16, 16, 16] });
    list.appendChild(refs.cardLarge.createInstance());
    list.appendChild(refs.cardSmall.createInstance());
    list.appendChild(refs.cardSmall.createInstance());
    add(scr, list, true, true);
    add(scr, refs.tabTenant.createInstance(), true);
    if (dark && darkAsMode) scr.setExplicitVariableModeForCollection(colorCollection, modeDark);
    screens.appendChild(scr);
    if (!darkAsMode) break; // Gói Free: không xem trước Dark trên cùng component
  }
  s.appendChild(screens);
  place(s);
}

// ---------- Chạy ----------

async function main() {
  const existing = await figma.variables.getLocalVariableCollectionsAsync();
  if (existing.some(function (c) { return c.name === 'HFR / Màu'; })) {
    figma.closePlugin('Design system HFR đã có trong file. Xoá trang "' + PAGE_NAME + '", các collection "HFR / …" và style "HFR/…" trước khi chạy lại.');
    return;
  }

  page = figma.createPage();
  page.name = PAGE_NAME;
  await figma.setCurrentPageAsync(page);

  figma.notify('Đang tạo Variables và Styles…');
  setupVariables();
  await setupStyles();

  figma.notify('Đang vẽ trang nền tảng…');
  await foundations();

  figma.notify('Đang tạo components…');
  const sComp = await section('Components', 'Dùng instance của các component này khi dựng màn. Icon đang là ô giữ chỗ "Icon/…", thay bằng SF Symbols hoặc Phosphor.');
  await buttons(sComp);
  await inputs(sComp);
  await chips(sComp);
  await badges(sComp);
  await segmented(sComp);
  await listRows(sComp);
  await navBars(sComp);
  await tabBars(sComp);
  await roomCards(sComp);
  await feedback(sComp);
  place(sComp);

  await exampleScreen();

  figma.viewport.scrollAndZoomIntoView(page.children);
  figma.closePlugin('Xong! Đã tạo design system HFR' + (darkAsMode ? ' (Light + Dark mode).' : '. Gói Free: màu Dark nằm ở collection riêng.'));
}

main().catch(function (e) {
  console.error(e);
  figma.closePlugin('Lỗi: ' + (e && e.message ? e.message : e));
});
