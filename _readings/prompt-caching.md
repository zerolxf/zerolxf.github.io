---
title: 提示缓存为什么会改变整个 Agent 的设计
description: 一个不断更新的时间戳，可能让几万字相同的历史无法复用。理解前缀匹配，才能解释这种看似离谱的成本波动。
topic: 上下文
author: Thariq Shihipar
date: '2026-02-20'
source_title: 'Lessons from Building Claude Code: Prompt Caching Is Everything'
source: https://x.com/trq212/status/2024574133011673516
editions:
- label: Claude 开发者博客
  title: 'Lessons from building Claude Code: Prompt caching is everything'
  url: https://claude.dev/blog/lessons-from-building-claude-code-prompt-caching-is-everything/
---

## 缓存识别的是相同前缀
模型在多轮调用中要反复处理工具定义、系统说明和之前的对话。服务端可以复用已经算过的输入前缀。假如先前是 A、B、C，本轮是 A、B、C、D，前三段有机会命中。若开头改成了 A′，后面内容逐字相同也很难续上。复用输入计算不等于复用上轮答案。

Thariq 列了团队真踩过的坑，包括把精确时间放在开头、工具排列顺序不稳定。在会话中途增删工具或切换模型也会影响复用。把静态说明放前面，临时状态用后续消息更新，工具详情按需加载，就能让更长的公共部分保持稳定。

## 压缩历史本身也要付钱
快到窗口上限时，摘要请求仍要读完整段历史。如果另起一套系统提示并撤掉工具，这次最贵的读取反而可能从头算。团队让摘要分支沿用原有配置和历史，只在末尾加总结指令。相应代价是要提前预留放指令和生成摘要的空间。

## 实践推演 · 定位一次成本回归
固定模型和一段无敏感信息的多轮任务，分别只改工具排序、时间戳位置和尾部消息。记录缓存读取量、写入量、未缓存输入与首字延迟，比较第一次和后续调用。若固定排序后消耗恢复，优先修请求构造器。权限变动则始终立即生效，不能为了命中率保留已经撤销的能力。
