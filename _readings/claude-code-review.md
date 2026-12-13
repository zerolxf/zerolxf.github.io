---
title: Claude Code 团队怎样决定哪一次合并需要第二个人？
description: 当大量代码由 Agent 生成，团队面临两项成本。合并前需要有人等待和审核，合并后还可能有人要处理事故。只压低前一项，很容易把成本移到后一项。
topic: 验证与审查
author: Addy Osmani
date: '2026-10-26'
source_title: How the Claude Code team does code review
source: https://x.com/addyosmani/status/2114604912520921136
coauthors: Morgan Westlee Lunt、Qing Wang
editions:
- label: Claude 开发者博客
  title: How the Claude Code team does code review
  url: https://claude.dev/blog/solving-code-review-at-anthropic/
---

## 把人工时间和事故放在一起看
Addy、Morgan Westlee Lunt 和 Qing Wang 在官网合著版本中报告，6 月到 9 月，Claude Code 合并的拉取请求数量增至两倍以上，需要回退的比例下降超过 40%。这里下降的是比例，不能直接推出回退总数也变少了。同期还调整了检查和回退流程，这组内部数据不足以分离每项改动的效果。

团队跟踪每次合并所需的人工批准次数，既看中位数也看最慢的一批，还记录评论和等人的时间。回退率与事故率负责提醒团队，省下来的时间有没有在上线后加倍还回去。

## 一次修改怎样经过评审
静态检查、跨平台测试和自动评审先完成可重复的工作。改文案和改自动更新器承担的风险不同。敏感路径有额外要求，受信任的维护者才可能获得简化流程，需要人批准时，机器意见无法替代。提交者还要说清怎么测、如何撤销，并负责跟进上线结果。

评审器本身也得考试。团队把引发事故的变更与修复、回退记录配对，经熟悉代码的人核实后，反复测试评审器能否找到当年的问题。原文还发现，多轮审查有时只是在不断挖出早已存在的旧问题，拖住当前修改。

## 实践推演 · 先让新规则旁观一周
保留现有批准流程，同时记录新规则会放行哪些修改。每次人工发现严重问题，回查它是否会被直接放过。把这类漏判加入样本，按模块统计，再只对容易回退、证据充分的那部分修改调整要求。
