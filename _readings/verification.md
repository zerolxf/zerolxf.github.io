---
title: 如何证明 Agent 的代码真的能用
description: 端到端测试、性质测试和差分测试各自能找到不同类型的错误。选哪一种，取决于你手上有什么可靠的判断依据。
topic: 验证与审查
author: Addy Osmani
date: '2026-11-17'
source_title: How the Claude Code team thinks about verification
source: https://x.com/addyosmani/status/2122590683055993308
editions:
- label: Claude 开发者博客
  title: How the Claude Code team thinks about verification
  url: https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/
---

## 三种证据，三种盲区
Addy 介绍 Claude Code 团队的做法。端到端测试跟着真实用户走一遍，例如加购、结账、抵达确认页。即使所有函数都返回了预期值，前端也可能把请求发给了错误的接口。完整流程有机会抓到这种断裂。

性质测试先写一条对所有合法输入都成立的规则，再让库生成大量边界样本。编码后解码应当还原输入，同一迁移重复执行不应重复改写数据。相比让写实现的模型顺手写几个例子，这给了另一套机制寻找反例的机会。

差分测试则让新旧系统接收同一批输入，逐项比较结果。用于迁移时尤其省力，但要先消除时间戳、空白等无关噪声，列出有意改变的行为。旧系统也可能带着旧错误，不能把每个差异都自动判成新系统出错。

## 失败之后怎么办
慢测试诱使助手攒很大的改动再跑，时好时坏的测试则鼓励重试到变绿。原文举了连续修复三轮仍失败就交给人的做法。这个次数是团队经验，值得复制的是明确何时停止、带什么证据交接。

## 实践推演 · 重写检索服务
先让读者在手机上搜到并打开一篇文章。然后生成全半角和大小写输入，检查规范化两次与一次是否相同。最后回放历史查询，抽查排名变化最大的十条。三关分别回答“能否使用”“规则是否稳定”“老用户会感觉哪里变了”。
