/** 站点信息与公开联系方式。 */
export const site = {
  name: 'JinVx',
  url: 'https://www.jinvx.top', // 站点正式地址；不要带路径
  description:
    'JinVx 的数字花园：构建 Personal Agent，记录开发实践、学习笔记与日常思考。',
  language: 'zh-CN',
  author: 'JinVx',
  avatar: '/avatar.png', // 当前为 GitHub 公开头像，可替换 public/avatar.png
  role: 'Web 开发与 AI 应用',
  intro:
    '我在学 Web 开发，也在试着用 AI 做些自己每天都能用上的工具。这里记录做项目时遇到的问题和想法。',
  tagline: '开发记录与学习笔记',
  github: 'https://github.com/JinVx-z',
  wechat: 'zjwlyf-',
  qq: '2902480395',
  location: '', // 可选公开所在地
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Notes', href: '/notes/' },
    { label: 'About', href: '/about/' },
  ],
};

export const hasRealDomain = new URL(site.url).hostname !== 'example.com';
