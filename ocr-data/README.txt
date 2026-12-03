DFC Rating 截图识别语言模型
============================

本目录存放 Tesseract.js 使用的 tessdata_fast 轻量模型，随网站一起部署。

文件：
- chi_sim.traineddata  简体中文模型，约 2.47MB
- eng.traineddata      英文模型，约 4.11MB

来源：
- https://github.com/tesseract-ocr/tessdata_fast
- 使用 4.0.0 版本

前端在 app/screenshot-ocr.js 中设置：
- langPath: ./ocr-data/
- gzip: false

这样首次识别只需加载约 6.6MB 本地模型，不再从境外语言包 CDN 拉取约 31MB 数据。
