(function () {
  var FRAMES = [
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2260.00%22 cy=%2232.00%22 r=%224.20%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2256.25%22 cy=%2236.50%22 r=%224.70%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2246.00%22 cy=%2239.79%22 r=%225.07%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232.00%22 cy=%2241.00%22 r=%225.20%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2218.00%22 cy=%2239.79%22 r=%225.07%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%227.75%22 cy=%2236.50%22 r=%224.70%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%224.00%22 cy=%2232.00%22 r=%224.20%22 fill=%22%23F472B6%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%227.75%22 cy=%2227.50%22 r=%223.70%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2218.00%22 cy=%2224.21%22 r=%223.33%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2232.00%22 cy=%2223.00%22 r=%223.20%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2246.00%22 cy=%2224.21%22 r=%223.33%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cg transform=%22rotate%28-20 32 32%29%22%3E%3Cpath d=%22M4 32A28 9 0 0 1 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3Ccircle cx=%2256.25%22 cy=%2227.50%22 r=%223.70%22 fill=%22%23F472B6%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2214%22 fill=%22%238B5CF6%22/%3E%3Cpath d=%22M4 32A28 9 0 0 0 60 32%22 fill=%22none%22 stroke=%22%2322D3EE%22 stroke-width=%224%22/%3E%3C/g%3E%3C/svg%3E"
];
  var INTERVAL = 150;
  var link = document.querySelector('link[rel="icon"]');
  document.querySelectorAll('link[rel~="icon"]').forEach(function (el) {
    if (el !== link) el.remove();
  });
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    document.head.appendChild(link);
  }
  // atualiza o ícone da aba e os planetas da página (navbar)
  function show(frame) {
    link.href = frame;
    document.querySelectorAll('img[data-planet]').forEach(function (img) { img.src = frame; });
  }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show(FRAMES[3]);
    return;
  }
  var i = 0, timer = null;
  function tick() { show(FRAMES[i]); i = (i + 1) % FRAMES.length; }
  function start() { if (!timer) { tick(); timer = setInterval(tick, INTERVAL); } }
  function stop() { clearInterval(timer); timer = null; }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  start();
})();