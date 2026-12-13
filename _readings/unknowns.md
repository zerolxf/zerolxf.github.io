---
title: 用 Fable 寻找盲点，如何把模糊想法变成可实现的规格
description: 有时用户说不清想要什么，是因为还不知道这个领域有哪些选择。模型可以先帮人发现需要回答的问题。
topic: 目标与规格
author: Thariq Shihipar
date: '2026-07-04'
source_title: 'A Field Guide to Fable: Finding Your Unknowns'
source: https://x.com/trq212/status/2073100352921215386
editions:
- label: Claude 官网
  title: 'A field guide to Claude Fable 5: Finding your unknowns'
  url: https://claude.com/resources/articles/a-field-guide-to-claude-fable-finding-your-unknowns
---

## 先定位哪一种未知在阻碍工作
Thariq 用地图与实地的差异解释需求。用户可能清楚目标却不懂专业词汇，可能拥有审美偏好却只能在见到样例时认出来，也可能以为熟悉系统，却漏掉一个边缘行为。三种情况分别适合教学、原型比较和代码调查。

例如做视频调色，先请模型讲清可以调什么、每种调整会牺牲什么。做编辑器工具栏，先看带假数据的多个布局。要复现另一个库的退避行为，则把那个实现当参照物，明确哪些语义必须相同。比起不断加长同一段提示，这些动作提供了新的证据。

## 执行中仍会发现计划的空白
作者会把规格和原型交给新会话，请它记录偏离计划的地方。遇到可逆、低风险的小问题可以做保守选择并记下来。遇到改变用户承诺的决定，则值得暂停。完成后再让助手出题，检验自己是否真的知道系统现在怎么工作。

## 实践推演 · 搜索框的隐藏选择
“支持中文搜索”听起来已经很明确。先拿三个真实查询比较按字、按词和同义扩展的结果，再决定是否允许弱匹配。实现时若发现英文缩写在中文标题里被切碎，把这一点记为偏差并附测试。验收人要能回答“为什么这篇排第一”，否则地图仍没有跟上实地。
