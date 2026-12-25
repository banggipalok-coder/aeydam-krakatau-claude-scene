// main.js — merakit scene. window.renderFrame(f) menggambar frame ke-f secara deterministik (30 fps, 2040 frame).
import * as T from './lib/three.module.js';
import { U, KABUT } from './bahan.js';
import { buatTekstur } from './tekstur.js';
import { buatLangit, buatCahaya } from './langit.js';
import { buatDunia, LAUT } from './dunia.js';
import { buatLetusan, KAWAH } from './letusan.js';
import { Tokoh, Kerumunan } from './karakter.js';
import { tokohPada, duniaPada } from './animasi.js';
import { kameraPada, SHOT, FPS, FRAME, DURASI } from './kamera.js';
import { buatProperti } from './properti.js';
import { buatEfek } from './efek.js';
import { buatPasca, PAJANAN } from './pasca.js';

const LAUT_SURUT = 4.6, CERAH = KABUT.clone(), KELAM = new T.Color(.27, .205, .175), SENJA = new T.Color(.95, .115, .03), MALAM = new T.Color(.030, .034, .055);
async function mulai() {
  const arg = new URLSearchParams(location.search), W = Math.round(+(arg.get('w') || window.LEBAR || 1080) / 4) * 4, H = Math.round(W * 16 / 9 / 4) * 4, kanvas = document.getElementById('c'); kanvas.width = W; kanvas.height = H;
  const r = new T.WebGLRenderer({ canvas: kanvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.info.autoReset = false;
  const adegan = new T.Scene(); adegan.fog = new T.Fog(KABUT, 60, 1150); const kam = new T.PerspectiveCamera(50, W / H, .06, 4000);
  const catat = m => { window.kabar?.(m); }; catat('tekstur…'); await document.fonts?.load?.('40px Anton').catch(() => 0); const tex = await buatTekstur(); U.derau.value = tex.derau;
  catat('awan…'); const langit = buatLangit(r, adegan), cahaya = buatCahaya(adegan); catat('dunia…'); const dunia = buatDunia(adegan, tex), letusan = buatLetusan(adegan, W, H), laut = dunia.laut.u;
  const properti = await buatProperti(adegan, tex), tokoh = Object.fromEntries(['hero', 'polisi', 'pelaut', 'pekerja'].map(n => [n, new Tokoh(adegan, n, PAJANAN)])), kerumunan = new Kerumunan(adegan, PAJANAN), efek = buatEfek(adegan, tex, []), pasca = buatPasca(r, W, H);
  window.renderFrame = f => {
    const t = f / FPS, K0 = kameraPada(t), K = window.UJI?.[f] || K0, S = K0.S; U.waktu.value = t; kam.position.set(...K.pos); kam.up.set(Math.sin(K.roll || 0), Math.cos(K.roll || 0), 0); kam.fov = K.fov; kam.lookAt(...K.lihat); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    const P = tokohPada(t), D = duniaPada(t), ada = Object.keys(tokoh).filter(n => P[n]).map(n => P[n]); for (const n in tokoh) tokoh[n].atur(P[n], kam); kerumunan.atur(P.kerumunan, kam);
    // suasana: cerah -> abu gelap -> senja merah -> malam; kabut, langit, laut, dan cahaya bergerak bersama
    const mlm = Math.max(0, (D.gelap - .7) / .3); KABUT.copy(CERAH).lerp(KELAM, Math.min(1, D.gelap * 2.8)).lerp(MALAM, mlm).lerp(SENJA, D.merah); adegan.fog.color.copy(KABUT); const gl = Math.min(1, D.gelap * 2.1); cahaya.nada(gl, D.merah, mlm); cahaya.fokus(S.fokus, S.R); langit.set(t + 40, gl, D.merah, D.senja, mlm); laut.uSt.value.set(gl, D.merah, mlm);
    dunia.laut.o.position.y = LAUT - LAUT_SURUT * D.surut; laut.uSu.value = 66 * D.surut; dunia.uL.value = LAUT - LAUT_SURUT * D.surut; laut.uG.value.set(...(D.cincin || [0, 0, 1, 0])); laut.uKp.value.set(...(D.jejak || [0, 0, 1, 0])); laut.uP.value.set(...(D.kakiPulau || [0, -700, 150, D.L.pulau && !D.L.runtuh ? 1 : 0])); dunia.hutan.visible = !!D.hutan; dunia.laut.o.visible = !D.hutan;
    letusan.set(D.L, t); properti(D, t); if (D.L.awan) { D.L.awan.pusat ??= KAWAH; D.L.awan.gelap = Math.max(D.L.awan.gelap || 0, gl * .6); } letusan.awan.gambar(r, kam, D.L.awan, t);
    efek(t, kam, ada[0]?.pos[1] ?? Math.max(0, K.pos[1] - 2.4), ada.map(q => new T.Vector3(q.pos[0], q.pos[1] + 1.6, q.pos[2])), D);
    const o = ada[0]?.pos, z = o ? kam.position.distanceTo(new T.Vector3(o[0], o[1] + 1.5, o[2])) : 60; r.info.reset(); pasca(adegan, kam, { fokus: z, tajam: S.tajam ? .55 * S.tajam : 0, kilat: D.kilat || 0 });
  };
  window.ADEGAN = adegan; window.INFO = { FRAME, FPS, DURASI, SHOT, r }; catat(''); window.ready = true;
  if (!arg.has('w') && !window.TANPA_PUTAR) { let a = null; const main = n => { a ??= n; window.renderFrame(((n - a) / 1000 * FPS) % FRAME); requestAnimationFrame(main); }; requestAnimationFrame(main); }   // pratinjau langsung di peramban ber-GPU
}
mulai().catch(e => { window.err = String(e.stack || e); console.log('ERR ' + window.err); window.kabar?.('Gagal: ' + e.message); });
