---
title: 让 Agent 临时编排工作流，怎样避免只做完一半
description: 对有明确清单的任务，可以把遍历、计数和重试交给程序，把每项需要判断的部分留给模型。
topic: 长任务与工作流
author: Thariq Shihipar
date: '2026-06-03'
source_title: 'A harness for every task: dynamic workflows in Claude Code'
source: https://x.com/trq212/status/2061907337154367865
coauthors: Sid Bidasaria
editions:
- label: Claude 开发者博客
  title: 'A harness for every task: dynamic workflows in Claude Code'
  url: https://claude.dev/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code/
---

## 长对话为什么会漏项
Thariq 和 Sid Bidasaria 举了一个典型故障。任务要求检查五十项，处理了二十项，助手已经开始写完成报告。跨越多轮上下文压缩后，目标中的边界条件也容易丢失。人靠重读对话很难发现究竟缺了哪几项。

动态工作流让模型为当前任务生成一段 JavaScript 编排逻辑。循环决定哪些条目进入处理，分类器决定走哪个分支，各执行者在较小的上下文里完成局部判断。程序再收齐有编号的结果，保留失败与缺失。在输入形态事先无法确定时，这比预先穷举所有工作流灵活。

## 哪些任务吃得到收益
文章讨论了迁移、深度研究、根因调查、排序和评测。例如把一大批工单按严重程度排序，一次读入全部描述很容易失去比较尺度。先按统一标准分组，再集中复核临界项目，可以把争议显式留下。读取不可信材料的环节还应与有写入权限的环节隔离。

## 实践推演 · 批量检查文档引用
先列出所有引用的编号。每个编号只能归入“支持原句、部分支持、矛盾、无法读取”之一，并附证据位置。最后做集合差，缺失不算通过。抽查一批“支持”项可以发现系统性误判。若只有两条引用，编排和汇总的固定开销可能比直接核对还大。
