/* GAYA SERAGAM 1.4: mode terang dan gelap.
   1. Mode mengikuti setelan perangkat sampai pengguna memilih sendiri, lalu pilihannya diingat di browser itu.
   2. Setiap unsur dengan atribut data-gs-ganti-mode menjadi tombol ganti mode.
   3. Kalau halaman belum punya tombol itu, satu tombol dipasang otomatis di pojok kanan bawah.
   Aman dipakai bersama blok jembatan: kalau skrip blok itu ada, berkas ini hanya mengerjakan nomor 3. */
(function () {
  var R = document.documentElement, KUNCI = 'gs-mode', pilihan = null;
  var Q = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
  try { pilihan = localStorage.getItem(KUNCI); } catch (e) {}

  function pasang() {
    var gelap = pilihan ? pilihan === 'gelap' : !!(Q && Q.matches);
    var t = document.querySelector('meta[name="theme-color"]');
    R.setAttribute('data-gs-mode', gelap ? 'gelap' : 'terang');
    if (t) t.content = gelap ? '#000000' : '#FFFFFF';
    try { window.dispatchEvent(new Event('gs-mode')); } catch (e) {}
  }

  function siap() {
    if (!window.gsWarna) {
      pasang();
      if (Q && Q.addEventListener) Q.addEventListener('change', function () { if (!pilihan) pasang(); });
      document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('[data-gs-ganti-mode]')) return;
        pilihan = R.getAttribute('data-gs-mode') === 'gelap' ? 'terang' : 'gelap';
        try { localStorage.setItem(KUNCI, pilihan); } catch (x) {}
        pasang();
      });
    }
    if (document.querySelector('[data-gs-ganti-mode]')) return;
    if (!getComputedStyle(R).getPropertyValue('--gs-garis-bulan').trim()) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gs-mode gs-mode-apung';
    b.setAttribute('data-gs-ganti-mode', '');
    b.setAttribute('aria-label', 'Ganti mode terang atau gelap');
    document.body.appendChild(b);
  }

  if (!window.gsWarna) pasang();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', siap); else siap();
})();
