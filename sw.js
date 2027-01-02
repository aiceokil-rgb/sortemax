// 고칠 때마다 아래 v 를 올린다(index.html 의 APP_VERSION · novidades.json 맨 앞 판 · baixar #ver 와 같게). 안 올리면 설치한 사람에게 새 판이 안 감.
// 화면 파일은 kit 공용 워커(dk-sw)가 "꽂힌 판"에서 꺼낸다 — 새 판은 [업데이트]를 누를 때 들어간다 [KIL 1227]
importScripts('/kit/dk-sw.js?v=1810');
var VER = '2.5.47';
dkSW({
  app: 'sortemax', v: VER,
  // 페이지가 실제로 부르는 주소 그대로(?v 포함). js 는 빠짐없이
  shell: ['/', '/index.html', '/manifest.json', '/kit/duriup-kit.js?v=1810', '/kit/dk-copia.js?v=101',
    '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-192.png', '/icons/maskable-512.png',
    '/icons/duriup-yt.png', '/icons/cinema-ballad.jpg', '/icons/qr-baixar.svg'],
  old: function (k) { return /^sortemax-v\d+$/.test(k); },   // 옛 셸 캐시만 지움
  // 당첨 결과·광고 목록은 늘 새로 받음(워커가 건드리지 않음 — 실패는 앱이 직접 처리)
  live: function (u) { return /^\/data\//.test(u.pathname) || u.pathname === '/house-ads.json'; }
});

// 아직 열려 있는 옛 화면(2.5.28 까지)이 판을 물으면 답해 준다 — 그 화면의 "새 버전" 띠가 떠서 넘어올 수 있게
self.addEventListener('message', function (e) {
  if (e.data === 'ver' && e.ports[0]) e.ports[0].postMessage(VER);
});

// 글꼴(다른 사이트 — dk-sw 는 안 건드림): 한 번 받은 것은 인터넷 없이도 그대로
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  e.respondWith(caches.open('sortemax-font').then(function (c) {
    return c.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        if (res.ok) c.put(e.request, res.clone());
        return res;
      });
    });
  }));
});
