// KOPFNUSS – „Rund um die Welt“ = Welt & Reisen + Erdkunde
(() => {
const Q = window.QUESTIONS;
Q.mc.welt = (Q.mc.welt || []).concat(Q.mc.erdkunde || []);
if (Q.sort) Q.sort.welt = (Q.sort.welt || []).concat(Q.sort.erdkunde || []);
})();
