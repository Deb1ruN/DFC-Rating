DFC Rating 本地 OCR 引擎
=========================

本目录内置 Tesseract.js 5.1.1 与 tesseract.js-core 5.1.0，避免从 jsDelivr
加载核心脚本失败时导致成绩截图识别不可用。

文件：
- tesseract.min.js                         Tesseract.js 主库，约 0.07MB
- worker.min.js                            Web Worker，约 0.12MB
- tesseract-core-simd-lstm.wasm.js         支持 SIMD 的 LSTM 核心，约 3.9MB
- tesseract-core-lstm.wasm.js              不支持 SIMD 时的回退核心，约 3.9MB
- TESSERACT-CORE-LICENSE.txt               核心许可证

来源：
- https://www.npmjs.com/package/tesseract.js/v/5.1.1
- https://www.npmjs.com/package/tesseract.js-core/v/5.1.0

运行时只会加载其中一个核心文件，具体由浏览器的 WebAssembly SIMD 支持决定。
语言模型位于 ../ocr-data/。
