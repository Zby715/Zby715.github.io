# Baoyue Zhang — 个人学术主页

以 al-folio 1.x 为基础，使用Tamil MN 字体与 al-folio 论文缩略图排版，配合紫色学术链接、彩色刊会标签和引用徽章。目标网址为 https://zby715.github.io/。

## 日常更新

- `_pages/about.md`：原有个人介绍正文。
- `_data/projects.yml`：首页完整项目数据与获奖信息。
- `_pages/research.md`：原有项目说明、获奖信息和研究经历。
- `_pages/biography.md`：完整保留旧首页正文，访问路径 `/biography/`。
- `_pages/cv.md`：教育与研究经历。
- `_bibliography/papers.bib`：论文数据；首页与 Publications 页面共用。
- `_layouts/profile.liquid`：首页结构和教育信息。
- `_data/featured_research.yml`：SpikePhys 与 FocalEvents 的项目入口、作者及缩略图。
- `spikephys/`、`focalevents/`：两个独立静态项目页，编辑各目录的 `index.html`；交互在 `app.js`，样式在 CSS 文件中。
- `assets/css/academic.css`：配色、字体、间距与手机布局。
- `assets/img/profile.png`：保留的个人照片。

论文来自 Google Scholar 的 4 条记录，并通过原文核对。预印本与正式会议论文分别标明。来源和模板版权见 `CREDITS.md` 和 `LICENSE`。

## 本地运行

使用 Ruby 3.3.9 或兼容版本：

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

打开 http://127.0.0.1:4000/。生产构建使用 `bundle exec jekyll build`，结果位于 `_site/`。

## GitHub Pages

仓库的 Pages 构建来源应设置为 **GitHub Actions**。提交到 `master` 或 `main` 后，`.github/workflows/pages.yml` 构建并发布到原网址。`_config.yml` 已设置正确的 `url` 和空 `baseurl`。

## 模板维护

`al_folio_core` 固定为 1.0.15。保留原 MIT 许可证。三个有意定制的模板文件为 `_includes/head.liquid`、`_includes/header.liquid` 与 `_layouts/bib.liquid`；升级模板后运行：

```sh
bundle exec al-folio upgrade audit --no-fail
bundle exec al-folio upgrade overrides audit
```

不要把本地依赖目录、`.bundle/` 或 `node_modules/` 提交到仓库。

## 字体与引用徽章

优先使用设备已安装的 Tamil MN；未安装时回退到 Times New Roman / 宋体。个人主页源码不包含 Tamil MN 字体文件。两个独立项目页自托管 Inter，许可证位于各自 `assets/Inter-LICENSE.txt`。

Scholar 引用数为 2026-12-02 核对的快照：SpikeReveal 18 次、SpikeMM 2 次；其余条目只显示 Scholar 链接，不填造引用数。更新 `_bibliography/papers.bib` 中的 `citation_count` 时，同步更新 `_layouts/bib.liquid` 中的核对日期。

## 项目页素材

SpikePhys 与 FocalEvents 只提交网页、裁剪的研究配图及字体。原始稿件 PDF 留在本机；项目页和首页入口不展示投稿去向、审稿状态或 PDF 下载。两页按要求只展示北京大学，并标注 Zhaofei Yu 为通讯作者。
