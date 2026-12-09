<div align="center">

<img src="image/look.jpg" alt="蓝天下的 Xianning" width="128">

# Xianning

**个人网站源码仓库 · [yzysixteen.com](https://yzysixteen.com)**

[文章](https://yzysixteen.com/archives/) · [书影音](https://yzysixteen.com/culture/) · [收藏](https://yzysixteen.com/collections/) · [设计](https://yzysixteen.com/design/) · [一起运动](https://yzysixteen.com/sports-calendar/) · [关于](https://yzysixteen.com/about/)

</div>

本仓库托管个人静态站点 **Xianning**（`yzysixteen.com`）的页面、文章归档、专题收藏与视觉作品。

---

## 站点栏目

| 栏目 | 路径 | 内容 |
|---|---|---|
| **首页** | `index.html` | 个人简介、外链（CV / X / GitHub）与精选项目入口 |
| **文章** | `archives/` · `2022/` · `notes/` · `categories/` · `tags/` | 随笔、阅读与专题记录 |
| **书影音** | `culture/` | 私人观影、读书与影音记录 |
| **收藏** | `collections/` · `collection/` | 长期整理的文章与专题合集（含旅行、饮食、历史等主题） |
| **设计** | `design/` | 独立视觉与页面设计作品展示 |
| **一起运动** | `sports-calendar/` | 十六的运动日历页面 |
| **关于** | `about/` · `cv.pdf` | 个人介绍与简历 |

---

## 首页收录项目

站点首页的 **一些项目 / Selected projects** 直接链接到对应 GitHub 仓库（旧 `/projects/*` 路径通过 `_redirects` 301 跳转）：

- [Stroll](https://github.com/yuanhaorannnnnn/stroll) — 地点、天气与路线的生活助手
- [Skills](https://github.com/yuanhaorannnnnn/agent-skills) — 为 coding agents 构建的技能与工作流
- [Codex DSH](https://github.com/yuanhaorannnnnn/codex-dsh) — 从 Codex 委托本机 DeepSeek Harness 并跟进任务
- [MediaDesk](https://github.com/yuanhaorannnnnn/MediaDesk) — 整理、播放和回看音视频的媒体工作台
- [LanReview](https://github.com/yuanhaorannnnnn/lan-review) — 在局域网中围绕内容标注与讨论
- SkyScout — 和孩子一起，从一张照片认识一架飞机（仓库当前为私有状态）

---

## 仓库结构速览

```text
index.html          # 站点首页
CNAME / _redirects  # 域名配置与 /projects/* 重定向规则
culture/            # 书影音记录与封面素材
collections/        # 主题收藏索引与专题子目录
design/             # 视觉与页面设计展示
sports-calendar/    # 运动日历专题页
scripts/ · tests/   # 站点辅助脚本与检查测试
```

> 说明：本文件仅用于 GitHub 仓库浏览索引，不改变网站页面结构或部署配置。
