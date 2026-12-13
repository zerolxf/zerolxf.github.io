---
title: 合并请求发出后，谁来盯着它真正落地？
description: 代码审查、修复跟进、批准合并有三种不同的权限。Claude Ship 的分工说明了为什么需要把它们拆开。
topic: 验证与审查
author: Addy Osmani
date: '2026-11-25'
source_title: A practical guide to shipping with Claude Code
source: https://x.com/addyosmani/status/2125492213903978917
editions:
- label: Claude 开发者博客
  title: A practical guide to shipping with Claude Code
  url: https://claude.dev/blog/the-work-after-you-open-a-pr/
---

## 打开 PR 之后还有一条工作流
测试挂了、同事留了修改意见、主分支恰好更新，这三件事可能各花几分钟，却会让开发者来回切换任务。Addy 描述的流程中，Code Review 负责检查改动并核实发现，PR Steward 跟进持续集成、冲突和反馈，Claude Approvals 按团队明文政策判断能否批准。

最容易误解的是中间这一步。把 PR 修到检查全部通过，并不赋予修复者批准或合并的权力。每次补交代码都会改变待审对象，审批依据也必须指向最新版本。原文中的部分功能仍处于测试阶段，使用时要核对团队当下的配置与计费。

## 从一个人的重复操作开始
若每次都要告诉助手如何启动应用、怎样走到出问题的页面，就把这些步骤写成仓库里的验证技能。验证有了稳定入口，才容易判断失败是环境问题、真实回归，还是评审意见里存在需要人做的选择。团队推广前还应明确哪些目录永远需要人工审阅。

## 实践推演 · 两个改动放在同一个 PR
一份变更同时修文案和调整计费舍入。即使文案允许自动批准，计费路径也应该触发人工检查。可以先拆出文案，让跟进工具跑完检查。计费改动则附上舍入前后的对照表、产品确认与失败用例。衡量成效时记录等待时间和误批次数，避免只看自动合并了多少单。
