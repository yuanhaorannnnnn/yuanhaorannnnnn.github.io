(() => {
  const toolbar = document.querySelector(".tools");
  if (!toolbar) return;

  const editButton = toolbar.querySelector("[data-toggle-edit]");
  const saveButton = toolbar.querySelector("[data-save]");
  const printButton = toolbar.querySelector("[data-print]");
  const message = toolbar.querySelector("output");
  const tables = Array.from(document.querySelectorAll("[data-row-table]"));
  const typedValues = new Map([
    ["通过", "pass"], ["已核实", "pass"], ["待验证", "pending"],
    ["待补证", "pending"], ["待决策", "pending"], ["未通过", "fail"],
    ["阻塞", "fail"]
  ]);
  const title = document.querySelector(".doc-title");
  const figure = document.querySelector(".evidence-figure");
  const picture = figure.querySelector("img");
  const figureInput = document.querySelector("[data-figure-input]");
  const removeFigure = document.querySelector("[data-remove-figure]");
  let editing = false;

  function updateTitle() {
    const count = Array.from(title.textContent.trim()).length;
    title.dataset.density = count > 24 ? "long" : "normal";
  }

  function updateFigure() {
    const hasPicture = picture.hasAttribute("src");
    figure.hidden = !hasPicture;
    removeFigure.hidden = !hasPicture;
    picture.alt = hasPicture ? figure.querySelector("figcaption").textContent.trim() : "";
  }

  function refresh(root = document) {
    root.querySelectorAll(".status[data-edit]").forEach((status) => {
      status.dataset.tone = typedValues.get(status.textContent.trim()) ?? "plain";
    });
    root.querySelectorAll("[data-url]").forEach((item) => {
      const link = item.parentElement.querySelector(".source-link");
      const value = item.textContent.trim();
      const isWeb = /^https?:\/\/[^\s]+$/iu.test(value);
      link.hidden = editing || !isWeb;
      item.hidden = !editing && isWeb;
      link.textContent = isWeb ? value : "";
      if (isWeb) link.href = value;
      else link.removeAttribute("href");
    });
  }

  function setEditing(next) {
    editing = next;
    document.body.classList.toggle("editing", next);
    editButton.textContent = next ? "完成编辑" : "编辑内容";
    editButton.setAttribute("aria-pressed", String(next));
    document.querySelectorAll("[data-edit]").forEach((node) => {
      if (next) node.setAttribute("contenteditable", "plaintext-only");
      else node.removeAttribute("contenteditable");
    });
    document.querySelectorAll(".edit-controls").forEach((node) => { node.hidden = !next; });
    refresh();
    updateTitle();
    updateFigure();
  }

  function saveCopy() {
    setEditing(false);
    const clone = document.documentElement.cloneNode(true);
    clone.querySelector("output").textContent = "";
    const documentBytes = new Blob(["<!doctype html>\n", clone.outerHTML], {type: "text/html;charset=utf-8"});
    const url = URL.createObjectURL(documentBytes);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${document.body.dataset.filename}.html`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    message.textContent = "已生成 HTML 副本";
  }

  editButton.addEventListener("click", () => {
    setEditing(!editing);
    message.textContent = editing ? "点选带下划线的内容即可编辑" : "";
  });
  printButton.addEventListener("click", () => {
    setEditing(false);
    window.print();
  });
  saveButton.addEventListener("click", saveCopy);
  document.addEventListener("input", (event) => {
    if (event.target.classList.contains("status")) refresh();
    if (event.target === title) updateTitle();
    if (event.target.tagName === "FIGCAPTION") updateFigure();
  });

  figureInput.addEventListener("change", async () => {
    const file = figureInput.files[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      message.textContent = "请选择 PNG、JPEG 或 WebP 图片";
      return;
    }
    const reader = new FileReader();
    saveButton.disabled = true;
    printButton.disabled = true;
    reader.addEventListener("load", () => {
      picture.src = reader.result;
      updateFigure();
      figureInput.value = "";
    });
    reader.addEventListener("error", () => { message.textContent = "图片读取失败"; });
    reader.addEventListener("loadend", () => {
      saveButton.disabled = false;
      printButton.disabled = false;
    });
    reader.readAsDataURL(file);
  });
  removeFigure.addEventListener("click", () => {
    picture.removeAttribute("src");
    updateFigure();
    figureInput.focus();
  });

  tables.forEach((block) => {
    const rows = block.querySelector("tbody");
    const addButton = block.querySelector("[data-add-row]");
    const removeButton = block.querySelector("[data-remove-row]");
    addButton.addEventListener("click", () => {
      const newRow = rows.rows[0].cloneNode(true);
      newRow.querySelectorAll("[data-edit]").forEach((field) => field.textContent = "");
      rows.append(newRow);
      refresh(block);
      newRow.querySelector("[data-edit]").focus();
      removeButton.disabled = false;
    });
    removeButton.addEventListener("click", () => {
      if (rows.rows.length > 1) rows.deleteRow(-1);
      removeButton.disabled = rows.rows.length < 2;
    });
    removeButton.disabled = rows.rows.length < 2;
  });
  setEditing(false);
})();
