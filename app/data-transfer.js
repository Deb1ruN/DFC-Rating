// app/data-transfer.js
// 玩家页：全部单曲 / 段位 ACC 的导出与导入。
// 与主页面共用 inputs / segmentAccs / calculate，不涉及谱面数据本身。

const DATA_TRANSFER_FORMAT = 'DFC-RATING-DATA';
const DATA_TRANSFER_VERSION = 1;

function dataTransferSetStatus(text, type) {
  if (!dataTransferStatus) return;
  dataTransferStatus.textContent = text || '';
  dataTransferStatus.classList.toggle('is-error', type === 'error');
  dataTransferStatus.classList.toggle('is-success', type === 'success');
}

function openDataTransfer() {
  if (!dataTransferModal) return;
  dataTransferSetStatus('');
  dataTransferModal.hidden = false;
  document.body.classList.add('modal-open');
  if (dataExportCard) dataExportCard.focus();
}

function closeDataTransfer() {
  if (!dataTransferModal) return;
  dataTransferModal.hidden = true;
  document.body.classList.remove('modal-open');
}

function transferSongAcc(song, index) {
  if (!song || !inputs[index]) return null;
  const raw = inputs[index].value.trim();
  if (raw === '') return null;
  const n = parseFloat(raw);
  return (Number.isFinite(n) && n >= 0 && n <= 100) ? n : null;
}

function buildDataTransferPayload() {
  const songs = SONG_DATA.map((song, index) => ({
    id: song.internalId,
    name: song.name,
    constant: song.constant,
    chartId: song.chartId == null ? null : song.chartId,
    acc: transferSongAcc(song, index)
  }));
  const segments = SEG_DATA.map(seg => ({
    id: seg.internalId,
    name: seg.name,
    charter: seg.charter || '',
    difficulty: seg.difficulty,
    chartId: seg.chartId == null ? null : seg.chartId,
    acc: getSegmentAcc(seg)
  }));
  const playedSongs = songs.filter(item => item.acc !== null).length;
  const playedSegments = segments.filter(item => item.acc !== null).length;
  return {
    format: DATA_TRANSFER_FORMAT,
    version: DATA_TRANSFER_VERSION,
    appVersion: typeof VERSION === 'string' ? VERSION : '',
    exportedAt: new Date().toISOString(),
    player: {
      id: playerId || '',
      name: playerName || ''
    },
    counts: {
      songs: songs.length,
      segments: segments.length,
      playedSongs,
      playedSegments
    },
    songs,
    segments
  };
}

function exportAllScores() {
  const payload = buildDataTransferPayload();
  if (payload.counts.playedSongs + payload.counts.playedSegments === 0) {
    dataTransferSetStatus('当前还没有可导出的成绩，请先输入 ACC 或查询成绩。', 'error');
    return;
  }
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateStr = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.download = `dfc-rating-data-${dateStr}.json`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  dataTransferSetStatus(
    `已导出 ${payload.counts.playedSongs} 首单曲、${payload.counts.playedSegments} 个段位的成绩。`,
    'success'
  );
}

function normalizeTransferName(value) {
  return (typeof normalizeSongStorageName === 'function')
    ? normalizeSongStorageName(value)
    : String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function findSongForTransfer(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const id = String(entry.id || entry.internalId || '');
  if (id) {
    const exact = SONG_DATA.find(song => song.internalId === id);
    if (exact) return exact;
  }
  const chartId = entry.chartId;
  if (chartId !== undefined && chartId !== null && String(chartId).trim() !== '') {
    const byChart = SONG_DATA.filter(song => song.chartId != null && String(song.chartId) === String(chartId));
    if (byChart.length === 1) return byChart[0];
  }
  const name = normalizeTransferName(entry.name);
  const constant = Number(entry.constant);
  if (!name) return null;
  const candidates = SONG_DATA.filter(song =>
    normalizeTransferName(song.name) === name &&
    (!Number.isFinite(constant) || Math.abs(Number(song.constant) - constant) < 1e-9)
  );
  return candidates.length === 1 ? candidates[0] : null;
}

function findSegmentForTransfer(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const id = String(entry.id || entry.internalId || '');
  if (id) {
    const exact = SEG_DATA.find(seg => seg.internalId === id);
    if (exact) return exact;
  }
  const chartId = entry.chartId;
  if (chartId !== undefined && chartId !== null && String(chartId).trim() !== '') {
    const byChart = SEG_DATA.filter(seg => seg.chartId != null && String(seg.chartId) === String(chartId));
    if (byChart.length === 1) return byChart[0];
  }
  const name = normalizeTransferName(entry.name);
  const charter = normalizeTransferName(entry.charter);
  const difficulty = Number(entry.difficulty);
  if (!name) return null;
  const candidates = SEG_DATA.filter(seg => {
    if (normalizeTransferName(seg.name) !== name) return false;
    if (charter && normalizeTransferName(seg.charter) !== charter) return false;
    return !Number.isFinite(difficulty) || Math.abs(Number(seg.difficulty) - difficulty) < 1e-9;
  });
  return candidates.length === 1 ? candidates[0] : null;
}

function applyImportedScores(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('文件内容不是有效的 JSON 对象。');
  }
  const entries = Array.isArray(payload.songs) || Array.isArray(payload.segments)
    ? payload
    : (Array.isArray(payload.charts) ? { songs: payload.charts, segments: [] } : null);
  if (!entries) throw new Error('文件中没有 songs / segments 成绩列表。');

  let updatedSongs = 0;
  let updatedSegments = 0;
  let keptHigher = 0;
  let skipped = 0;
  let missing = 0;

  (entries.songs || []).forEach(entry => {
    if (!entry || typeof entry !== 'object') return;
    if (entry.acc === null || entry.acc === undefined || entry.acc === '') return;
    const acc = Number(entry.acc);
    if (!Number.isFinite(acc) || acc < 0 || acc > 100) { skipped++; return; }
    const song = findSongForTransfer(entry);
    if (!song) { missing++; return; }
    const index = SONG_DATA.indexOf(song);
    if (index < 0 || !inputs[index]) { missing++; return; }
    const existingRaw = inputs[index].value.trim();
    const existing = existingRaw === '' ? null : parseFloat(existingRaw);
    if (Number.isFinite(existing) && existing > acc) { keptHigher++; return; }
    if (Number.isFinite(existing) && existing === acc) { skipped++; return; }
    inputs[index].value = acc.toFixed(2);
    updatedSongs++;
  });

  (entries.segments || []).forEach(entry => {
    if (!entry || typeof entry !== 'object') return;
    if (entry.acc === null || entry.acc === undefined || entry.acc === '') return;
    const acc = Number(entry.acc);
    if (!Number.isFinite(acc) || acc < 0 || acc > 100) { skipped++; return; }
    const seg = findSegmentForTransfer(entry);
    if (!seg) { missing++; return; }
    const existing = getSegmentAcc(seg);
    if (existing !== null && existing > acc) { keptHigher++; return; }
    if (existing !== null && existing === acc) { skipped++; return; }
    segmentAccs[seg.internalId] = acc.toFixed(2);
    updatedSegments++;
  });

  calculate();
  saveToLocalStorage();
  return { updatedSongs, updatedSegments, keptHigher, skipped, missing };
}

async function importScoresFile(file) {
  if (!file) return;
  try {
    dataTransferSetStatus('正在读取文件…');
    const text = await file.text();
    let payload;
    try {
      payload = JSON.parse(text);
    } catch (e) {
      throw new Error('文件不是有效的 JSON，请选择本网站导出的成绩文件。');
    }
    if (payload.format && payload.format !== DATA_TRANSFER_FORMAT) {
      throw new Error('无法识别的文件格式，请选择 DFC Rating 导出的成绩文件。');
    }
    const result = applyImportedScores(payload);
    const parts = [];
    if (result.updatedSongs || result.updatedSegments) {
      parts.push(`更新 ${result.updatedSongs} 首单曲、${result.updatedSegments} 个段位`);
    } else {
      parts.push('没有需要更新的成绩');
    }
    if (result.keptHigher) parts.push(`保留 ${result.keptHigher} 条更高成绩`);
    if (result.skipped) parts.push(`跳过 ${result.skipped} 条相同/无效数据`);
    if (result.missing) parts.push(`${result.missing} 条未匹配到当前谱面`);
    dataTransferSetStatus('导入完成：' + parts.join('；') + '。', 'success');
  } catch (e) {
    dataTransferSetStatus(e && e.message ? e.message : '导入失败，请检查文件。', 'error');
  }
}

if (playerDataTransferBtn) playerDataTransferBtn.addEventListener('click', openDataTransfer);
if (dataTransferClose) dataTransferClose.addEventListener('click', closeDataTransfer);
if (dataTransferModal) {
  dataTransferModal.addEventListener('click', (e) => {
    if (e.target === dataTransferModal) closeDataTransfer();
  });
}
if (dataExportCard) dataExportCard.addEventListener('click', exportAllScores);
if (dataImportCard) {
  dataImportCard.addEventListener('click', () => {
    if (dataImportFile) dataImportFile.click();
  });
}
if (dataImportFile) {
  dataImportFile.addEventListener('change', async () => {
    const file = dataImportFile.files && dataImportFile.files[0];
    dataImportFile.value = '';
    if (file) await importScoresFile(file);
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dataTransferModal && !dataTransferModal.hidden) {
    closeDataTransfer();
  }
});
