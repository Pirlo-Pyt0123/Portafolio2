// Lo que comparten el servidor y el navegador (sin "use client").

/** Evento para volver a ver la intro (comando "present" y enlace del pie). */
export const REPLAY = "ver-intro";

/** Decide si toca mostrarla: una vez por visita, y no si se llega a una sección. */
export const INTRO_SCRIPT = `try{var d=document.documentElement;
if(!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro")){
d.dataset.intro="on";
setTimeout(function(){if(!d.dataset.introReady)delete d.dataset.intro},8000)}}catch(e){}`;
