/* Saisie hors connexion des lanceurs (24/12/2026).
   L'application Google ne peut pas s'ouvrir sans réseau : le lanceur garde donc sur la tablette une copie de sa page
   et un double des saisies qui attendent d'être envoyées. Rien ne part vers Internet depuis ce fichier.
   Source : 2_Lanceurs_PWA\outils_test_lanceur\hors_ligne.js (copié dans les lanceurs). */
window.MDBHorsLigne = (function () {
  'use strict';
  var base = null;
  function idb() {
    return base || (base = new Promise(function (ok) {
      try {
        var r = indexedDB.open('mdb_lanceur_hl', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('enr'); };
        r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ok(null); };
      } catch (e) { ok(null); }
    }));
  }
  function op(mode, f) {
    return idb().then(function (db) {
      if (!db) return undefined;
      return new Promise(function (ok) { var t = db.transaction('enr', mode), q = f(t.objectStore('enr')); t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { ok(undefined); }; });
    });
  }
  function cle(id, k) { return id + '#' + k; }
  function lire(id, pre) {
    return idb().then(function (db) {
      if (!db) return [];
      return new Promise(function (ok) {
        var out = [], d = cle(id, pre), c = db.transaction('enr', 'readonly').objectStore('enr').openCursor(IDBKeyRange.bound(d, d + '\uffff'));
        c.onsuccess = function () { var x = c.result; if (!x) { ok(out); return; } out.push({ k: String(x.key).slice(id.length + 1), v: x.value }); x.continue(); };
        c.onerror = function () { ok(out); };
      });
    });
  }
  var FAUX = '<script>window.MDB_HORS_LIGNE=true;window.google={script:{run:{}}};<\/script>';
  return {
    /* message de l'application « id » (émetteur déjà vérifié par le lanceur) ; vrai si le message concernait la saisie hors connexion */
    message: function (ev, id) {
      var m = ev.data, rep = function (o) { try { ev.source.postMessage(o, ev.origin); } catch (e) { } };
      if (!m || typeof m.geotec !== 'string' || m.geotec.indexOf('hl-') !== 0) return false;
      if (m.geotec === 'hl-bonjour') op('readonly', function (s) { return s.get(cle(id, '!page')); }).then(function (p) { rep({ geotec: 'hl-la', page: p ? p.v : '' }); });
      else if (m.geotec === 'hl-poser' && typeof m.k === 'string') op('readwrite', function (s) { return s.put(m.v, cle(id, m.k)); });
      else if (m.geotec === 'hl-oter' && typeof m.k === 'string') op('readwrite', function (s) { return s.delete(cle(id, m.k)); });
      else if (m.geotec === 'hl-page' && typeof m.html === 'string' && /<head>/.test(m.html)) op('readwrite', function (s) { return s.put({ v: String(m.v || ''), html: m.html }, cle(id, '!page')); });
      else if (m.geotec === 'hl-lire' && typeof m.pre === 'string') lire(id, m.pre).then(function (l) { l.forEach(function (x) { rep({ geotec: 'hl-enr', k: x.k, v: x.v }); }); rep({ geotec: 'hl-fin' }); });
      return true;
    },
    /* copie de la page prête à être affichée (srcdoc) ; '' si l'application n'a jamais été préparée */
    page: function (id) { return op('readonly', function (s) { return s.get(cle(id, '!page')); }).then(function (p) { return p && p.html ? p.html.replace('<head>', '<head>' + FAUX) : ''; }); },
    /* émetteur = copie hors connexion : page du lanceur lui-même */
    copieLocale: function (ev, cadre) { return !!cadre && cadre.dataset.horsLigne === '1' && ev.source === cadre.contentWindow && ev.origin === location.origin; }
  };
})();
