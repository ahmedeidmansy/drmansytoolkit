/* Language registry. English and Arabic are built in (app.js). Every other language is a pack file
   (lang-xx.js) that calls OrthoLangs.add(). A pack may hold only some strings: anything missing falls back
   to English, string by string. Packs marked machine:true show a visible "machine-translated, unreviewed"
   banner. Dosing pages are always shown in English until a pack is reviewed. */
(function (root) {
  var L = root.OrthoLangs = { list: [], packs: {}, dosingIds: ['lamax', 'txarenal'] };
  L.add = function (meta, pack) {
    if (L.packs[meta.code]) return;
    L.list.push(meta); L.packs[meta.code] = pack || { ui: {}, strings: {} };
  };
  L.meta = function (code) { for (var i = 0; i < L.list.length; i++) if (L.list[i].code === code) return L.list[i]; return null; };
  L.add({ code: 'en', name: 'English', dir: 'ltr', machine: false }, { ui: {}, strings: {} });
  L.add({ code: 'ar', name: 'العربية', dir: 'rtl', machine: false }, { ui: {}, strings: {} });
})(typeof window !== 'undefined' ? window : globalThis);
