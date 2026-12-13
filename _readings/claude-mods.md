---
title: 在 Claude Code 里做一个能看见上下文用量的小插件
description: 每轮结束后，能不能在输入框上方看到上下文还剩多少？Addy 用一个天气提示条展示了会话内的小程序如何把隐藏状态变成可读的界面。
topic: 工具与技能
author: Addy Osmani
date: '2026-10-28'
source_title: Getting started with Claude Code Mods
source: https://x.com/addyosmani/status/2115326629488824753
editions:
- label: Claude 开发者博客
  title: Getting started with Claude Code mods
  url: https://claude.dev/blog/getting-started-with-claude-code-mods/
---

## 先分清事件和状态
原文中的 Mod 是在会话里运行的 JavaScript 或 TypeScript 代码。提交提示、调用工具、一轮结束都会发生事件。事件经过一系列钩子，插件可以观察结果，也可以改写后续收到的输入，或直接处理这次请求。三种做法能影响的范围逐步增大。

天气条只需要观察。一轮结束时读取用量，用百分比说明当前占比，用天气图标提示区间。程序在会话里保持状态，因此可以记住上一轮读数，让人看见刚才读入几个文件究竟消耗了多少空间。调整阈值后立刻观察变化，比事先想象哪种提醒最合适更有用。

## 另外两个例子为何更复杂
Blast Radius 想在执行前解释命令可能影响什么，显示时机就必须提前。Replay Theater 关注刚刚发生了哪些修改，需要留下足以回看变化的记录。三个工具分别回答当前状态、下一步影响和过去变化，所需的数据与保留时间也不同。

作者特别提醒，插件会以本机权限运行。安装他人代码前应当确认来源，检查它读取和保存了什么，尤其留意是否会把会话内容传到外部。

## 实践推演 · 只显示每轮改动的文件数
先用临时项目试验。在每轮开始时记住状态，结束时比较变动文件，按路径去重，只显示数量和是否包含测试文件。让同一文件连续修改三次，再让下一轮只读文件。预期分别显示一和零。这样能在不保存正文的前提下，验证统计是否真的按轮计算。
