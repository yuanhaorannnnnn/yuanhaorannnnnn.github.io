const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync, statSync} = require('node:fs');
const {join} = require('node:path');
const {find, paginate} = require('../collection/search.js');
const issues = [
  {id: 2, title: 'F-35 航母', images: [{caption:'F-35B 舰载战斗机'}, {caption:'核潜艇'}]},
  {id: 1, title: '潜艇', images: []}
];
test('搜索标题和每条图注，忽略大小写并保留图片位置', () => {
  assert.deepEqual(find(issues, ' f-35 ').map(x => [x.issue.id, x.index]), [[2,-1],[2,0]]);
  assert.deepEqual(find(issues, '潜艇').map(x => [x.issue.id, x.index]), [[2,1],[1,-1]]);
  assert.deepEqual(find(issues, 'Ｆ－３５').map(x => [x.issue.id, x.index]), [[2,-1],[2,0]]);
  assert.equal(find(issues, '无结果').length, 0);
  assert.equal(find(issues, ' ').length, 0);
});
test('分页限制范围，空结果和非法页码安全处理', () => {
  const many = Array.from({length: 41}, (_,i) => i);
  assert.deepEqual(paginate(many, 2).items, many.slice(20,40));
  assert.equal(paginate(many, 999).page, 3);
  assert.equal(paginate(many, '2.5').page, 1);
  assert.equal(paginate([], 9).pages, 1);
});

const site = (...parts) => join(__dirname, '..', ...parts);
const home = readFileSync(site('collections/index.html'), 'utf8');

test('图集选看按最新三期直达站内正文，期号、短标题和图文对应', () => {
  const gallery = JSON.parse(readFileSync(site('collection/data.json'), 'utf8'));
  assert.ok(gallery.every((issue, i) => !i || gallery[i - 1].id > issue.id), '图集应按期号降序排列');
  const latest = gallery.filter(issue => issue.images.length).slice(0, 3);
  assert.equal(latest.length, 3);
  assert.equal(latest[0].id, gallery[0].id, '图集最新一期缺少正文');
  const list = home.match(/<ul aria-labelledby="collection-samples">([\s\S]*?)<\/ul>/)[1];
  assert.equal(list.match(/<a\b/g).length, 3);
  const links = [...list.matchAll(/<a href="([^"]+)">第 (\d+) 期 · ([^<]+)/g)];
  assert.deepEqual(links.map(m => m[1]), latest.map(x => '/collection/#/issue/' + x.id));
  for (const [i, issue] of latest.entries()) {
    assert.equal(Number(links[i][2]), issue.id);
    const title = issue.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    assert.ok(title.startsWith(links[i][3].replace(/…$/, '')), '短标题与正文不一致');
    for (const image of issue.images) {
      assert.ok(image.caption.trim());
      assert.ok(statSync(site('collection', image.path)).size > 0);
    }
  }
});

test('眼滑选看只定位站内目录，所有单篇保持灰字、暂未开放且无媒体', () => {
  const preview = home.match(/id="yanhua-preview"[^>]*>([\s\S]*?)<\/article>/)[1];
  assert.doesNotMatch(preview, /原文链接/);
  for (const [, href] of preview.matchAll(/href="([^"]+)"/g)) {
    assert.match(href, /^\/yanhua\/(?:#item-\d{4}-\d\d-\d\d)?$/);
  }
  const directory = readFileSync(site('yanhua/index.html'), 'utf8');
  assert.doesNotMatch(directory, /mp\.weixin\.qq\.com\/s\b|<(?:img|audio|video|iframe)\b/i);
  assert.match(directory, /\.article-title\{[^}]*color:#566267/);
  const rows = [...directory.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
  assert.ok(rows.length > 0);
  for (const [, row] of rows) {
    assert.doesNotMatch(row, /<a\b/i);
    assert.match(row, /<span class="article-title">[^<]+<\/span><span class="article-state">暂未开放<\/span>/);
  }
});
