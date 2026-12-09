/* Học cùng Mít: service worker giúp cài như ứng dụng và học được khi mất mạng.
   Danh sách PRECACHE và VERSION do tools/cap-nhat-sw.js tự cập nhật; đừng sửa tay. */
const VERSION = 'bf82039698';
const PRECACHE = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'js/am.js', 'js/app.js', 'js/cloud.js', 'js/config.js', 'js/giong.js', 'js/pwa.js', 'js/quan-tri.js', 'js/san-truong.js', 'js/thu-thach-tv.js', 'js/thu-thach.js', 'js/tienganh1.js', 'js/tienganh2.js', 'js/tienganh3.js', 'js/tienganh4.js', 'js/tienganh5.js', 'js/tiengviet.js', 'js/tiengviet1.js', 'js/tiengviet3.js', 'js/tiengviet4.js', 'js/tiengviet5.js', 'js/toan.js', 'js/toan1.js', 'js/toan3.js', 'js/toan4.js', 'js/toan5.js', 'js/util.js', 'js/vendor/three.min.js', 'img/app/apple-touch-icon.png', 'img/app/icon-192.png', 'img/app/icon-512.png', 'img/app/icon.svg', 'img/app/maskable-512.png', 'img/e/abc.svg', 'img/e/actor.svg', 'img/e/alarm.svg', 'img/e/ant.svg', 'img/e/apple.svg', 'img/e/artist.svg', 'img/e/baby.svg', 'img/e/backpack.svg', 'img/e/badminton.svg', 'img/e/ball.svg', 'img/e/balloon.svg', 'img/e/banana.svg', 'img/e/banhchung.svg', 'img/e/basket.svg', 'img/e/basketball.svg', 'img/e/bathtub.svg', 'img/e/beans.svg', 'img/e/bear.svg', 'img/e/bed.svg', 'img/e/bee.svg', 'img/e/bell.svg', 'img/e/bicycle.svg', 'img/e/biking.svg', 'img/e/bird.svg', 'img/e/blackcircle.svg', 'img/e/blanket.svg', 'img/e/blossom.svg', 'img/e/blouse.svg', 'img/e/bluecircle.svg', 'img/e/boat.svg', 'img/e/book.svg', 'img/e/books.svg', 'img/e/bottle.svg', 'img/e/bouquet.svg', 'img/e/box.svg', 'img/e/boy.svg', 'img/e/brain.svg', 'img/e/bread.svg', 'img/e/bridge.svg', 'img/e/broccoli.svg', 'img/e/broom.svg', 'img/e/browncircle.svg', 'img/e/bubbletea.svg', 'img/e/buffalo.svg', 'img/e/building.svg', 'img/e/bus.svg', 'img/e/butterfly.svg', 'img/e/cake.svg', 'img/e/calendar.svg', 'img/e/camera.svg', 'img/e/can.svg', 'img/e/candy.svg', 'img/e/cap.svg', 'img/e/car.svg', 'img/e/carrot.svg', 'img/e/cartwheel.svg', 'img/e/cat.svg', 'img/e/catfull.svg', 'img/e/chair.svg', 'img/e/chat.svg', 'img/e/chef.svg', 'img/e/cherries.svg', 'img/e/chess.svg', 'img/e/chick.svg', 'img/e/chicken.svg', 'img/e/chickenleg.svg', 'img/e/chips.svg', 'img/e/cinema.svg', 'img/e/city.svg', 'img/e/clap.svg', 'img/e/classical.svg', 'img/e/clipboard.svg', 'img/e/clock.svg', 'img/e/closedbook.svg', 'img/e/cloud.svg', 'img/e/coaster.svg', 'img/e/coat.svg', 'img/e/coconut.svg', 'img/e/coldface.svg', 'img/e/cooking.svg', 'img/e/couch.svg', 'img/e/cow.svg', 'img/e/crab.svg', 'img/e/crayon.svg', 'img/e/cricket.svg', 'img/e/crocodile.svg', 'img/e/croissant.svg', 'img/e/cup.svg', 'img/e/cupcake.svg', 'img/e/dancing.svg', 'img/e/desk.svg', 'img/e/die.svg', 'img/e/doctor.svg', 'img/e/dog.svg', 'img/e/dogfull.svg', 'img/e/dolphin.svg', 'img/e/door.svg', 'img/e/dove.svg', 'img/e/down.svg', 'img/e/dress.svg', 'img/e/duck.svg', 'img/e/dumpling.svg', 'img/e/ear.svg', 'img/e/egg.svg', 'img/e/elephant.svg', 'img/e/eraser.svg', 'img/e/evening.svg', 'img/e/eyes.svg', 'img/e/face.svg', 'img/e/factory.svg', 'img/e/fallenleaf.svg', 'img/e/farmer.svg', 'img/e/ferris.svg', 'img/e/films.svg', 'img/e/fire.svg', 'img/e/firefighter.svg', 'img/e/fireworks.svg', 'img/e/fish.svg', 'img/e/flagamerica.svg', 'img/e/flagaustralia.svg', 'img/e/flagbritain.svg', 'img/e/flagjapan.svg', 'img/e/flagmalaysia.svg', 'img/e/flagsingapore.svg', 'img/e/flagthailand.svg', 'img/e/flagvietnam.svg', 'img/e/flashlight.svg', 'img/e/flower.svg', 'img/e/flowers.svg', 'img/e/foot.svg', 'img/e/fox.svg', 'img/e/frog.svg', 'img/e/fullmoon.svg', 'img/e/garden.svg', 'img/e/gate.svg', 'img/e/gift.svg', 'img/e/giraffe.svg', 'img/e/girl.svg', 'img/e/globe.svg', 'img/e/glue.svg', 'img/e/goat.svg', 'img/e/goldfish.svg', 'img/e/grandma.svg', 'img/e/grandpa.svg', 'img/e/grapes.svg', 'img/e/greencircle.svg', 'img/e/grinning.svg', 'img/e/guitar.svg', 'img/e/haircut.svg', 'img/e/hamburger.svg', 'img/e/hand.svg', 'img/e/handbag.svg', 'img/e/handshake.svg', 'img/e/hat.svg', 'img/e/head.svg', 'img/e/headache.svg', 'img/e/headphone.svg', 'img/e/hibiscus.svg', 'img/e/hippo.svg', 'img/e/horse.svg', 'img/e/horseride.svg', 'img/e/hospital.svg', 'img/e/hotdrink.svg', 'img/e/hotface.svg', 'img/e/hourglass.svg', 'img/e/house.svg', 'img/e/icecream.svg', 'img/e/island.svg', 'img/e/jam.svg', 'img/e/jeans.svg', 'img/e/jelly.svg', 'img/e/joker.svg', 'img/e/juice.svg', 'img/e/key.svg', 'img/e/kite.svg', 'img/e/kitten.svg', 'img/e/knot.svg', 'img/e/koala.svg', 'img/e/label.svg', 'img/e/lamp.svg', 'img/e/lantern.svg', 'img/e/laptop.svg', 'img/e/leaf.svg', 'img/e/left.svg', 'img/e/lemon.svg', 'img/e/lion.svg', 'img/e/lock.svg', 'img/e/lollipop.svg', 'img/e/lotus.svg', 'img/e/loud.svg', 'img/e/man.svg', 'img/e/mango.svg', 'img/e/meat.svg', 'img/e/medal.svg', 'img/e/microphone.svg', 'img/e/microscope.svg', 'img/e/milk.svg', 'img/e/money.svg', 'img/e/monkey.svg', 'img/e/moon.svg', 'img/e/mooncake.svg', 'img/e/mop.svg', 'img/e/motorbike.svg', 'img/e/mountain.svg', 'img/e/mouse.svg', 'img/e/mouth.svg', 'img/e/muscle.svg', 'img/e/mushroom.svg', 'img/e/music.svg', 'img/e/nauseated.svg', 'img/e/newspaper.svg', 'img/e/noodle.svg', 'img/e/nose.svg', 'img/e/notebook.svg', 'img/e/numbers.svg', 'img/e/nuts.svg', 'img/e/oden.svg', 'img/e/office.svg', 'img/e/openbook.svg', 'img/e/orange.svg', 'img/e/orangecircle.svg', 'img/e/owl.svg', 'img/e/ox.svg', 'img/e/palette.svg', 'img/e/pancakes.svg', 'img/e/panda.svg', 'img/e/parrot.svg', 'img/e/party.svg', 'img/e/pasta.svg', 'img/e/peach.svg', 'img/e/peacock.svg', 'img/e/pear.svg', 'img/e/pen.svg', 'img/e/pencil.svg', 'img/e/pencilcase.svg', 'img/e/penguin.svg', 'img/e/piano.svg', 'img/e/pig.svg', 'img/e/pill.svg', 'img/e/pineapple.svg', 'img/e/pingpong.svg', 'img/e/pink.svg', 'img/e/pizza.svg', 'img/e/plane.svg', 'img/e/plant.svg', 'img/e/plate.svg', 'img/e/playground.svg', 'img/e/police.svg', 'img/e/popcorn.svg', 'img/e/pot.svg', 'img/e/princess.svg', 'img/e/puzzle.svg', 'img/e/question.svg', 'img/e/quiz.svg', 'img/e/rabbit.svg', 'img/e/rainbow.svg', 'img/e/rainy.svg', 'img/e/redcircle.svg', 'img/e/rice.svg', 'img/e/right.svg', 'img/e/river.svg', 'img/e/road.svg', 'img/e/robot.svg', 'img/e/rollerskate.svg', 'img/e/rooster.svg', 'img/e/rose.svg', 'img/e/round.svg', 'img/e/ruler.svg', 'img/e/run.svg', 'img/e/sail.svg', 'img/e/salad.svg', 'img/e/sand.svg', 'img/e/sandwich.svg', 'img/e/scale.svg', 'img/e/scarf.svg', 'img/e/school.svg', 'img/e/scissors.svg', 'img/e/sea.svg', 'img/e/seedling.svg', 'img/e/setsquare.svg', 'img/e/sharpener.svg', 'img/e/sheep.svg', 'img/e/shell.svg', 'img/e/ship.svg', 'img/e/shirt.svg', 'img/e/shoe.svg', 'img/e/shopping.svg', 'img/e/shorts.svg', 'img/e/shrimp.svg', 'img/e/shush.svg', 'img/e/skate.svg', 'img/e/skateboard.svg', 'img/e/sleeping.svg', 'img/e/smile.svg', 'img/e/snake.svg', 'img/e/snowflake.svg', 'img/e/soap.svg', 'img/e/soccer.svg', 'img/e/socks.svg', 'img/e/sparkles.svg', 'img/e/speaker.svg', 'img/e/speaking.svg', 'img/e/sponge.svg', 'img/e/square.svg', 'img/e/stadium.svg', 'img/e/standing.svg', 'img/e/star.svg', 'img/e/starstruck.svg', 'img/e/stop.svg', 'img/e/strawberry.svg', 'img/e/sun.svg', 'img/e/sunflower.svg', 'img/e/sunrise.svg', 'img/e/swimming.svg', 'img/e/syringe.svg', 'img/e/table.svg', 'img/e/taxi.svg', 'img/e/teacher.svg', 'img/e/teapot.svg', 'img/e/teddy.svg', 'img/e/tennis.svg', 'img/e/tent.svg', 'img/e/thanks.svg', 'img/e/thermometer.svg', 'img/e/thinking.svg', 'img/e/thumbsup.svg', 'img/e/tiger.svg', 'img/e/tomato.svg', 'img/e/tooth.svg', 'img/e/top.svg', 'img/e/tower.svg', 'img/e/tractor.svg', 'img/e/traffic.svg', 'img/e/train.svg', 'img/e/tree.svg', 'img/e/trophy.svg', 'img/e/truck.svg', 'img/e/tulip.svg', 'img/e/turtle.svg', 'img/e/tv.svg', 'img/e/umbrella.svg', 'img/e/unicorn.svg', 'img/e/up.svg', 'img/e/van.svg', 'img/e/village.svg', 'img/e/violin.svg', 'img/e/volleyball.svg', 'img/e/walking.svg', 'img/e/water.svg', 'img/e/watermelon.svg', 'img/e/waving.svg', 'img/e/whale.svg', 'img/e/whitecircle.svg', 'img/e/window.svg', 'img/e/windy.svg', 'img/e/woman.svg', 'img/e/worker.svg', 'img/e/writing.svg', 'img/e/yams.svg', 'img/e/yellowcircle.svg', 'img/e/yoga.svg', 'img/e/yogurt.svg', 'img/e/yoyo.svg', 'img/e/zebra.svg', 'img/ai/bia-thu-thach.webp', 'img/ai/bia-tieng-anh.webp', 'img/ai/bia-tieng-viet.webp', 'img/ai/bia-toan.webp', 'img/ai/mit-chao.webp', 'img/ai/mit-cup.webp', 'img/ai/mit-doc-sach.webp', 'img/ai/mit-dong-vien.webp', 'img/ai/mit-vui.webp', 'img/ai/san-dem.webp', 'img/ai/san-ngay-doc.webp', 'img/ai/san-ngay-ngang.webp'];
const SHELL = 'hcm-shell-' + VERSION, MEDIA = 'hcm-media-v1', CDN = 'hcm-cdn-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('hcm-shell-') && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
// Mã nguồn: lấy bản mới trên mạng trước (để luôn được cập nhật), mất mạng thì dùng bản đã lưu.
async function networkFirst(req, key) {
  const c = await caches.open(SHELL);
  try {
    const res = await Promise.race([fetch(req), timeout(6000)]);
    if (res && res.ok) c.put(key || req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(key || req, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}
// Hình, giọng đọc: dùng bản đã lưu nếu có, chưa có thì tải và lưu lại.
async function cacheFirst(req, name) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok) (await caches.open(name)).put(req, res.clone());
  return res;
}
// Thư viện và phông chữ từ CDN: trả bản đã lưu ngay, cập nhật ngầm.
async function staleWhileRevalidate(req) {
  const c = await caches.open(CDN), hit = await c.match(req);
  const net = fetch(req).then((res) => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.endsWith('/sw.js')) return;
    if (req.mode === 'navigate') return e.respondWith(networkFirst(req, './index.html').catch(() => caches.match('./index.html')));
    if (/^\/(audio|img)\//.test(url.pathname)) return e.respondWith(cacheFirst(req, MEDIA));
    return e.respondWith(networkFirst(req));
  }
  if (/(^|\.)(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) return e.respondWith(staleWhileRevalidate(req));
  // Đăng nhập, đồng bộ (Supabase, Google) luôn đi thẳng lên mạng, không lưu.
});

/* Bấm vào thông báo giờ vàng: mở lại ứng dụng */
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => cs.length ? cs[0].focus() : self.clients.openWindow('./'))); });
