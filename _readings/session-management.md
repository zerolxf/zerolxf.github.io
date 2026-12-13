---
title: 百万上下文怎么用，何时继续、回退、压缩或重开？
description: 窗口还装得下，不代表旧信息仍然值得保留。选会话策略时，先问下一步究竟依赖哪几条证据。
topic: 上下文
author: Thariq Shihipar
date: '2026-04-16'
source_title: 'Using Claude Code: Session Management & 1M Context'
source: https://x.com/trq212/status/2044548257058328723
editions:
- label: Claude 官网
  title: 'Using Claude Code: session management and 1M context'
  url: https://claude.com/resources/articles/using-claude-code-session-management-and-1m-context
---

## 长历史有价值，也会制造干扰
刚写完一项功能，接着补文档，刚刚读过的接口和设计决定都很有用。换成另一个模块的排错，旧讨论中大量已排除的猜测反而可能影响定位。Thariq 用上下文退化解释这种风险。窗口容量是硬边界，信息是否有帮助则因任务而异。

他尤其推荐回退。助手读了五个文件，沿路线 A 做了二十轮失败尝试。此时可以回到读完文件的节点，只补一句“模块没有暴露所需接口，直接试 B”。这样既保留原始证据，也不必携带整段错误推理。还要单独检查工作区，回退对话未必撤销了外部动作。

## 摘要会根据过去挑重点
一次排错压缩后，模型也许记住主故障，却丢了另一个文件里顺带出现的警告。下一步若恰好要调查那条警告，自动摘要就像删错了资料。压缩前先指定要保留的线索，或把关键命令、报错和文件位置写进交接文档。

## 实践推演 · 用四个问题分流
下一步仍依赖大部分历史，就继续。走错路但分岔点明确，就回退并带回教训。目标未变、过程过长，就定向压缩。目标已经改变，或需要一次不受原假设影响的独立复核，就以可验证的材料开新会话。若下一位接手者连失败都不能重现，交接还不完整。
