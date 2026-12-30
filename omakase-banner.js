(function () {

  // Tampil hanya 1 Des - 31 Jan (WIB), sama dengan kunci menu
  var md = new Date(Date.now() + 7 * 36e5).toISOString().slice(5, 10);
  var host = document.getElementById("omk-banner");
  if (!host || (md < "12-01" && md > "01-31")) return;

  var f = document.createElement("link");
  f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;900&family=Fuzzy+Bubbles:wght@700&display=swap";
  document.head.appendChild(f);

  // penuhi lebar kolom Carrd di HP maupun desktop
  host.style.cssText = "display:block;position:relative;max-width:none;min-width:0;flex:none;margin:0";
  host.attachShadow({ mode: "open" }).innerHTML = `
<style>
*{box-sizing:border-box;margin:0;padding:0}
.b{container-type:inline-size;width:100%;margin:0;background:transparent;color:#fff;font:500 1rem/1.55 Archivo,system-ui,sans-serif;text-align:left;overflow:hidden}
.s{height:24px;background:repeating-conic-gradient(#f3efe4 0 25%,transparent 0 50%) 0 0/24px 24px}
.in{max-width:max(960px,54em);margin:0 auto;padding:26px 20px}
.j{font:700 1.1em 'Fuzzy Bubbles',cursive;color:#ffd75e}
h2{font:900 clamp(34px,11cqw,62px)/.92 Archivo,system-ui,sans-serif;letter-spacing:-.04em;text-transform:uppercase;margin:6px 0 12px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:16px;margin:26px 4px}
.c{color:#000144;background:#cfe6f2;border-radius:10px;padding:8px;transform:rotate(-2deg);box-shadow:5px 5px 0 #ffd75e}
.c+.c{background:#d8d9fb;transform:rotate(2deg)}
.f{height:100%;border:2px solid #000144;border-radius:6px;padding:18px 12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}
.f i{font-style:normal;font-size:30px;line-height:1}
.f b{font:900 clamp(1.1em,2.5cqw,1.35em)/1.05 Archivo,system-ui,sans-serif;text-transform:uppercase;letter-spacing:-.02em}
.f span{font-size:1em}
.f em{margin-top:auto;font:700 1em 'Fuzzy Bubbles',cursive}
a{display:block;background:#ffd75e;color:#000144;text-align:center;text-decoration:none;font-weight:900;font-size:1em;padding:16px;border-radius:2px}
a:hover{background:#fff}a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@container (min-width:52em){.in{padding:34px 30px}.g{display:grid;grid-template-columns:5fr 7fr;gap:28px;align-items:center}h2{font-size:62px}}
@container (max-width:34em){.cards{grid-template-columns:minmax(0,1fr);gap:20px}.in{padding:22px 16px}}
.btn{display:flex;flex-wrap:wrap;gap:10px}.btn a{flex:1 1 220px}
a.x{background:transparent;color:#ffd75e;box-shadow:inset 0 0 0 2px #ffd75e}a.x:hover{color:#000144}
</style>
<div class="b"><div class="s"></div><div class="in">
<div class="g"><div>
<p class="j">任せ屋、 OMAKASE! Surprise Me</p>
<h2>Seasonal<br>Package</h2>
<p>Dua spread Omakase untuk membuka tahun baru. Cuma bisa dipesan 1 Desember sampai 31 Januari.</p>
</div>
<div class="cards">
<div class="c"><div class="f"><i>✦</i><b>Somewhere I’ve Never Been</b><span>Awal baru, pertumbuhan diri, dan berbagai kemungkinan.</span><em>8 kartu<br>Rp 111.000</em></div></div>
<div class="c"><div class="f"><i>☾</i><b>Whatever Will Be, Will Be</b><span>Kejutan, kesempatan, dan waktu yang tepat dari semesta.</span><em>8 kartu<br>Rp 111.000</em></div></div>
</div>
</div>
<p style="margin-bottom:14px">Chat kami dulu. Kalau udah sepakat, kami kirim form ordernya. Form harus diisi paling lambat 31 Januari, ya.</p>
<div class="btn"><a href="https://t.me/omakaseya" target="_blank" rel="noopener">Chat lewat Telegram</a>
<a class="x" href="https://x.com/_omakaseya" target="_blank" rel="noopener">Chat lewat Twitter</a></div>
</div><div class="s"></div></div>`;

  // Lebarkan sampai tepi layar, apa pun lebar kolom Carrd-nya
  function full() {
    host.style.left = "0px";
    host.style.width = document.documentElement.clientWidth + "px";
    if (host.offsetParent) host.style.left = -host.getBoundingClientRect().left + "px";
  }
  full();
  window.addEventListener("resize", full);
  window.addEventListener("load", full);
  if (window.ResizeObserver) new ResizeObserver(full).observe(host.parentNode);   // saat section Carrd baru dibuka
})();
