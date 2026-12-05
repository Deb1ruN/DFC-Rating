// 附加数据：推荐度等与谱面文件无关的数据
// 基础数据来自 data/data-extra.js；开发者页面的修改保存在 localStorage 覆盖层。
const EXTRA_DATA_STORAGE_KEY = 'dfc_rating_extra_data_v1';

const EXTRA_RECOMMENDATION_META = {
  1: { label: '很低' },
  2: { label: '低' },
  3: { label: '合适' },
  4: { label: '高' },
  5: { label: '很高' }
};

let extraDataOverrides = { songs: {}, segments: {} };
let extraDataInitialized = false;
let extraDataTab = 'songs';
let extraDataSearch = '';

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

function extraDataRecord(kind, key) {
  const base = extraDataBase()[kind] || {};
  const local = extraDataOverrides[kind] || {};
  const merged = { ...(base[key] || {}), ...(local[key] || {}) };
  if (!Number.isFinite(Number(merged.recommendation))) merged.recommendation = 3;
  return merged;
}

function extraDataDefaultRecommendation() {
  const field = extraDataBase().fields && extraDataBase().fields.recommendation;
  const n = field && Number(field.default);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 3;
}

function extraDataClampRecommendation(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return extraDataDefaultRecommendation();
  return Math.min(5, Math.max(1, Math.round(n)));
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

function extraDataRecommendationMeta(value) {
  const n = extraDataClampRecommendation(value);
  const meta = EXTRA_RECOMMENDATION_META[n];
  return {
    value: n,
    label: meta.label,
    stars: '⭐'.repeat(n),
    className: 'rec-' + n
  };
}

function recommendationBadgeHtml(item, isSegment) {
  const meta = extraDataRecommendationMeta(getExtraRecommendation(item, isSegment));
  return `<span class="rec-badge ${meta.className}" title="推荐度：${meta.label}">${meta.stars} ${meta.label}</span>`;
}

function extraDataLoad() {
  try {
    const raw = localStorage.getItem(EXTRA_DATA_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    extraDataOverrides = {
      songs: parsed && parsed.songs && typeof parsed.songs === 'object' ? parsed.songs : {},
      segments: parsed && parsed.segments && typeof parsed.segments === 'object' ? parsed.segments : {}
    };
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

function extraDataSetRecommendation(item, value, isSegment) {
  const key = isSegment ? extraSegmentKey(item) : extraSongKey(item);
  const kind = isSegment ? 'segments' : 'songs';
  const next = extraDataClampRecommendation(value);
  if (!extraDataOverrides[kind]) extraDataOverrides[kind] = {};
  extraDataOverrides[kind][key] = {
    ...(extraDataOverrides[kind][key] || {}),
    recommendation: next
  };
  extraDataPersist();
  return next;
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

function extraDataFilteredItems(kind) {
  const q = extraDataSearch.trim().toLowerCase();
  const items = extraDataItems(kind);
  if (!q) return items;
  return items.filter(item => {
    const haystack = [
      item.name,
      item.charter,
      item.chartId == null ? '' : item.chartId,
      kind === 'segments' ? item.difficulty : item.constant
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });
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

  list.innerHTML = items.map((item, index) => {
    const kind = extraDataTab;
    const rec = getExtraEditorRecommendation(item, kind === 'segments');
    const meta = extraDataRecommendationMeta(rec);
    const subtitle = kind === 'segments'
      ? `难度 ${item.difficulty == null ? '—' : item.difficulty} · 谱师 ${escapeHtml(item.charter || '—')}`
      : `定数 ${item.constant} · Phira ID ${item.chartId == null ? '—' : escapeHtml(String(item.chartId))}`;
    const key = extraDataItemKey(item, kind);
    const options = [1, 2, 3, 4, 5].map(v => {
      const m = extraDataRecommendationMeta(v);
      return `<option value="${v}"${v === rec ? ' selected' : ''}>${v} · ${m.label}</option>`;
    }).join('');
    return `
      <div class="dev-item extra-data-item" data-extra-key="${escapeHtml(key)}" data-extra-index="${index}">
        <div class="dev-item-main">
          <div class="dev-item-title">
            <span class="dev-item-name">${escapeHtml(item.name || '—')}</span>
            <span class="dev-badge">${kind === 'segments' ? '段位' : '单曲'}</span>
          </div>
          <div class="dev-item-meta">${subtitle}</div>
        </div>
        <div class="extra-data-control">
          <span class="rec-badge ${meta.className}">${meta.stars} ${meta.label}</span>
          <label class="extra-data-select-label">
            <span>推荐度</span>
            <select class="extra-data-select" data-extra-rec>${options}</select>
          </label>
        </div>
      </div>`;
  }).join('');
}

function extraDataSetTab(tab) {
  extraDataTab = tab === 'segments' ? 'segments' : 'songs';
  extraDataRender();
}

function extraDataBuildExportText() {
  const base = extraDataBase();
  const out = {
    version: base.version || 1,
    fields: base.fields || {
      recommendation: { label: '推荐度', type: 'integer', min: 1, max: 5, default: 3 }
    },
    songs: {},
    segments: {}
  };
  SONG_DATA.forEach(song => {
    const key = extraSongKey(song);
    out.songs[key] = extraDataRecord('songs', key);
  });
  SEG_DATA.forEach(seg => {
    const key = extraSegmentKey(seg);
    out.segments[key] = extraDataRecord('segments', key);
  });
  return `// data/data-extra.js\n// 谱面附加数据：与谱面文件本身无关、但需要在网站中展示/编辑的数据。\n// 当前字段：recommendation（推荐度，1~5，默认 3）。\n// 键名规则：\n//   单曲：song:<规范化曲名>|<定数>\n//   段位：seg:<规范化段位名>|<规范化谱师>|<难度>\n// 键名刻意不包含 Phira ID，因此谱面上架/下架不会丢失附加数据。\n// 以后新增字段时，直接给条目增加属性，并在 fields 中登记即可。\nwindow.EXTRA_DATA = ${JSON.stringify(out, null, 2)};\n`;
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
      out[kind][key] = {
        ...record,
        recommendation: extraDataClampRecommendation(record.recommendation)
      };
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
      const next = localRecords[key];
      if (Number(next.recommendation) !== Number(baseRecords[key].recommendation)) {
        payload[kind][key] = { recommendation: extraDataClampRecommendation(next.recommendation) };
      }
    });
  });
  return 'DFC-DEV-EXTRA/1\n' + JSON.stringify(payload);
}

async function extraDataPartialExport() {
  const text = extraDataBuildPartialText();
  const ok = typeof devCopyText === 'function' ? await devCopyText(text) : false;
  if (typeof devToast === 'function') {
    devToast(ok ? '推荐度部分修改已复制到剪贴板' : '推荐度部分导出失败，请检查浏览器剪贴板权限');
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
      const recommendation = extraDataClampRecommendation(records[key] && records[key].recommendation);
      if (!extraDataOverrides[kind]) extraDataOverrides[kind] = {};
      extraDataOverrides[kind][key] = { ...(extraDataOverrides[kind][key] || {}), recommendation };
      updated++;
    });
  });
  if (!updated) throw new Error('没有可应用的推荐度修改。');
  extraDataPersist();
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
    if (typeof devToast === 'function') devToast(`已导入 ${count} 条推荐度到本地草稿`);
  } catch (err) {
    const error = $('devExtraPartialError');
    error.textContent = err && err.message ? err.message : '导入失败，请检查文本。';
    error.classList.add('visible');
  }
}

function extraDataBindEvents() {
  const list = $('devExtraListRoot');
  if (list) {
    list.addEventListener('change', event => {
      const select = event.target.closest('[data-extra-rec]');
      if (!select) return;
      const row = select.closest('[data-extra-key]');
      if (!row) return;
      const index = parseInt(row.dataset.extraIndex, 10);
      const items = extraDataFilteredItems(extraDataTab);
      const item = items[index];
      if (!item) return;
      const value = extraDataSetRecommendation(item, select.value, extraDataTab === 'segments');
      const badge = row.querySelector('.rec-badge');
      const meta = extraDataRecommendationMeta(value);
      if (badge) {
        badge.className = 'rec-badge ' + meta.className;
        badge.textContent = meta.stars + ' ' + meta.label;
      }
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

  const resetBtn = $('devExtraResetBtn');
  if (resetBtn) resetBtn.addEventListener('click', extraDataReset);
  const backBtn = $('devExtraBack');
  if (backBtn) backBtn.addEventListener('click', () => devShowScreen('menu'));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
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
