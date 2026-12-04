---
version: 1.1
name: Budapest · 交付物视觉语言
description: 以原片大堂剧照和浅粉杏色建立封面辨识度，用深紫章节头和浅纸证据页组织可复核的中文交付。
---

# 设计意图

借鉴《布达佩斯大饭店》1932 年大堂剧照的正轴、立柱和回廊层次。封面先让读者识别交付名称，内页紧接着给摘要、关键事实和原始出处。设计应用于调研简报、技术报告和方案评审，首版采用可离线打开的 HTML 与 A4 打印版式。

## 配色

colors:
  cover-peach: "#F8E2D7"
  cover-rule: "#96372F"
  primary: "#871E38"
  surface-dark: "#382449"
  stage: "#271522"
  canvas: "#FFFAF5"
  ink: "#281E28"
  muted: "#634D62"
  hairline: "#DCBAB6"
  accent-rose: "#F5D2CB"
  accent-gold: "#E0B680"
  on-dark: "#FFF0DA"
  success: "#245B48"
  warning: "#704515"
  error: "#8A253B"
  neutral: "#514964"

浅粉杏用于封面纸面，地毯红用于封面细边，莓红用于正文小节标题，深紫用于章节块，奶白用于正文与表格。金色用于深底细线与小字，粉色用于表头和重点底色。状态用可读的文字和对应语义颜色，图表颜色依据数据含义。

## 字体和间距

typography:
  latin-sign: "Cormorant Garamond"
  display-cjk: "Noto Sans CJK SC / PingFang SC / Microsoft YaHei"
  body-cjk: "Noto Sans CJK SC / PingFang SC / Microsoft YaHei"
  numbers: "tabular-nums"
  base: "15px / 1.65"
  header: "clamp(1.65rem, 2.6vw, 2.72rem)"
spacing:
  unit: 4px
  reading-panel: "18–44px"
  section: "24–32px"

拉丁文招牌字用于封面或短英文标识。中文封面用中等字重和适度字距，标题较长时允许自然换行。中文正文左对齐，表格数字字体使用等宽数字特性。移动端按封面、摘要、正文的次序堆叠。印刷版封面单页，正文顺内容换页。

## 组件规则

| 组件 | 规则 |
|---|---|
| 封面 | 标题使用浅粉杏底，1932 年大堂剧照按原比例展示并标明来源，报告底部标日期和版本 |
| 章节头 | 深紫矩形、窄金底线、醒目的中文标题，摘要紧跟 |
| 对照表 | 固定列职责，行标签与空值含义明确，单位写在列名或上下文 |
| 状态标记 | 通过、待验证、未通过等文本必填，颜色辅助扫描 |
| 证据条目 | 一条事实紧跟出处或验证范围，来源可打开 |
| 图与图注 | 使用原图或已有图表，图注说明对象和来源，等比缩放 |
| 长文 | 优先保证分栏阅读顺序、键盘可聚焦与断行，保留已知证据边界 |

调研简报围绕主张、材料和可核验边界。技术报告围绕环境、实测和验证状态。方案评审围绕待决问题、可选方案、取舍和验收条件。

## 取材与应用

- [1932 年大堂剧照](https://www.architecturaldigest.com/gallery/grand-budapest-hotel-set-design-wes-anderson-slideshow)为封面实图，出版图集标注由 Fox Searchlight Pictures 提供。
- [伦敦设计博物馆饭店模型](https://designmuseum.org/exhibitions/wes-anderson-the-archives/10-unmissable-highlights-from-wes-anderson-the-archives)提供立面秩序参考。
- [Criterion 大厅改造](https://www.criterion.com/current/posts/6926-the-grand-budapest-hotel-lobby-travels-back-in-time)提供大厅空间与叙事年代参考。
- [Annie Atkins 道具](https://www.annieatkins.com/films/the-grand-budapest-hotel)提供信息分层与字段排版参考。
- [Annie Atkins 配色访谈](https://www.printmag.com/podcasts/2024/design-matters-annie-atkins/)提供主创阐述的粉、红、紫、金组合。
- [Linear Brand Guidelines](https://linear.app/brand)提供规则和用法并置的文档结构参考。

剧照保留原彩与完整画面。所附字体采用 SIL OFL 1.1。
