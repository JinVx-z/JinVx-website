---
title: Personal Agent
description: '一个在本地运行的项目助手，能根据已授权的资料与历史对话回答问题，帮助我核对当前进度、下一步和待验收事项。'
order: 1
status: 开发中
tags: ['Pi SDK', 'Project Memory', 'Human in the loop']
featured: true
visual: agent
draft: false
demo: false
---

> 更新于 2026-11-16。项目持续在本地开发。结构化进度和近期的工作台改进已实现并经过技术验证，仍待用户验收。

## 要解决的问题

每次重新打开对话，我都要重新解释项目做到了哪一步、下一步该做什么。旧计划、开发报告和我亲自验收过的结果又常常混在一起，很难判断哪一条还有效。Personal Agent 把当前状态和历史依据放在同一个工作台，方便我继续做事，也能回查当时为什么那么决定。

## 现在能做什么

- **问项目、查依据。** 注册本地项目后，助手可以读取已授权的资料、当前确认的项目快照及可用的历史对话。项目问答支持流式输出，来源可按需核对。
- **看进度、做验收。** 按阶段查看工作项与待验收数量，展开核对验收条件和变更历史。确认后的结果会写入进度记录，也可以导出 Markdown。
- **继续上次讨论。** 会话保存在本地，新对话可根据首问生成标题，也可以手动改名。

<figure class="project-screenshot">
  <a href="/images/personal-agent-workspace.webp">
    <img src="/images/personal-agent-workspace.webp" width="1300" height="820" alt="Personal Agent 工作台。左侧是项目与会话，中间是问答，右侧显示下一步、阶段和待验收工作项。" decoding="async" />
  </a>
  <figcaption>Personal Agent 工作台与项目进度面板，使用合成项目和对话数据。点击可查看原图。</figcaption>
</figure>

## 权限与确认

项目读取权限可以撤销，旧授权范围下的会话内容也会受到隔离。文档和开发报告都能作为依据，正式进度由应用按权限和版本校验后记录。任务卡和本地编码执行器仍属于后续计划。

## 开发记录与下一步

- [我的第一篇开发记录](/blog/personal-agent-first-step/)里，我记录了为什么把文档版本、项目状态和变更历史分开存。
- [从给 PA 写 Eval 开始，重新思考我该怎么学开发](/blog/pa-eval-learning/)记录了我怎样用合成场景检查状态读取、时间解释和回答依据。

近期重点是验收现有进度流程。之后会复核多项目只读总览的范围，再逐步探索外部编码任务的交接。

## 技术实现

前端使用 Next.js、React 和 TypeScript，SQLite 保存项目快照、结构化进度与历史。Pi SDK 负责模型调用和本地会话，应用层校验项目权限与写入条件。下面是项目早期的概念图。
