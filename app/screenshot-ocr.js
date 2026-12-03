// app/screenshot-ocr.js
// 成绩截图识别：裁切曲名 / ACC / 难度区域，使用 Tesseract.js OCR，
// 再用站内曲名 + 难度做模糊排序，确认后写回单曲 ACC。

const OCR_VENDOR_PATH = new URL('./ocr-vendor/', window.location.href).href;
const OCR_TESSERACT_SCRIPT = `${OCR_VENDOR_PATH}tesseract.min.js`;
const OCR_WORKER_PATH = `${OCR_VENDOR_PATH}worker.min.js`;
const OCR_CORE_PATH = OCR_VENDOR_PATH;
// 使用随站点部署的 tessdata_fast 轻量模型（约 6MB），避免首次识别时
// 从境外语言包 CDN 拉取 30MB 导致长时间卡住。
const OCR_LANG_PATH = new URL('./ocr-data/', window.location.href).href;
const OCR_MAX_FILE_SIZE = 20 * 1024 * 1024;

// 结算界面在 16:9 附近下大致固定的相对位置。区域取得略宽，兼容不同设备比例。
const OCR_REGIONS = {
  title: { x: 0.27, y: 0.02, w: 0.42, h: 0.14 },
  acc: { x: 0.30, y: 0.225, w: 0.30, h: 0.09 },
  diff: { x: 0.69, y: 0.01, w: 0.30, h: 0.13 }
};

let ocrScriptPromise = null;
let ocrWorkerPromise = null;
let ocrWorker = null;
let ocrScanToken = 0;
let ocrMatchingTimer = null;

function ocrSetStatus(text, type) {
  if (!ocrStatus) return;
  ocrStatus.textContent = text || '';
  ocrStatus.classList.toggle('is-error', type === 'error');
  ocrStatus.classList.toggle('is-success', type === 'success');
}

function ensureOcrScript() {
  if (window.Tesseract) return Promise.resolve();
  if (ocrScriptPromise) return ocrScriptPromise;
  ocrScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = OCR_TESSERACT_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      ocrScriptPromise = null;
      reject(new Error('OCR 引擎加载失败，请检查网络后重试。'));
    };
    document.head.appendChild(script);
  });
  return ocrScriptPromise;
}

function createOcrLoadTimeout(ms) {
  let timer = null;
  const promise = new Promise((resolve, reject) => {
    timer = setTimeout(() => {
      reject(new Error('OCR 模型加载超时，请刷新页面后重试。'));
    }, ms);
  });
  return {
    promise,
    cancel() {
      if (timer !== null) clearTimeout(timer);
    }
  };
}

async function getOcrWorker() {
  if (ocrWorker) return ocrWorker;
  if (ocrWorkerPromise) return ocrWorkerPromise;
  ocrWorkerPromise = (async () => {
    await ensureOcrScript();
    ocrSetStatus('正在加载本地 OCR 引擎与模型（首次约 10MB）…');
    const timeout = createOcrLoadTimeout(60000);
    try {
      const worker = await Promise.race([
        window.Tesseract.createWorker('chi_sim+eng', 1, {
          workerPath: OCR_WORKER_PATH,
          corePath: OCR_CORE_PATH,
          langPath: OCR_LANG_PATH,
          gzip: false,
          logger: (message) => {
            if (!message) return;
            if (message.status === 'loading language traineddata' || message.status === 'loading tesseract core') {
              const pct = Math.round((message.progress || 0) * 100);
              if (ocrModal && !ocrModal.hidden) {
                ocrSetStatus(`正在加载本地 OCR 模型… ${pct}%`);
              }
            }
          }
        }),
        timeout.promise
      ]);
      timeout.cancel();
      await worker.setParameters({
        preserve_interword_spaces: '1'
      });
      ocrWorker = worker;
      return worker;
    } catch (error) {
      timeout.cancel();
      throw error;
    }
  })().catch((error) => {
    ocrWorkerPromise = null;
    throw error;
  });
  return ocrWorkerPromise;
}

function openOcrModal() {
  if (!ocrModal) return;
  ocrModal.hidden = false;
  document.body.classList.add('modal-open');
  ocrSetStatus('选择截图后会自动识别曲名、ACC 与难度。');
  if (ocrCloseBtn) ocrCloseBtn.focus();
}

function closeOcrModal() {
  if (!ocrModal) return;
  ocrScanToken++;
  ocrModal.hidden = true;
  document.body.classList.remove('modal-open');
}

function loadImageForOcr(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('图片读取失败，请换一张截图。'));
    };
    image.src = url;
  });
}

function buildOcrCrop(image, region) {
  const sourceX = Math.max(0, Math.round(image.naturalWidth * region.x));
  const sourceY = Math.max(0, Math.round(image.naturalHeight * region.y));
  const sourceW = Math.max(1, Math.round(image.naturalWidth * region.w));
  const sourceH = Math.max(1, Math.round(image.naturalHeight * region.h));
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = sourceW * scale;
  canvas.height = sourceH * scale;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, sourceX, sourceY, sourceW, sourceH, 0, 0, canvas.width, canvas.height);

  // 结算界面的文字是白字、深色遮罩。反相 + 阈值后交给 OCR。
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const luminance = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    const value = luminance > 150 ? 0 : 255;
    data[i] = data[i + 1] = data[i + 2] = value;
    data[i + 3] = 255;
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

async function ocrCanvas(worker, canvas, whitelist) {
  await worker.setParameters({
    tessedit_pageseg_mode: '7',
    tessedit_char_whitelist: whitelist || ''
  });
  const result = await worker.recognize(canvas);
  return (result && result.data && result.data.text ? result.data.text : '').trim();
}

function cleanOcrTitle(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map(line => line.replace(/\s+/g, ' ').trim())
    .filter(line => /[\p{L}\p{N}]/u.test(line));
  if (!lines.length) return '';
  // 标题通常单独一行；若 OCR 混入两行，取最长的一行。
  const best = lines.sort((a, b) => b.length - a.length)[0];
  return best
    .replace(/^[|｜·•:;,.\-–—\s]+/, '')
    .replace(/[|｜·•:;,.\-–—\s]+$/, '')
    .trim();
}

function parseOcrAccuracy(text) {
  const normalized = String(text || '').replace(/,/g, '.');
  // 优先取带百分号的数字，避免把截图里的 ±23ms 误当成 ACC。
  const percentMatch = normalized.match(/(\d{1,3}(?:\.\d{1,3})?)\s*%/);
  const match = percentMatch || normalized.match(/(\d{1,3}(?:\.\d{1,3})?)/);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isFinite(value) && value >= 0 && value <= 100 ? value : null;
}

function parseOcrDifficulty(text) {
  const value = String(text || '');
  const match = value.match(/Lv\.?\s*([0-9]{1,2})/i) || value.match(/([0-9]{1,2})/);
  if (!match) return null;
  const number = Number(match[1]);
  return Number.isInteger(number) ? number : null;
}

function normalizeOcrText(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');
}

function ocrBigrams(text) {
  const chars = Array.from(text);
  const result = new Set();
  for (let i = 0; i < chars.length - 1; i++) result.add(chars[i] + chars[i + 1]);
  return result;
}

function ocrDice(a, b) {
  if (a === b) return 1;
  if (!a || !b) return 0;
  const aSet = ocrBigrams(a);
  const bSet = ocrBigrams(b);
  if (!aSet.size || !bSet.size) return 0;
  let overlap = 0;
  aSet.forEach(item => { if (bSet.has(item)) overlap++; });
  return (2 * overlap) / (aSet.size + bSet.size);
}

function ocrLevenshtein(a, b) {
  const left = Array.from(a);
  const right = Array.from(b);
  if (!left.length) return right.length;
  if (!right.length) return left.length;
  let prev = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) {
      current[j] = Math.min(
        current[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      );
    }
    prev = current;
  }
  return prev[right.length];
}

function ocrNameScore(input, candidate) {
  const a = normalizeOcrText(input);
  const b = normalizeOcrText(candidate);
  if (!a || !b) return 0;
  if (a === b) return 1;
  const contains = a.includes(b) || b.includes(a) ? 0.92 : 0;
  const dice = ocrDice(a, b);
  const maxLen = Math.max(a.length, b.length);
  const lev = maxLen ? 1 - ocrLevenshtein(a, b) / maxLen : 0;
  return Math.max(contains, dice * 0.65 + lev * 0.35);
}

function rankOcrSongs(title, difficulty) {
  const query = String(title || '').trim();
  if (!query) return [];
  const diffNumber = Number.isInteger(difficulty) ? difficulty : null;
  return SONG_DATA.map((song, index) => {
    const nameScore = ocrNameScore(query, song.name);
    const difficultyMatch = diffNumber != null
      && Number.isFinite(Number(song.constant))
      && Math.floor(Number(song.constant)) === diffNumber;
    return {
      song,
      index,
      nameScore,
      difficultyMatch,
      total: nameScore * 100 + (difficultyMatch ? 8 : 0)
    };
  })
    .filter(item => item.nameScore >= 0.08)
    .sort((a, b) => b.total - a.total || String(a.song.name).localeCompare(String(b.song.name), 'zh-Hans-CN'))
    .slice(0, 24);
}

function renderOcrMatches() {
  if (!ocrMatchList) return;
  const title = ocrSongInput ? ocrSongInput.value : '';
  const difficulty = ocrDiffValue && ocrDiffValue.textContent !== '—'
    ? Number(ocrDiffValue.textContent)
    : null;
  const matches = rankOcrSongs(title, difficulty);
  if (!String(title || '').trim()) {
    ocrMatchList.innerHTML = '<div class="ocr-empty">识别到曲名后会在这里显示匹配谱面，也可以手动修改曲名。</div>';
    return;
  }
  if (!matches.length) {
    ocrMatchList.innerHTML = '<div class="ocr-empty">没有找到匹配谱面，请修改曲名或换一张更清晰的截图。</div>';
    return;
  }
  const best = matches.reduce((current, item) => (
    !current || item.nameScore > current.nameScore ? item : current
  ), null);
  const bestIndex = best && best.nameScore > 0.9 ? best.index : -1;
  const bestPercent = best ? Math.round(best.nameScore * 100) : 0;
  ocrMatchList.innerHTML = matches.map(item => {
    const song = item.song;
    const chartId = song.chartId == null || song.chartId === '' ? '无 Phira ID' : String(song.chartId);
    const charter = song.charter || '—';
    const cover = artBoxHtml(song.chartId || '', song.coverKey || '');
    const isBest = item.index === bestIndex;
    return `
      <div class="ocr-match-card${isBest ? ' is-best-match' : ''}" data-ocr-index="${item.index}">
        <div class="ocr-match-cover">${cover}</div>
        <div class="ocr-match-main">
          <div class="ocr-match-name">${escapeHtml(String(song.name))}</div>
          <div class="ocr-match-meta">
            ${isBest ? `<span class="ocr-best-badge">最佳匹配 ${bestPercent}%</span>` : ''}
            <span class="ocr-match-const">定数 ${escapeHtml(String(song.constant))}</span>
            <span>Phira ID ${escapeHtml(chartId)}</span>
            <span>谱师 ${escapeHtml(String(charter))}</span>
          </div>
        </div>
        <button class="ocr-match-confirm" type="button" data-ocr-confirm="${item.index}">确认</button>
      </div>`;
  }).join('');

  ocrMatchList.querySelectorAll('.art-box').forEach(box => {
    if (typeof loadArtBox === 'function') loadArtBox(box);
  });
}

function scheduleOcrMatchRender() {
  clearTimeout(ocrMatchingTimer);
  ocrMatchingTimer = setTimeout(renderOcrMatches, 160);
}

function validOcrAccuracy(value) {
  const normalized = String(value || '').replace(/,/g, '.');
  if (!/^\d{1,3}(?:\.\d{0,3})?$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isFinite(number) && number >= 0 && number <= 100 ? number : null;
}

function confirmOcrSong(index) {
  const song = SONG_DATA[index];
  if (!song) return;
  const acc = validOcrAccuracy(ocrAccInput ? ocrAccInput.value : '');
  if (acc === null) {
    ocrSetStatus('ACC 必须是 0–100 之间的数字。', 'error');
    return;
  }
  const input = inputs[index];
  if (!input) {
    ocrSetStatus('没有找到对应的 ACC 输入框。', 'error');
    return;
  }
  input.value = acc.toFixed(2);
  calculate();
  saveToLocalStorage();
  closeOcrModal();
}

async function scanScreenshot(file) {
  if (!file) return;
  if (file.size > OCR_MAX_FILE_SIZE) {
    ocrSetStatus('图片过大，请选择 20MB 以内的截图。', 'error');
    return;
  }
  const token = ++ocrScanToken;
  openOcrModal();
  ocrSongInput.value = '';
  ocrAccInput.value = '';
  ocrDiffValue.textContent = '—';
  ocrMatchList.innerHTML = '';
  ocrSetStatus('正在读取图片…');
  try {
    const image = await loadImageForOcr(file);
    if (token !== ocrScanToken) return;
    const worker = await getOcrWorker();
    if (token !== ocrScanToken) return;

    ocrSetStatus('正在识别难度…');
    const diffText = await ocrCanvas(worker, buildOcrCrop(image, OCR_REGIONS.diff), '');
    if (token !== ocrScanToken) return;
    const difficulty = parseOcrDifficulty(diffText);

    ocrSetStatus('正在识别曲名…');
    const titleText = await ocrCanvas(worker, buildOcrCrop(image, OCR_REGIONS.title), '');
    if (token !== ocrScanToken) return;
    const title = cleanOcrTitle(titleText);

    ocrSetStatus('正在识别 ACC…');
    const accText = await ocrCanvas(worker, buildOcrCrop(image, OCR_REGIONS.acc), '0123456789.%');
    if (token !== ocrScanToken) return;
    const acc = parseOcrAccuracy(accText);

    ocrSongInput.value = title;
    ocrAccInput.value = acc === null ? '' : acc.toFixed(2);
    ocrDiffValue.textContent = difficulty === null ? '—' : String(difficulty);
    renderOcrMatches();
    if (title || acc !== null) {
      ocrSetStatus('识别完成，请从下方选择对应谱面；可修改曲名和 ACC。', 'success');
    } else {
      ocrSetStatus('没有识别出有效内容，请手动填写曲名和 ACC，或换一张截图。', 'error');
    }
  } catch (error) {
    console.warn('成绩截图识别失败:', error);
    if (token === ocrScanToken) {
      ocrSetStatus(error && error.message ? error.message : '识别失败，请换一张截图。', 'error');
    }
  }
}

if (ocrRecognizeBtn && ocrFileInput) {
  ocrRecognizeBtn.addEventListener('click', () => ocrFileInput.click());
  ocrFileInput.addEventListener('change', () => {
    const file = ocrFileInput.files && ocrFileInput.files[0];
    ocrFileInput.value = '';
    if (file) scanScreenshot(file);
  });
}

if (ocrCloseBtn) ocrCloseBtn.addEventListener('click', closeOcrModal);
if (ocrModal) {
  ocrModal.addEventListener('click', (event) => {
    if (event.target === ocrModal) closeOcrModal();
  });
}
if (ocrSongInput) ocrSongInput.addEventListener('input', scheduleOcrMatchRender);
if (ocrMatchList) {
  ocrMatchList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-ocr-confirm]');
    if (!button) return;
    confirmOcrSong(Number(button.dataset.ocrConfirm));
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && ocrModal && !ocrModal.hidden) {
    closeOcrModal();
  }
});
