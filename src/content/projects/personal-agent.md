---
title: Personal Agent
description: '我给自己做的本地助手。隔几天再打开一个项目，可以问它上次改了什么、为什么这么改，还有哪些事需要我确认。'
order: 1
status: 开发中
tags: ['Next.js', 'TypeScript', 'SQLite', 'Pi SDK']
featured: true
visual: agent
draft: false
---

<figure class="project-screenshot">
  <a href="/images/personal-agent-workspace.webp">
    <img src="/images/personal-agent-workspace.webp" width="1920" height="1200" alt="Personal Agent 的 Projects 页面。左侧选择项目和历史对话，右侧回答网站改版进度，区分已完成的修改和发布前要做的检查。" decoding="async" />
  </a>
  <figcaption>2026 年 12 月的 Projects 界面。项目和对话为合成数据，点击图片可放大。</figcaption>
</figure>

## 我怎样接着上次的工作

有时候，Git 里最后一次提交只改了几行字，真正影响下一步的决定却留在前一天的聊天里。以前我得把对话、提交和计划重新读一遍。现在我会先在 Work 里问一句“最近改了什么”，选定项目后，再到 Projects 追问某个决定的来由。

PA 有三个入口。**Daily** 用来聊日常问题，**Work** 可以在同一段对话里转向项目工作。**Projects** 把每个项目的讨论单独保存。项目资料需要授权才能读取，已经保存的回答可以继续讨论，重新打开文件则要检查当前权限。

最近一次重构里，我把正式计划从普通问答里移了出来。问最近的变化时，PA 优先查开发记录和对话。想核对某个阶段的验收条件时，再查对应的工作项。右上角的「项目管理」仍然保留了计划、资料和历史记录。

## 从讨论到动手

如果决定让 Codex 接着做，我可以先让 PA 起草任务，核对范围和验收条件，确认后再派发。执行结果会回到 PA，方便我检查改动。独立使用 Codex 时留下的开发报告，也可以作为以后回查的依据。

这里有个让我改过设计的教训。一次补写测试计划的提交，曾让 PA 把同一对话里的开发任务标成“已实现待验收”。现在普通报告默认留档，需要更新进度时再生成建议，由我确认后写入正式记录。

## 还有哪些地方不可靠

截至 2026 年 12 月 22 日，两个模型在最近一轮合成测试中，关于近期工作的回答有 52 份通过评审，共 64 份。有时 PA 还会把旧计划当成下一步，或者漏掉文档里的一条限制。涉及派发或验收时，我仍会打开原始记录核对。这轮测试也没有证明它能稳定找回几个月前的决定。

## 相关开发记录

- [最早的设计思路](/blog/personal-agent-first-step/)里写了为什么要把来源、当前状态和修改历史分开保存。
- [给 PA 写 Eval 的经历](/blog/pa-eval-learning/)里有一个具体例子，模型读到了新版状态，回答时却仍然用了旧版。
