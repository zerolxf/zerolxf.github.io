---
title: 模型升级后，为什么旧提示可能反而帮倒忙
description: 一次请求实际带着系统说明、技能、项目规则和记忆。改善效果的第一步，有时是先找出它们在哪里互相打架。
topic: 上下文
author: Thariq Shihipar
date: '2026-07-25'
source_title: The new rules of context engineering for Claude 5 models
source: https://x.com/trq212/status/2080710971228918066
editions:
- label: Claude 开发者博客
  title: The new rules of context engineering for Claude 5 generation models
  url: https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/
---

## 一次请求里可能有好几位“指挥者”
Thariq 在 Claude Code 的使用记录里看到互相牵制的要求。一处说适当补充说明，另一处强烈限制注释，用户又要求解释设计。模型即使最终选对，也要花力气消解冲突。旧模型曾经需要的补丁，可能已经失去原先的作用。

文章讨论了 Claude 5 系列的变化。团队大幅精简系统提示，同时借助记忆、技能、参考材料等机制按需提供信息。这里不能照抄一个删减比例。模型已经能从周围代码推断出的风格、只有项目成员才知道的例外，以及必须遵守的权限边界，三者价值完全不同。

## 把规则改成可以观察的材料
如果团队很难口头定义什么是好接口，可以给两个真实接口，指出错误格式、命名和兼容行为的取舍。把只有该项目才有的约定留在项目文件，例如所有类型集中在哪里。复杂任务再取对应参考资料，减少无关请求的负担。

## 实践推演 · 小范围撤掉一条规则
保留新、旧两套配置，固定模型和任务集。一次移除一组重复风格要求，比较测试成功率、额外改动数和输入长度。专门放入曾经失败的样例。若错误复现，就把模糊提醒换成明确检查。涉及数据处理和权限的限制应由执行系统落实，不能拿产品体验实验替代。
