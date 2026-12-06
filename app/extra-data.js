// 附加数据：推荐度、标签等与谱面文件无关的数据
// 基础数据来自 data/data-extra.js；开发者页面的修改保存在 localStorage 覆盖层。
const EXTRA_DATA_STORAGE_KEY = 'dfc_rating_extra_data_v1';

const EXTRA_RECOMMENDATION_META = {
  0: { label: '未编辑' },
  1: { label: '很低' },
  2: { label: '低' },
  3: { label: '合适' },
  4: { label: '高' },
  5: { label: '很高' }
};

// 标签定义来自 extra/标签机制.xlsx。
// group=only：键型专属，四个中最多选择一个；group=base：键型，可多选；
// 两组之间互斥。Segments 仅用于段位，并由系统自动添加。
const EXTRA_TAG_DEFS = [
  { id: 'Simple-only', label: '叠', group: 'only', color: 'key', desc: '仅含叠键' },
  { id: 'Slide-only', label: '技', group: 'only', color: 'key', desc: '仅含技键' },
  { id: 'Speed-only', label: '乱', group: 'only', color: 'key', desc: '仅含乱键' },
  { id: 'Stamina-only', label: '切', group: 'only', color: 'key', desc: '仅含切键' },
  { id: 'Simple', label: '叠', group: 'base', color: 'key', desc: '含有叠键配置' },
  { id: 'Slide', label: '技', group: 'base', color: 'key', desc: '含有技键配置' },
  { id: 'Speed', label: '乱', group: 'base', color: 'key', desc: '含有乱键配置' },
  { id: 'Stamina', label: '切', group: 'base', color: 'key', desc: '含有切键配置' },
  { id: 'Hold', label: '长条', group: 'other', color: 'hold', desc: '含有较多长条' },
  { id: 'Hold-many', label: '长条海', group: 'other', color: 'hold-many', desc: '长条含量非常高' },
  { id: 'Endurance', label: '耐力', group: 'other', color: 'endurance', desc: '需要耐力' },
  { id: 'mixed', label: '混合', group: 'other', color: 'mixed', desc: '多种键型混合搭配' },
  { id: 'Long', label: '长曲', group: 'other', color: 'long', desc: '谱面时长较长' },
  { id: 'Moving', label: '位移', group: 'other', color: 'moving', desc: '含有较多位移' },
  { id: 'Explosion', label: '爆发', group: 'other', color: 'explosion', desc: '含有需要爆发力的配置' },
  { id: 'Reading', label: '读谱', group: 'other', color: 'reading', desc: '对读谱能力有要求' },
  { id: 'Effect', label: '特效', group: 'other', color: 'effect', desc: '含有视觉效果' },
  { id: 'Start', label: '入门', group: 'other', color: 'start', desc: '适合入门' },
  { id: 'Coordinate', label: '协调', group: 'other', color: 'tag-coordinate', desc: '普通标签' },
  { id: 'Hand-leap', label: '出张', group: 'other', color: 'tag-hand-leap', desc: '普通标签' },
  { id: 'Speed-slide', label: '速划', group: 'other', color: 'tag-speed-slide', desc: '普通标签' },
  { id: 'Speedbrust', label: '手速', group: 'other', color: 'tag-speedbrust', desc: '普通标签' },
  { id: 'Segments', label: '段位', group: 'segment', color: 'segments', desc: '段位专用标签', segmentOnly: true },
];
const EXTRA_TAG_MAP = new Map(EXTRA_TAG_DEFS.map(def => [def.id, def]));
const EXTRA_ONLY_IDS = new Set(EXTRA_TAG_DEFS.filter(def => def.group === 'only').map(def => def.id));
const EXTRA_BASE_IDS = new Set(EXTRA_TAG_DEFS.filter(def => def.group === 'base').map(def => def.id));

let extraDataOverrides = { songs: {}, segments: {} };
let extraDataInitialized = false;
let extraDataTab = 'songs';
let extraDataSearch = '';
let extraDataEditing = null;
const extraDataSortStates = {
  songs: { mode: 'default', dir: 'desc', tags: [] },
  segments: { mode: 'default', dir: 'desc', tags: [] }
};

function extraDataKeyPart(value) {
  return String(value == null ? '' : value)
    .normalize('NFKC')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function extraDataKeyNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? String(n) : '';
}

function extraSongKey(song) {
  return 'song:' + extraDataKeyPart(song && song.name) + '|' + extraDataKeyNumber(song && song.constant);
}

function extraSegmentKey(seg) {
  return 'seg:' + extraDataKeyPart(seg && seg.name) + '|' +
    extraDataKeyPart(seg && seg.charter) + '|' + extraDataKeyNumber(seg && seg.difficulty);
}

function extraDataBase() {
  return window.EXTRA_DATA || {};
}

function extraDataDefaultRecommendation() {
  const field = extraDataBase().fields && extraDataBase().fields.recommendation;
  const n = field && Number(field.default);
  return Number.isInteger(n) && n >= 0 && n <= 5 ? n : 0;
}

function extraDataClampRecommendation(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return extraDataDefaultRecommendation();
  return Math.min(5, Math.max(0, Math.round(n)));
}

function extraTagInfo(id) {
  return EXTRA_TAG_MAP.get(id) || null;
}

function extraDataNormalizeTags(tags, isSegment) {
  const selected = new Set();
  (Array.isArray(tags) ? tags : []).forEach(id => {
    const def = extraTagInfo(id);
    if (!def) return;
    if (def.segmentOnly && !isSegment) return;
    if (!isSegment && id === 'Segments') return;
    selected.add(id);
  });

  const only = [...selected].filter(id => EXTRA_ONLY_IDS.has(id));
  if (only.length) {
    const keep = only[0];
    only.forEach(id => { if (id !== keep) selected.delete(id); });
    EXTRA_BASE_IDS.forEach(id => selected.delete(id));
  }
  if (isSegment) selected.add('Segments');
  return EXTRA_TAG_DEFS.filter(def => selected.has(def.id)).map(def => def.id);
}

function extraDataMeaningfulTags(tags, isSegment) {
  return extraDataNormalizeTags(tags, isSegment).filter(id => id !== 'Segments');
}

function extraDataRecord(kind, key) {
  const base = extraDataBase()[kind] || {};
  const local = extraDataOverrides[kind] || {};
  const merged = { ...(base[key] || {}), ...(local[key] || {}) };
  merged.recommendation = extraDataClampRecommendation(merged.recommendation);
  merged.tags = extraDataNormalizeTags(merged.tags, kind === 'segments');
  return merged;
}

function getExtraSongRecord(song) {
  return extraDataRecord('songs', extraSongKey(song));
}

function getExtraSegmentRecord(seg) {
  return extraDataRecord('segments', extraSegmentKey(seg));
}

function getExtraRecommendation(item, isSegment) {
  // 正式页面只读取 data-extra.js 的基础值，不读取开发者页面的本地草稿。
  const kind = isSegment ? 'segments' : 'songs';
  const key = isSegment ? extraSegmentKey(item) : extraSongKey(item);
  const base = extraDataBase()[kind] || {};
  const record = base[key] || {};
  return extraDataClampRecommendation(record.recommendation);
}

function getExtraEditorRecommendation(item, isSegment) {
  // 只有附加数据编辑页读取本地草稿；导出时也使用这个合并结果。
  const record = isSegment ? getExtraSegmentRecord(item) : getExtraSongRecord(item);
  return extraDataClampRecommendation(record.recommendation);
}

function getExtraTags(item, isSegment) {
  const kind = isSegment ? 'segments' : 'songs';
  const key = isSegment ? extraSegmentKey(item) : extraSongKey(item);
  const base = extraDataBase()[kind] || {};
  const record = base[key] || {};
  return extraDataNormalizeTags(record.tags, isSegment);
}

function getExtraEditorTags(item, isSegment) {
  const record = isSegment ? getExtraSegmentRecord(item) : getExtraSongRecord(item);
  return extraDataNormalizeTags(record.tags, isSegment);
}

function extraDataIsUnedited(item, isSegment) {
  return extraDataMeaningfulTags(getExtraEditorTags(item, isSegment), isSegment).length === 0;
}

function extraDataRecommendationMeta(value) {
  const n = extraDataClampRecommendation(value);
  const meta = EXTRA_RECOMMENDATION_META[n] || EXTRA_RECOMMENDATION_META[0];
  return {
    value: n,
    label: meta.label,
    stars: n > 0 ? '⭐'.repeat(n) : '',
    className: 'rec-' + n
  };
}

function recommendationBadgeHtml(item, isSegment) {
  const meta = extraDataRecommendationMeta(getExtraRecommendation(item, isSegment));
  if (meta.value === 0) return '';
  return `<span class="rec-badge ${meta.className}" title="推荐度：${meta.label}">${meta.stars} ${meta.label}</span>`;
}

function extraTagBadgeHtml(id) {
  const def = extraTagInfo(id);
  if (!def) return '';
  const onlyClass = def.group === 'only' ? ' is-only' : '';
  return `<span class="extra-tag extra-tag-${def.color}${onlyClass}" title="${escapeHtml(def.label + ' · ' + def.desc)}">${escapeHtml(def.label)}</span>`;
}

function extraTagsBadgeHtml(tags, isSegment, maxVisible = 0) {
  const normalized = extraDataNormalizeTags(tags, isSegment);
  const limit = Number.isInteger(maxVisible) && maxVisible > 0 ? maxVisible : normalized.length;
  const visible = normalized.slice(0, limit);
  const hiddenCount = normalized.length - visible.length;
  let html = visible.map(extraTagBadgeHtml).join('');
  if (hiddenCount > 0) {
    html += `<span class="extra-tag extra-tag-more" title="还有 ${hiddenCount} 个标签">+${hiddenCount}</span>`;
  }
  return html;
}

function extraTagFilterOptions() {
  return EXTRA_TAG_DEFS
    .filter(def => !def.segmentOnly && !EXTRA_ONLY_IDS.has(def.id))
    .map(def => ({ value: def.id, label: def.label }));
}

function extraTagsMatch(tags, selected) {
  const wanted = Array.isArray(selected) ? selected : [];
  if (wanted.length === 0) return true;
  const own = new Set(Array.isArray(tags) ? tags : []);
  return wanted.every(id => {
    if (EXTRA_BASE_IDS.has(id)) {
      return own.has(id) || own.has(`${id}-only`);
    }
    return own.has(id);
  });
}

function extraDataLoad() {
  try {
    const raw = localStorage.getItem(EXTRA_DATA_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    extraDataOverrides = extraDataSanitizeOverrides(parsed);
  } catch (err) {
    console.warn('附加数据本地覆盖读取失败', err);
    extraDataOverrides = { songs: {}, segments: {} };
  }
}

function extraDataPersist() {
  try {
    localStorage.setItem(EXTRA_DATA_STORAGE_KEY, JSON.stringify(extraDataOverrides));
  } catch (err) {
    console.warn('附加数据本地覆盖保存失败', err);
  }
}

function extraDataSetOverride(kind, key, patch) {
  if (!extraDataOverrides[kind]) extraDataOverrides[kind] = {};
  const next = { ...(extraDataOverrides[kind][key] || {}), ...patch };
  if ('recommendation' in patch) next.recommendation = extraDataClampRecommendation(patch.recommendation);
  if ('tags' in patch) next.tags = extraDataNormalizeTags(patch.tags, kind === 'segments');
  extraDataOverrides[kind][key] = next;
  extraDataPersist();
  return next;
}

function extraDataSetRecommendation(item, value, isSegment) {
  const key = isSegment ? extraSegmentKey(item) : extraSongKey(item);
  const kind = isSegment ? 'segments' : 'songs';
  return extraDataSetOverride(kind, key, { recommendation: value }).recommendation;
}

function extraDataItems(kind) {
  return kind === 'segments' ? (typeof SEG_DATA !== 'undefined' ? SEG_DATA : []) : SONG_DATA;
}

function extraDataItemKey(item, kind) {
  return kind === 'segments' ? extraSegmentKey(item) : extraSongKey(item);
}

function extraDataItemName(item, kind) {
  return kind === 'segments' ? '段位' : '单曲';
}

function extraDataFindItem(kind, key) {
  return extraDataItems(kind).find(item => extraDataItemKey(item, kind) === key) || null;
}

function extraDataSortSummary(kind) {
  const state = extraDataSortStates[kind] || extraDataSortStates.songs;
  const labels = { default: '待编辑优先', name: '曲名', recommendation: '推荐度', tags: '标签数' };
  const parts = [`${labels[state.mode] || labels.default} ${state.dir === 'asc' ? '↑' : '↓'}`];
  if (Array.isArray(state.tags) && state.tags.length > 0) {
    parts.push(`标签 ${state.tags.length}`);
  }
  return parts.join(' · ');
}

function extraDataUpdateSortButton() {
  const label = $('devExtraSortLabel');
  if (label) label.textContent = extraDataSortSummary(extraDataTab);
}

function extraDataSortItems(items, kind) {
  const state = extraDataSortStates[kind] || extraDataSortStates.songs;
  const factor = state.dir === 'asc' ? 1 : -1;
  return items.map((item, index) => ({
    item,
    index,
    unedited: extraDataIsUnedited(item, kind === 'segments')
  })).sort((a, b) => {
    if (a.unedited !== b.unedited) return a.unedited ? -1 : 1;
    if (state.mode === 'default') return a.index - b.index;
    let cmp = 0;
    if (state.mode === 'name') {
      cmp = String(a.item.name || '').localeCompare(String(b.item.name || ''), 'zh-CN');
    } else if (state.mode === 'recommendation') {
      cmp = getExtraEditorRecommendation(a.item, kind === 'segments') -
        getExtraEditorRecommendation(b.item, kind === 'segments');
    } else if (state.mode === 'tags') {
      cmp = extraDataMeaningfulTags(getExtraEditorTags(a.item, kind === 'segments'), kind === 'segments').length -
        extraDataMeaningfulTags(getExtraEditorTags(b.item, kind === 'segments'), kind === 'segments').length;
    }
    if (cmp === 0) cmp = a.index - b.index;
    return cmp * factor;
  }).map(entry => entry.item);
}

function extraDataFilteredItems(kind) {
  const q = extraDataSearch.trim().toLowerCase();
  const state = extraDataSortStates[kind] || extraDataSortStates.songs;
  const items = extraDataItems(kind);
  const filtered = !q ? items : items.filter(item => {
    const haystack = [
      item.name,
      item.charter,
      item.chartId == null ? '' : item.chartId,
      kind === 'segments' ? item.difficulty : item.constant,
      ...getExtraEditorTags(item, kind === 'segments').map(id => extraTagInfo(id)?.label || id)
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });
  const tagFiltered = filtered.filter(item =>
    extraTagsMatch(getExtraEditorTags(item, kind === 'segments'), state.tags)
  );
  return extraDataSortItems(tagFiltered, kind);
}

function extraTagEditorHtml(selectedTags, isSegment) {
  const selected = new Set(extraDataNormalizeTags(selectedTags, isSegment));
  const group = (title, note, ids) => {
    const options = ids.map(id => {
      const def = extraTagInfo(id);
      if (!def) return '';
      const checked = selected.has(id) ? ' checked' : '';
      const onlyClass = def.group === 'only' ? ' is-only-option' : '';
      const disabled = def.segmentOnly ? ' disabled' : '';
      return `<label class="extra-tag-option${onlyClass}">
        <input type="checkbox" data-extra-tag-edit="${def.id}" value="${def.id}"${checked}${disabled} />
        <span class="extra-tag extra-tag-${def.color}${def.group === 'only' ? ' is-only' : ''}">${escapeHtml(def.label)}</span>
      </label>`;
    }).join('');
    return `<section class="extra-tag-group">
      <h4>${title}</h4>
      <p>${note}</p>
      <div class="extra-tag-options">${options}</div>
    </section>`;
  };
  return [
    group('键型专属', '四个键型专属标签中最多选择一个；选择后不能同时选择普通键型标签。',
      [...EXTRA_ONLY_IDS]),
    group('键型', '可多选；如果选择了键型专属标签，这里的标签会被自动清除。',
      [...EXTRA_BASE_IDS]),
    group('其他标签', '可多选，用于补充谱面特征。',
      EXTRA_TAG_DEFS.filter(def => def.group === 'other').map(def => def.id)),
    isSegment ? group('段位', '段位谱面固定拥有此标签。', ['Segments']) : ''
  ].join('');
}

function extraDataRenderTagEditor(item, kind) {
  const isSegment = kind === 'segments';
  const name = $('devExtraEditName');
  const meta = $('devExtraEditMeta');
  const tags = $('devExtraEditTags');
  const select = $('devExtraEditRecommendation');
  if (name) name.textContent = item.name || '—';
  if (meta) meta.textContent = isSegment
    ? `段位 · 难度 ${item.difficulty == null ? '—' : item.difficulty} · 谱师 ${item.charter || '—'}`
    : `单曲 · 定数 ${item.constant} · Phira ID ${item.chartId == null ? '—' : item.chartId}`;
  if (select) select.value = String(getExtraEditorRecommendation(item, isSegment));
  if (tags) tags.innerHTML = extraTagEditorHtml(getExtraEditorTags(item, isSegment), isSegment);
}

function extraDataRender() {
  const songPanel = $('devExtraSongPanel');
  const segmentPanel = $('devExtraSegmentPanel');
  if (!songPanel || !segmentPanel) return;

  document.querySelectorAll('[data-extra-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.extraTab === extraDataTab);
  });
  songPanel.hidden = extraDataTab !== 'songs';
  segmentPanel.hidden = extraDataTab !== 'segments';
  extraDataUpdateSortButton();

  const items = extraDataFilteredItems(extraDataTab);
  const list = $(extraDataTab === 'segments' ? 'devExtraSegmentList' : 'devExtraSongList');
  const count = $('devExtraCount');
  if (count) {
    count.textContent = `显示 ${items.length} / ${extraDataItems(extraDataTab).length} 条`;
  }

  if (!list) return;
  if (items.length === 0) {
    list.innerHTML = '<div class="dev-empty">没有匹配的谱面</div>';
    return;
  }

  list.innerHTML = items.map(item => {
    const kind = extraDataTab;
    const isSegment = kind === 'segments';
    const rec = getExtraEditorRecommendation(item, isSegment);
    const meta = extraDataRecommendationMeta(rec);
    const tags = getExtraEditorTags(item, isSegment);
    const unedited = extraDataIsUnedited(item, isSegment);
    const subtitle = isSegment
      ? `难度 ${item.difficulty == null ? '—' : item.difficulty} · 谱师 ${escapeHtml(item.charter || '—')}`
      : `定数 ${item.constant} · Phira ID ${item.chartId == null ? '—' : escapeHtml(String(item.chartId))}`;
    const key = extraDataItemKey(item, kind);
    const recBadge = rec > 0
      ? `<span class="rec-badge ${meta.className}" title="推荐度：${meta.label}">${meta.stars} ${meta.label}</span>`
      : '<span class="rec-badge rec-0">未编辑</span>';
    return `
      <div class="dev-item extra-data-item ${unedited ? 'is-extra-unedited' : ''}" data-extra-key="${escapeHtml(key)}">
        <div class="dev-item-main">
          <div class="dev-item-title">
            <span class="dev-item-name" title="${escapeHtml(item.name || '—')}">${escapeHtml(item.name || '—')}</span>
            <span class="dev-badge">${isSegment ? '段位' : '单曲'}</span>
            ${unedited ? '<span class="extra-data-unedited-badge">待编辑</span>' : ''}
          </div>
          <div class="dev-item-meta">${subtitle}</div>
          <div class="extra-data-tags">${extraTagsBadgeHtml(tags, isSegment) || '<span class="extra-tag-empty">暂无标签</span>'}</div>
        </div>
        <div class="extra-data-control">
          ${recBadge}
          <button class="btn btn-outline btn-sm extra-data-edit-btn" type="button" data-extra-edit="1">✏️ 编辑</button>
        </div>
      </div>`;
  }).join('');
}

function extraDataSetTab(tab) {
  extraDataTab = tab === 'segments' ? 'segments' : 'songs';
  extraDataRender();
}

function extraDataOpenSort() {
  if (typeof openSortPopover !== 'function') return;
  const state = extraDataSortStates[extraDataTab];
  openSortPopover({
    title: '附加数据排序',
    trigger: $('devExtraSortBtn'),
    fields: [
      {
        type: 'select',
        key: 'mode',
        label: '排序依据',
        value: state.mode,
        options: [
          { value: 'default', label: '待编辑优先' },
          { value: 'name', label: '曲名 / 段位名' },
          { value: 'recommendation', label: '推荐度' },
          { value: 'tags', label: '标签数量' }
        ]
      },
      { type: 'direction', key: 'dir', label: '顺序', value: state.dir },
      {
        type: 'multi',
        key: 'tags',
        label: '标签筛选',
        value: state.tags || [],
        options: extraTagFilterOptions(),
        note: '需同时包含所选标签；不选则不过滤。'
      }
    ],
    onChange(values) {
      state.mode = values.mode;
      state.dir = values.dir;
      state.tags = Array.isArray(values.tags) ? values.tags : [];
      extraDataUpdateSortButton();
      extraDataRender();
    }
  });
}

function extraDataOpenEdit(item, kind) {
  if (!item) return;
  extraDataEditing = { item, kind };
  extraDataRenderTagEditor(item, kind);
  const modal = $('devExtraEditModal');
  if (modal) modal.hidden = false;
  const select = $('devExtraEditRecommendation');
  if (select) select.focus();
}

function extraDataCloseEdit() {
  const modal = $('devExtraEditModal');
  if (modal) modal.hidden = true;
  extraDataEditing = null;
}

function extraDataSaveEdit() {
  if (!extraDataEditing) return;
  const { item, kind } = extraDataEditing;
  const isSegment = kind === 'segments';
  const modal = $('devExtraEditModal');
  const select = $('devExtraEditRecommendation');
  const recommendation = select ? extraDataClampRecommendation(select.value) : 0;
  const tags = modal
    ? [...modal.querySelectorAll('[data-extra-tag-edit]:checked')].map(input => input.value)
    : [];
  extraDataSetOverride(kind, extraDataItemKey(item, kind), { recommendation, tags });
  extraDataCloseEdit();
  extraDataRender();
  if (typeof devToast === 'function') devToast('附加数据已保存到本地草稿，导出并替换文件后才会生效');
}

function extraDataBindEditTags() {
  const modal = $('devExtraEditModal');
  if (!modal) return;
  modal.addEventListener('click', event => {
    const option = event.target.closest('.extra-tag-option');
    if (!option) return;
    const input = option.querySelector('[data-extra-tag-edit]');
    if (!input || input.disabled) return;
    if (event.target === input) return;
    // 点击标签徽章的任意位置都切换，避免只能点中小方框。
    event.preventDefault();
    input.checked = !input.checked;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  modal.addEventListener('change', event => {
    const input = event.target.closest('[data-extra-tag-edit]');
    if (!input) return;
    const def = extraTagInfo(input.value);
    if (!def || def.segmentOnly) return;
    if (input.checked && def.group === 'only') {
      modal.querySelectorAll('[data-extra-tag-edit]').forEach(other => {
        if (other === input) return;
        if (EXTRA_ONLY_IDS.has(other.value) || EXTRA_BASE_IDS.has(other.value)) other.checked = false;
      });
    } else if (input.checked && def.group === 'base') {
      modal.querySelectorAll('[data-extra-tag-edit]').forEach(other => {
        if (EXTRA_ONLY_IDS.has(other.value)) other.checked = false;
      });
    }
  });
}

function extraDataBuildExportText() {
  const base = extraDataBase();
  const fields = {
    ...(base.fields || {}),
    recommendation: {
      ...(base.fields && base.fields.recommendation ? base.fields.recommendation : {}),
      label: '推荐度',
      type: 'integer',
      min: 0,
      max: 5,
      default: 0
    },
    tags: {
      label: '标签',
      type: 'string[]',
      values: EXTRA_TAG_DEFS.map(def => ({ id: def.id, label: def.label }))
    }
  };
  const out = { version: base.version || 1, fields, songs: {}, segments: {} };
  SONG_DATA.forEach(song => {
    out.songs[extraSongKey(song)] = extraDataRecord('songs', extraSongKey(song));
  });
  SEG_DATA.forEach(seg => {
    out.segments[extraSegmentKey(seg)] = extraDataRecord('segments', extraSegmentKey(seg));
  });
  return `// data/data-extra.js
// 谱面附加数据：与谱面文件本身无关、但需要在网站中展示/编辑的数据。
// 当前字段：recommendation（推荐度，0~5，0 表示未编辑）、tags（标签）。
// 键名规则：
//   单曲：song:<规范化曲名>|<定数>
//   段位：seg:<规范化段位名>|<规范化谱师>|<难度>
// 键名刻意不包含 Phira ID，因此谱面上架/下架不会丢失附加数据。
// 以后新增字段时，直接给条目增加属性，并在 fields 中登记即可。
window.EXTRA_DATA = ${JSON.stringify(out, null, 2)};
`;
}

function extraDataDownload() {
  const text = extraDataBuildExportText();
  const blob = new Blob([text], { type: 'text/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'data-extra.js';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (typeof devToast === 'function') devToast('已导出 data-extra.js，替换 data/data-extra.js 后生效');
}

function extraDataReset() {
  if (!window.confirm('恢复所有附加数据的默认值？当前浏览器中的本地修改会被清空。')) return;
  extraDataOverrides = { songs: {}, segments: {} };
  extraDataPersist();
  extraDataRender();
  if (typeof devToast === 'function') devToast('已恢复附加数据默认值');
}

function extraDataSanitizeOverrides(raw) {
  const out = { songs: {}, segments: {} };
  ['songs', 'segments'].forEach(kind => {
    const src = raw && raw[kind];
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(key => {
      const record = src[key];
      if (!record || typeof record !== 'object') return;
      const next = { ...record };
      if ('recommendation' in record) next.recommendation = extraDataClampRecommendation(record.recommendation);
      if ('tags' in record) next.tags = extraDataNormalizeTags(record.tags, kind === 'segments');
      out[kind][key] = next;
    });
  });
  return out;
}

function extraDataApplyFullText(text) {
  const marker = text.indexOf('window.EXTRA_DATA');
  const start = marker >= 0 ? text.indexOf('{', marker) : -1;
  const end = text.lastIndexOf('};');
  if (start < 0 || end < start) throw new Error('没有找到 window.EXTRA_DATA 数据。');
  const parsed = JSON.parse(text.slice(start, end + 1));
  if (!parsed || typeof parsed !== 'object' || !parsed.songs || !parsed.segments) {
    throw new Error('附加数据文件格式不正确。');
  }
  extraDataOverrides = extraDataSanitizeOverrides(parsed);
  extraDataPersist();
  extraDataRender();
  if (typeof devToast === 'function') devToast('已导入附加数据到本地草稿，导出并替换文件后才会影响网站');
}

async function extraDataImportFullFile(file) {
  if (!file) return;
  try {
    extraDataApplyFullText(await file.text());
  } catch (err) {
    if (typeof devToast === 'function') devToast('导入失败：' + (err && err.message ? err.message : '文件无法读取'));
  }
}

function extraDataBuildPartialText() {
  const base = extraDataBase();
  const payload = { songs: {}, segments: {} };
  ['songs', 'segments'].forEach(kind => {
    const baseRecords = base[kind] || {};
    const localRecords = extraDataOverrides[kind] || {};
    Object.keys(localRecords).forEach(key => {
      if (!baseRecords[key]) return;
      const next = extraDataRecord(kind, key);
      const previous = {
        recommendation: extraDataClampRecommendation(baseRecords[key].recommendation),
        tags: extraDataNormalizeTags(baseRecords[key].tags, kind === 'segments')
      };
      const patch = {};
      if (next.recommendation !== previous.recommendation) patch.recommendation = next.recommendation;
      if (JSON.stringify(next.tags) !== JSON.stringify(previous.tags)) patch.tags = next.tags;
      if (Object.keys(patch).length) payload[kind][key] = patch;
    });
  });
  return 'DFC-DEV-EXTRA/1\n' + JSON.stringify(payload);
}

async function extraDataPartialExport() {
  const text = extraDataBuildPartialText();
  const ok = typeof devCopyText === 'function' ? await devCopyText(text) : false;
  if (typeof devToast === 'function') {
    devToast(ok ? '推荐度与标签的部分修改已复制到剪贴板' : '部分导出失败，请检查浏览器剪贴板权限');
  }
}

function extraDataApplyPartialText(text) {
  const lines = String(text || '').trim().split(/\r?\n/);
  if (lines[0] !== 'DFC-DEV-EXTRA/1') throw new Error('未识别的内容，请粘贴 DFC-DEV-EXTRA/1 开头的内容。');
  const payload = JSON.parse(lines.slice(1).join('\n'));
  const base = extraDataBase();
  let updated = 0;
  ['songs', 'segments'].forEach(kind => {
    const records = payload && payload[kind];
    if (!records || typeof records !== 'object') return;
    Object.keys(records).forEach(key => {
      if (!base[kind] || !base[kind][key]) return;
      const patch = {};
      if ('recommendation' in records[key]) patch.recommendation = extraDataClampRecommendation(records[key].recommendation);
      if ('tags' in records[key]) patch.tags = extraDataNormalizeTags(records[key].tags, kind === 'segments');
      if (!Object.keys(patch).length) return;
      extraDataSetOverride(kind, key, patch);
      updated++;
    });
  });
  if (!updated) throw new Error('没有可应用的推荐度或标签修改。');
  extraDataRender();
  return updated;
}

function extraDataOpenIo() {
  const modal = $('devExtraIoModal');
  if (modal) modal.hidden = false;
}

function extraDataCloseIo() {
  const modal = $('devExtraIoModal');
  if (modal) modal.hidden = true;
}

function extraDataOpenPartialModal() {
  const modal = $('devExtraPartialModal');
  if (!modal) return;
  $('devExtraPartialError').textContent = '';
  $('devExtraPartialError').classList.remove('visible');
  $('devExtraPartialTextarea').value = '';
  modal.hidden = false;
  setTimeout(() => $('devExtraPartialTextarea').focus(), 30);
}

function extraDataClosePartialModal() {
  const modal = $('devExtraPartialModal');
  if (modal) modal.hidden = true;
}

function extraDataConfirmPartial() {
  try {
    const count = extraDataApplyPartialText($('devExtraPartialTextarea').value);
    extraDataClosePartialModal();
    extraDataCloseIo();
    if (typeof devToast === 'function') devToast(`已导入 ${count} 条附加数据修改到本地草稿`);
  } catch (err) {
    const error = $('devExtraPartialError');
    error.textContent = err && err.message ? err.message : '导入失败，请检查文本。';
    error.classList.add('visible');
  }
}

function extraDataBindEvents() {
  const list = $('devExtraListRoot');
  if (list) {
    list.addEventListener('click', event => {
      const btn = event.target.closest('[data-extra-edit]');
      if (!btn) return;
      const row = btn.closest('[data-extra-key]');
      if (!row) return;
      const item = extraDataFindItem(extraDataTab, row.dataset.extraKey);
      if (item) extraDataOpenEdit(item, extraDataTab);
    });
  }

  document.querySelectorAll('[data-extra-tab]').forEach(btn => {
    btn.addEventListener('click', () => extraDataSetTab(btn.dataset.extraTab));
  });

  const search = $('devExtraSearch');
  if (search) {
    search.addEventListener('input', () => {
      extraDataSearch = search.value;
      extraDataRender();
    });
  }

  const sortBtn = $('devExtraSortBtn');
  if (sortBtn) sortBtn.addEventListener('click', extraDataOpenSort);

  const ioBtn = $('devExtraDataIoBtn');
  if (ioBtn) ioBtn.addEventListener('click', extraDataOpenIo);
  const ioClose = $('devExtraIoClose');
  if (ioClose) ioClose.addEventListener('click', extraDataCloseIo);
  const ioModal = $('devExtraIoModal');
  if (ioModal) {
    ioModal.addEventListener('click', event => {
      if (event.target === ioModal) extraDataCloseIo();
    });
  }

  document.querySelectorAll('[data-extra-io]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.extraIo;
      if (action === 'full-export') extraDataDownload();
      else if (action === 'full-import') $('devExtraFullImportInput').click();
      else if (action === 'partial-export') extraDataPartialExport();
      else if (action === 'partial-import') extraDataOpenPartialModal();
    });
  });

  const fullInput = $('devExtraFullImportInput');
  if (fullInput) {
    fullInput.addEventListener('change', () => {
      const file = fullInput.files && fullInput.files[0];
      fullInput.value = '';
      extraDataImportFullFile(file);
    });
  }

  const partialClose = $('devExtraPartialClose');
  if (partialClose) partialClose.addEventListener('click', extraDataClosePartialModal);
  const partialCancel = $('devExtraPartialCancel');
  if (partialCancel) partialCancel.addEventListener('click', extraDataClosePartialModal);
  const partialConfirm = $('devExtraPartialConfirm');
  if (partialConfirm) partialConfirm.addEventListener('click', extraDataConfirmPartial);
  const partialModal = $('devExtraPartialModal');
  if (partialModal) {
    partialModal.addEventListener('click', event => {
      if (event.target === partialModal) extraDataClosePartialModal();
    });
  }

  const editClose = $('devExtraEditClose');
  if (editClose) editClose.addEventListener('click', extraDataCloseEdit);
  const editCancel = $('devExtraEditCancel');
  if (editCancel) editCancel.addEventListener('click', extraDataCloseEdit);
  const editSave = $('devExtraEditSave');
  if (editSave) editSave.addEventListener('click', extraDataSaveEdit);
  const editModal = $('devExtraEditModal');
  if (editModal) {
    editModal.addEventListener('click', event => {
      if (event.target === editModal) extraDataCloseEdit();
    });
  }
  extraDataBindEditTags();

  const resetBtn = $('devExtraResetBtn');
  if (resetBtn) resetBtn.addEventListener('click', extraDataReset);
  const backBtn = $('devExtraBack');
  if (backBtn) backBtn.addEventListener('click', () => devShowScreen('menu'));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const edit = $('devExtraEditModal');
    if (edit && !edit.hidden) {
      extraDataCloseEdit();
      return;
    }
    if (partialModal && !partialModal.hidden) {
      extraDataClosePartialModal();
      return;
    }
    const io = $('devExtraIoModal');
    if (io && !io.hidden) extraDataCloseIo();
  });
}

function extraDataInit() {
  if (!extraDataInitialized) {
    extraDataInitialized = true;
    extraDataBindEvents();
  }
  extraDataRender();
}

extraDataLoad();
