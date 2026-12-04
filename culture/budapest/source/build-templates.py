"""Build self-contained editable HTML templates from the suite's assets."""
from base64 import b64encode
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"


def embedded(path, media_type):
    payload = b64encode(path.read_bytes()).decode("ascii")
    return f"data:{media_type};base64,{payload}"


def field(value, tag="span", **attrs):
    options = " ".join(f'{key.replace("_", "-")}="{escape(str(val), quote=True)}"' for key, val in attrs.items())
    return f"<{tag} data-edit {options}>{escape(value)}</{tag}>"


def section(title, content):
    return f'<section class="panel"><h3>{escape(title)}</h3>{content}</section>'


def paragraph(title, value):
    return section(title, field(value, "p", **{"class": "section-text"}))


def cell(value, kind):
    if kind == "状态":
        return field(value, **{"class": "status", "data-tone": "plain"})
    if kind == "来源 URL":
        return field(value, data_url="") + '<a class="source-link" hidden></a>'
    return field(value, **{"class": "text"})


def table(title, columns, rows):
    header = "".join(f'<th scope="col">{escape(name)}</th>' for name in columns)
    data = "".join(
        "<tr>" + "".join(f"<td>{cell(value, column)}</td>" for value, column in zip(row, columns, strict=True)) + "</tr>"
        for row in rows
    )
    return section(title, f'''
<div data-row-table>
  <table class="doc-table cols-{len(columns)}">
    <thead><tr>{header}</tr></thead>
    <tbody>{data}</tbody>
  </table>
  <div class="edit-controls" hidden>
    <button type="button" class="btn" data-add-row>新增一行</button>
    <button type="button" class="btn" data-remove-row>删除末行</button>
  </div>
</div>''')


def document(name, purpose, summary, sections, slug, style, script, picture, font_license):
    title = escape(name)
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Budapest</title>
<style>{style}</style>
<script type="text/plain" id="font-license">{font_license}</script>
</head>
<body data-filename="{slug}">
<!-- BREACH_PROVENANCE
layout_source="original; task-specific document"
style_source="DESIGN.md"
art_direction="approved film still and peach cover with a violet chapter band"
reference_roles="Criterion: 1930s lobby; Annie Atkins: information-bearing period objects; Linear: paired rules and use cases"
cover_photo="Fox Searchlight Pictures via Architectural Digest, slide 4"
-->
<header class="top">
  <strong>{title}模板</strong>
  <div class="tools" aria-label="文档操作">
    <button type="button" class="btn" data-toggle-edit aria-pressed="false">编辑内容</button>
    <button type="button" class="btn primary" data-save>另存 HTML</button>
    <button type="button" class="btn" data-print>打印 / PDF</button>
    <output aria-live="polite"></output>
  </div>
</header>
<main class="spread documents">
  <article class="cover cover-still" aria-labelledby="document-title">
    <div class="sign-panel">
      <p class="cover-kicker">{title}</p>
      <h1 class="doc-title" id="document-title" data-edit>填写交付标题</h1>
      {field(purpose, "p", **{"class": "cover-note"})}
    </div>
    <figure class="film-still">
      <img src="{picture}" width="800" height="600" alt="粉杏色大堂中，两侧回廊和立柱向中央会合，吊灯照亮通往前台的红地毯。" fetchpriority="high">
      <figcaption><span>1932 年的饭店大堂</span><a href="https://www.architecturaldigest.com/gallery/grand-budapest-hotel-set-design-wes-anderson-slideshow">Fox Searchlight Pictures · Architectural Digest 图集第 4 张</a></figcaption>
    </figure>
    <footer class="cover-meta">
      {field("版本 / 负责人")}
      {field("YYYY.MM.DD")}
    </footer>
  </article>
  <article class="sheet" aria-labelledby="summary-title">
    <header class="chapter">
      <p class="record"><span>{title}</span>{field("填写项目名称")}</p>
      <h2 id="summary-title" data-edit>填写核心判断</h2>
      {field(summary, "p", **{"class": "lede text"})}
    </header>
    <div class="sheet-main">
      {"".join(sections)}
      <figure class="evidence-figure" hidden>
        <img alt="" data-evidence-image>
        <figcaption data-edit>填写图注、结论或来源</figcaption>
      </figure>
      <div class="edit-controls figure-controls" hidden>
        <label>添加图表或证据截图 <input type="file" accept="image/png,image/jpeg,image/webp" data-figure-input></label>
        <button type="button" class="btn" data-remove-figure hidden>移除图像</button>
      </div>
      <footer class="scope"><b>适用范围</b>{field("填写未覆盖项、使用限制或复核条件。")}</footer>
    </div>
  </article>
</main>
<script>{script}</script>
</body>
</html>
'''


templates = {
    "technical-report": (
        "技术报告", "填写报告对象、测试条件和适用场景。",
        "用一两句话写清实际结果、适用条件和当前缺口。",
        [
            paragraph("测试条件", "填写环境、版本、样本量或运行窗口。\n涉及对照时，写清同机同条件的范围。"),
            table("结果与验证状态", ["验证项", "实测及口径", "状态"], [
                ["填写验证项", "填写结果、单位及统计口径", "待验证"],
                ["填写验证项", "填写失败条件或数据缺口", "待验证"],
            ]),
            table("证据入口", ["证据说明", "来源 URL"], [
                ["填写材料、日志或构建产物", "粘贴原始材料 URL，或填写离线文件位置"],
            ]),
            paragraph("复测条件", "填写需要覆盖的输入、环境或状态。"),
        ],
    ),
    "design-review": (
        "方案评审", "填写提请决定的问题及涉及范围。",
        "填写建议、主要取舍，以及希望评审者做出的决定。",
        [
            paragraph("约束与目标", "填写读者要完成的任务、关键限制和必须保留的契约。"),
            table("可选方案", ["方案", "收益与代价", "状态"], [
                ["填写方案 A", "填写适用场景、成本及回退代价", "待决策"],
                ["填写方案 B", "填写最关键的不同，并说明影响", "待决策"],
            ]),
            paragraph("建议及取舍", "说明选择依据、受影响的调用方及剩余风险。"),
            table("验收条件", ["条件", "验证方式", "状态"], [
                ["填写可观察的验收结果", "填写验证入口或实际场景", "待验证"],
            ]),
        ],
    ),
    "research-brief": (
        "调研简报", "填写调研问题、查证范围和时间界限。",
        "填写最重要的发现，并说明它能解释什么。",
        [
            paragraph("主要发现", "写清对象和条件。并列发现可以分行填写。"),
            table("证据与可信范围", ["观察", "证据及适用范围", "状态"], [
                ["填写观察", "填写原始记录或出处，写清条件", "待补证"],
                ["填写推断", "填写支持和相反材料，标明推断依据", "待补证"],
            ]),
            table("原始材料", ["材料说明", "来源 URL"], [
                ["填写原文、档案或访谈", "粘贴原始材料 URL，或填写离线文件位置"],
            ]),
            paragraph("仍待确认", "填写缺失的关键证据，以及缺口会改变的判断。"),
        ],
    ),
}

style = (ASSETS / "system.css").read_text().replace(
    'url("cormorant-sign.woff2")',
    f'url("{embedded(ASSETS / "cormorant-sign.woff2", "font/woff2")}")',
)
script = (ASSETS / "editor.js").read_text()
picture = embedded(ASSETS / "fox-searchlight-lobby.jpg", "image/jpeg")
font_license = (ASSETS / "OFL-Cormorant-Garamond.txt").read_text(encoding="utf-8")
for slug, (name, purpose, summary, sections) in templates.items():
    (ROOT / "templates" / f"{slug}.html").write_text(
        document(name, purpose, summary, sections, slug, style, script, picture, font_license),
        encoding="utf-8",
    )
