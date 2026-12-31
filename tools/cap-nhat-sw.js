'use strict';
/* Cập nhật danh sách tệp lưu sẵn trong sw.js và mã phiên bản (băm nội dung). Chạy: node tools/cap-nhat-sw.js */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = path.join(__dirname, '..');
const ls = (d, re) => fs.readdirSync(path.join(R, d)).filter((f) => re.test(f)).sort().map((f) => d + '/' + f);
const files = ['index.html', 'app.css', 'manifest.webmanifest', ...ls('js', /\.js$/), ...ls('js/vendor', /\.js$/), ...ls('img/app', /\.(png|svg)$/), ...ls('img/e', /\.(svg|webp)$/), ...ls('img/ai', /\.webp$/), ...ls('img/ai/av', /\.webp$/), ...ls('img/ai/nhan', /\.webp$/), ...ls('img/ai/cm', /\.webp$/), ...ls('img/ai/hq', /\.webp$/), ...ls('img/ai/ht', /\.webp$/), ...ls('img/ai/phieu', /\.webp$/), ...ls('img/ai/de-viet', /\.webp$/), ...ls('img/ai/bai-doc', /\.webp$/), ...ls('img/ai/chu-diem', /\.webp$/), ...ls('img/ai/huy', /\.webp$/), ...ls('img/ai/mit', /\.webp$/), ...ls('img/ai/ban', /\.webp$/), ...ls('img/ai/bai', /\.webp$/), ...ls('img/ai/gd', /\.webp$/)];
const h = crypto.createHash('sha1'); for (const f of files) h.update(f).update(fs.readFileSync(path.join(R, f)));
const p = path.join(R, 'sw.js'); let s = fs.readFileSync(p, 'utf8');
s = s.replace(/const VERSION = '[^']*';/, `const VERSION = '${h.digest('hex').slice(0, 10)}';`)
     .replace(/const PRECACHE = \[[^\]]*\];/, `const PRECACHE = ['./', ${files.map((f) => `'${f}'`).join(', ')}];`);
fs.writeFileSync(p, s);
console.log(`sw.js: ${files.length + 1} tệp lưu sẵn`);
