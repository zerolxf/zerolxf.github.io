---
title: 从 Agent 眼里看工具，为什么“问用户一个问题”改了三次
description: 工具给模型定义了可以做的动作。一个对工程师顺手的接口，可能要求模型在同一时刻做出互相冲突的决定。
topic: 工具与技能
author: Thariq Shihipar
date: '2026-02-28'
source_title: 'Lessons from Building Claude Code: Seeing like an Agent'
source: https://x.com/trq212/status/2027463795355095314
editions:
- label: Claude 开发者博客
  title: 'Seeing like an agent: how we design tools in Claude Code'
  url: https://claude.dev/blog/seeing-like-an-agent/
---

## 三次设计分别暴露了什么
第一次，团队给结束规划的工具加了问题列表。模型得一边提交计划，一边询问可能推翻计划的关键条件。用户若改变方向，是再次结束规划，还是回头重写计划？一个动作承担了两个阶段的职责。

第二次，团队让模型按特殊 Markdown 列问题和选项，客户端再解析。多加一句解释或少列一个选项，都可能让界面无法识别。第三次才把提问变成独立的 AskUserQuestion。参数可校验，客户端能展示选择、暂停等待，收到答案再继续。这也让其他调用者可以复用相同行为。

## 为什么要重新观察模型怎么搜代码
早期的向量检索需要建索引，召回由外部系统决定。给模型文本搜索能力后，它能根据第一次看到的变量名继续追踪调用点。文档查找又是另一种情况，大量搜索结果可能淹没主任务，独立的指南助手可以只送回相关片段。这些取舍会随模型变化。

## 实践推演 · 观察一次误调用
为“生成报表”和“发出报表”分别写下动作的前置条件和返回值。让测试用户只要求预览，观察模型是否仍倾向一次完成发送。若经常混淆，应拆开动作、在写入端检查授权，再测含糊输入。判断接口是否好用，要读实际轨迹。
