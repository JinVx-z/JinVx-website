---
title: JinVx
description: '你正在看的这个网站。我把项目的最新进展放在项目页，把每次改主意的原因留在文章和笔记里。'
order: 2
status: 已上线
tags: ['Astro', 'TypeScript', 'Tailwind CSS']
featured: false
draft: false
repository: 'https://github.com/JinVx-z/JinVx-website'
website: 'https://www.jinvx.top/'
---

## 为什么把文章和项目分开

我在第一篇开发记录里写下了 Personal Agent 最初的设计。几次重构之后，我已经很少按当时设想的方式使用它了。要是每次改完代码都回头改文章，就看不出当初为什么会做那些选择。

所以，[项目页](/projects/personal-agent/)跟着实现更新，[早期的文章](/blog/personal-agent-first-step/)保留原来的判断。读到两处说法不一样的地方，往往正好能看见一次设计变化。

## 我怎样维护这个网站

文章、笔记和项目介绍都写在 Markdown 文件里，和网站代码一起交给 Git 管理。Astro 在构建时检查日期、标签和发布状态，再生成静态页面。文章和笔记共用一份 [RSS 订阅](/rss.xml)。

发布前，我会运行 `npm run verify` 检查构建结果、链接和静态资源，再打开手机和桌面尺寸的页面读一遍。代码托管在 GitHub，部署在 Vercel。
