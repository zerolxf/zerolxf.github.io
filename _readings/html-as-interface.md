---
title: 为什么 HTML 能让人重新参与 Agent 的工作
description: 当报告长到没人愿意读，问题可能出在交付形式。HTML 能把一份只供阅读的回答变成可以比较、筛选和反馈的工作台。
topic: 工具与技能
author: Thariq Shihipar
date: '2026-05-09'
source_title: 'Using Claude Code: The Unreasonable Effectiveness of HTML'
source: https://x.com/trq212/status/2052809885763747935
editions:
- label: Claude 开发者博客
  title: 'Using Claude Code: The unreasonable effectiveness of HTML'
  url: https://claude.dev/blog/using-claude-code-the-unreasonable-effectiveness-of-html/
---

## 把线性阅读改成按问题取证
Thariq 发现自己很难认真读完上百行的方案，团队其他人更难。架构关系、两个方案的视觉差异、一次批量迁移的影响范围，本来就不适合全部挤进连续段落。浏览器能同时展示总览和细节，让人先发现异常，再展开证据。

文章展示了规格与规划、代码审查、原型、研究报告和定制编辑器等用法。一个特别有意思的实验，是让 Claude Code 在自己的项目目录里找出以往生成的 HTML，给这些产物分类，再做成可浏览的页面。助手能利用现成资料，免去了手工准备每张图的负担。

## 交互的最后一步是导出
如果人已经在页面里选了三条意见、拒绝两条、改了一个参数，再让他回到对话里逐字复述，就浪费了交互产生的结构化数据。原文推荐提供复制为 JSON 或复制为提示词的出口，让选择结果能直接进入下一轮。

## 实践推演 · 审查一篇模型评测
把每个结论做成可展开的一行，显示测试集、分母、原始表格位置和疑点。读者只筛出缺少基线的项目，勾选需要复核的行，导出带稳定编号的清单。正文仍保留 Markdown 便于长期维护。需要给同事分享时，先检查隐藏区域和内嵌数据，折叠起来的内容一样会随文件发出去。
