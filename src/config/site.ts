export const SITE = {
  title: "C1ves",
  titleSuffix: "C1ves",
  description: "C1ves · CTF Web、内网渗透与网络安全技术笔记。",
  url: "https://c1ves.github.io",
  author: "C1ves",
  avatar: "/images/avatar.jpg",
  github: "https://github.com/C1ves",
  tagline: "CTF Web · 内网渗透 · 安全笔记",
  focus: ["CTF Web", "内网渗透", "漏洞复现", "Python 安全", "代码审计"],
  nav: [
    { label: "首页", href: "/" },
    { label: "归档", href: "/archives/" },
    { label: "分类", href: "/categories/" },
    { label: "标签", href: "/tags/" },
    { label: "关于", href: "/about/" },
  ],
} as const;
