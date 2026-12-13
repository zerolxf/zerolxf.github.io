# zerolxf 的知识库

[知识库](https://zerolxf.github.io/) · [旧博客](https://zerolxf.github.io/blog/)

## 发布一篇笔记

1. 复制 [Markdown 模板](_templates/note.md)，在 [\_notes](_notes/) 下新建文件，例如 `attention.md`。文件名建议用小写英文和短横线，发布后保留文件名即可保持链接不变。
2. 更新标题、发布日期和摘要，选择主题，替换正文。可选字段 `source` 用于论文或参考文章的完整网址。保留 `math: true` 时可用 MathJax 渲染公式。行内公式用两个美元符号包住，独立公式把两端的双美元符号分别放在单独一行。
3. 提交到 `master`。GitHub Pages 通过 Jekyll 生成文章页，更新目录、主题和搜索。上例的网址是 `https://zerolxf.github.io/notes/attention/`。

主题可以是论文精读、工程实践、算法题解、随笔，也可以自定义。搜索覆盖标题、摘要、主题、日期和关键词。图片可放进 `assets/notes/文章名/`，在正文中使用以斜杠开头的站内路径。

仓库公开，提交记录也公开。未公开的草稿和未经授权的论文 PDF 请保存在仓库外。

## 维护

- `_layouts/` 和 `assets/kb/` 定义知识库的版式和交互。模板文件本身不会生成文章页。
- `_data/archive.yml` 只保存旧文目录和原始链接。旧博客首页位于 `blog/index.html`，保留旧文章、分类、标签、分页和搜索的原始地址。
- 旧 Hexo 的整站部署可能覆盖新首页和笔记。更新知识库只需提交相应的 Markdown 文件。
- 本地可用 Jekyll 3.10 和 kramdown-parser-gfm，执行 `jekyll serve --safe`。构建后运行 `python3 scripts/check.py _site` 核对笔记目录和旧博客链接。
