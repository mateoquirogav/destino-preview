/* Precios, tachados y talles leídos de Tiendanube el 30 y 31/12/2026.
   id, categoría, nombre, precio, tachado (0 = sin tachado), talles, dirección, orden de fotos */
var P = (function () {
  var S = 'https://destinoclothes.mitiendanube.com/productos/';
  function n(a, b) { var r = []; for (; a <= b; a += 2) r.push(String(a)); return r }
  var SX = ['S', 'M', 'L', 'XL'], MX = ['M', 'L', 'XL'];
  return [
    ['o1', 'camperas', 'Chaqueta wear BoxyFit', 85625, 130000, SX, 'chaqueta-wear-boxyfit-p4g2n', [0, 1, 2, 3]],
    ['o2', 'pantalones', 'Jean Saint BaggyFit', 74900, 110000, ['38', '40'], 'pantalon-saint-baggy-fr308', [1, 0, 2, 3]],
    ['o4', 'camperas', 'Campera rider escocés Boxyfit', 94900, 130000, SX, 'campera-corderoy-regularfit-y3a86', [0, 1, 2, 3]],
    ['o6', 'camperas', 'Campera caníbal RegularFit', 110000, 150000, SX, 'campera-canibal-regularfit-1nfqp', [0, 1, 2]],
    ['e0', 'camperas', 'Campera Fulham gris RegularFit', 85625, 110000, MX, 'campera-fulham-gris-regularfit-1i7gs', [0, 1, 2, 3]],
    ['e1', 'pantalones', 'Jean real camoo BaggyFit', 87499, 110000, n(36, 50), 'jean-camuflado-hoss-baggy-yvmyg', [1, 0, 2, 3]],
    ['e2', 'pantalones', 'Jean itachi BaggyFit', 87499, 110000, n(36, 52), 'jean-saint-baggy-1yqus', [1, 0, 2, 3]],
    ['e3', 'pantalones', 'Jean vector BaggyFit', 74900, 99000, n(36, 46), 'pantalon-circusmaximus-importado-baggy-yjlib', [0, 1, 2, 3]],
    ['e5', 'pantalones', 'Jean XIX superbaggyfit', 73500, 90000, n(38, 48), 'jean-xix-superbaggyfit-rlr07', [0, 1, 3]],
    ['e6', 'pantalones', 'Jean Albion BaggyFit', 69900, 89900, n(38, 46), 'jean-albion-baggyfit-10nxv', [1, 0, 2, 3]],
    ['b0', 'bermudas', 'Bermuda chains 3/4', 79900, 90000, n(38, 52), 'bermuda-chains-3-4-1ujew', [0, 1, 2]],
    ['b1', 'bermudas', 'Bermuda badglory red 3/4', 74900, 90000, SX, 'bermuda-badglory-red-3-4-ek0yj', [0, 1, 2]],
    ['b2', 'bermudas', 'Bermuda Kai 3/4', 73500, 79900, n(38, 46), 'bermuda-kai-3-4-46s0u', [0, 1, 2]],
    ['b3', 'bermudas', 'Bermuda smoke 3/4', 74900, 95000, n(38, 48), 'bermuda-smoke-3-4-1dlah', [0, 1, 2]],
    ['r0', 'remeras', 'Remera darknegro boxyfit', 49900, 0, SX, 'remera-darknegro-boxyfit-1o03f', [0, 1, 2]],
    ['r1', 'remeras', 'Remera darkroja boxyfit', 43750, 0, SX, 'remera-darkroja-boxyfit-1r9eo', [0, 1, 2]],
    ['r2', 'remeras', 'Remera chrome wash RegularFit', 73000, 90000, MX, 'remera-chrome-wash-regularfit-1b6sz', [0, 1, 2]],
    ['r3', 'remeras', 'Remera sincere white RegularFit', 73000, 89000, MX, 'remera-sincere-white-regularfit-7178v', [0, 1, 2]],
    ['d0', 'deportivo', 'Trackpant Fulham gris BaggyFit', 85625, 100000, MX, 'trackpant-fulham-gris-baggyfit-16697', [0, 1, 2]],
    ['d1', 'deportivo', 'Trackpant Fulham negro BaggyFit', 85625, 100000, MX, 'trackpant-fulham-negro-baggyfit-6ax5r', [0, 1, 2]],
    ['d2', 'deportivo', 'Rompevientos crotes BaggyFit', 85625, 120000, MX, 'rompevientos-concreto-ancho-1j1wc', [0, 1, 2]],
    ['d3', 'deportivo', 'Joggin faith BaggyFit', 79900, 95000, SX, 'jean-smoks-baggy', [0, 1, 2]]
  ].map(function (x) {
    return { id: x[0], c: x[1], n: x[2], p: x[3], o: x[4], t: x[5], u: S + x[6] + '/', f: x[7] };
  });
})();
