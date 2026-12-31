/* Abre y arma archivos .docx y .xlsx dentro del navegador, sin internet. */
(function () {
  const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const pasa = async (b, st) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(st)).arrayBuffer());
  async function abre(b) {
    const v = new DataView(b.buffer, b.byteOffset, b.length); let e = b.length - 22; while (v.getUint32(e, true) !== 0x06054b50) e--;
    let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true), o = {};
    for (let i = 0; i < n; i++) {
      const met = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
      const nom = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl)), d = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true), dat = b.subarray(d, d + cs);
      if (!nom.endsWith('/')) o[nom] = met ? await pasa(dat, new DecompressionStream('deflate-raw')) : dat.slice();
      p += 46 + nl + xl + cl;
    }
    return o;
  }
  async function arma(o, tipo) {
    const par = [], cen = []; let pos = 0, n = 0;
    for (const nom in o) {
      const b = typeof o[nom] === 'string' ? new TextEncoder().encode(o[nom]) : o[nom], img = /\.(png|jpe?g|gif)$/i.test(nom), z = img ? b : await pasa(b, new CompressionStream('deflate-raw'));
      const nb = new TextEncoder().encode(nom), c = crc(b), h = new DataView(new ArrayBuffer(46));
      const pon = (o0) => { h.setUint16(o0, 20, true); h.setUint16(o0 + 2, 0x800, true); h.setUint16(o0 + 4, img ? 0 : 8, true); h.setUint16(o0 + 6, 0, true); h.setUint16(o0 + 8, 0x5c21, true); h.setUint32(o0 + 10, c, true); h.setUint32(o0 + 14, z.length, true); h.setUint32(o0 + 18, b.length, true); h.setUint16(o0 + 22, nb.length, true); h.setUint16(o0 + 24, 0, true); };
      h.setUint32(0, 0x04034b50, true); pon(4); par.push(new Uint8Array(h.buffer.slice(0, 30)), nb, z);
      h.setUint32(0, 0x02014b50, true); h.setUint16(4, 20, true); pon(6); h.setUint16(32, 0, true); h.setUint16(34, 0, true); h.setUint16(36, 0, true); h.setUint32(38, 0, true); h.setUint32(42, pos, true);
      cen.push(new Uint8Array(h.buffer.slice(0)), nb); pos += 30 + nb.length + z.length; n++;
    }
    const cl = cen.reduce((a, x) => a + x.length, 0), f = new DataView(new ArrayBuffer(22)); f.setUint32(0, 0x06054b50, true); f.setUint16(8, n, true); f.setUint16(10, n, true); f.setUint32(12, cl, true); f.setUint32(16, pos, true);
    return new Blob([...par, ...cen, new Uint8Array(f.buffer)], { type: tipo });
  }
  const de64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  window.ZIP = { abre, arma, de64, texto: b => new TextDecoder().decode(b) };
})();
