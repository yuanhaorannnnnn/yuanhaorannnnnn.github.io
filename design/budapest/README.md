# Budapest 交付物视觉套件

打开 `index.html`，从手册进入技术报告、方案评审或调研简报模板。整包解压后可离线使用。

1. 点「编辑内容」，直接替换带下划线的文字。表格可新增行，也可删除末行。需要配图时，可添加一张本地 PNG、JPEG 或 WebP 图表或截图，并填写图注。
2. 「状态」填写通过、待验证、未通过、待补证、待决策等词会自动配色。来源列可以贴 HTTP/HTTPS 链接。完成编辑后，链接可直接打开。
3. 点「另存 HTML」得到可单独打开的副本，字体、剧照、样式和编辑器已随文件保存。编辑中的修改通过这一步保留。
4. 点「打印 / PDF」打开浏览器打印对话框。需要保留背景色时，在打印选项中开启背景图形。模板针对 A4 编排，长表格随正文分页。

`examples/research-film.html` 是填好的电影调研示例。 `DESIGN.md` 记录可长期维护的规范。修改 `assets/system.css` 或 `assets/editor.js` 后，可运行 `python3 source/build-templates.py` 重新生成三份空白模板。已另存的 HTML 副本独立于材料包。

封面为 Fox Searchlight Pictures 提供的[大堂剧照](https://www.architecturaldigest.com/gallery/grand-budapest-hotel-set-design-wes-anderson-slideshow)，见第 4 张。Cormorant Garamond 字体许可见 `assets/OFL-Cormorant-Garamond.txt`。
