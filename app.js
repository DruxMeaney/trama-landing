const toggle = document.querySelector('.menu-button');
const nav = document.querySelector('#navigation');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });
document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });

// Sólo opciones ficticias. El estado vive en memoria y nunca se transmite.
const questions = [
  { id: 'space', group: 'Imagina el lugar', title: '¿Qué lugar visitará el personaje?', hint: 'Elige un escenario inventado para esta prueba.', type: 'single', options: ['Un jardín de lectura', 'Un pequeño museo', 'Un taller creativo'] },
  { id: 'company', group: 'Imagina el lugar', title: '¿Cómo hará la visita?', hint: 'Esta elección puede mostrar una pregunta adicional.', type: 'single', options: ['A solas', 'Con compañía'] },
  { id: 'companion', group: 'Imagina el lugar', title: '¿Quién acompañará al personaje?', hint: 'Esta pregunta aparece por haber elegido «Con compañía».', type: 'single', options: ['Una persona amiga imaginaria', 'Un grupo pequeño imaginario', 'Un guía ficticio'] },
  { id: 'elements', group: 'Dale forma al recorrido', title: '¿Qué encontrará en ese espacio?', hint: 'Selecciona entre una y tres opciones de ejemplo.', type: 'multiple', options: ['Libros', 'Plantas', 'Música', 'Fotografías', 'Objetos de arte'] },
  { id: 'pace', group: 'Dale forma al recorrido', title: '¿Qué ritmo tendrá la visita imaginaria?', hint: 'No hay respuestas correctas o incorrectas.', type: 'single', options: ['Pausado', 'Intermedio', 'Dinámico'] },
  { id: 'format', group: 'Dale forma al recorrido', title: '¿Cómo descubrirá las historias del lugar?', hint: 'Selecciona un formato ficticio para el recorrido.', type: 'select', options: ['Tarjetas breves', 'Un relato ilustrado', 'Un audio imaginario', 'Una combinación de formatos'] },
  { id: 'color', group: 'Completa la escena', title: '¿Qué color tendrá la entrada?', hint: 'Elige un detalle para tu escena inventada.', type: 'single', options: ['Verde bosque', 'Azul profundo', 'Ámbar'] },
  { id: 'enthusiasm', group: 'Completa la escena', title: '¿Cuánto le gustaría ese lugar al personaje?', hint: 'Escala inventada, sin interpretación clínica. Elige un valor de 1 a 5.', type: 'rating', options: ['1 — Poco', '2 — Algo', '3 — Moderadamente', '4 — Mucho', '5 — Muchísimo'] }
];
const root = document.querySelector('#demo-root');
const status = document.querySelector('#demo-status');
const announcement = document.querySelector('#demo-announcement');
const resetDialog = document.querySelector('#reset-dialog');
let state = { stage: 'welcome', index: 0, answers: {}, editing: false, resume: 'question' };
const route = () => questions.filter(q => q.id !== 'companion' || state.answers.company === 'Con compañía');
const answered = value => Array.isArray(value) ? value.length > 0 : typeof value === 'string' && value.length > 0;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const btn = (action, text, style = 'button-dark') => `<button type="button" class="button ${style}" data-action="${action}">${text}</button>`;

function setStage(stage) { state.stage = stage; render(); }
function setAnswer(id, value) {
  state.answers[id] = value;
  if (id === 'company' && value !== 'Con compañía') delete state.answers.companion;
}
function error(message) {
  const el = document.querySelector('#question-error');
  if (el) { el.textContent = message; el.hidden = !message; }
}
function inputOptions(q) {
  const current = state.answers[q.id];
  if (q.type === 'select') return `<select id="question-select" aria-labelledby="question-title" aria-describedby="question-hint question-error"><option value="">Elige una opción</option>${q.options.map(o => `<option value="${escapeHtml(o)}" ${current === o ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('')}</select>`;
  return `<div class="options ${q.type === 'rating' ? 'rating-options' : ''}">${q.options.map((o, i) => {
    const checked = q.type === 'multiple' ? Array.isArray(current) && current.includes(o) : current === o;
    return `<label class="option"><input type="${q.type === 'multiple' ? 'checkbox' : 'radio'}" name="demo-answer" value="${escapeHtml(o)}" ${checked ? 'checked' : ''}><span>${escapeHtml(o)}</span></label>`;
  }).join('')}</div>`;
}
function render(focus = true) {
  const list = route();
  document.querySelectorAll('[data-phase]').forEach(el => {
    const current = state.stage === 'paused' ? state.resume : state.stage;
    if (el.dataset.phase === current) el.setAttribute('aria-current', 'step');
    else el.removeAttribute('aria-current');
  });
  if (state.stage === 'welcome') {
    status.textContent = 'Sin comenzar';
    root.innerHTML = `<div class="welcome-view"><span class="tag">ANTES DE EMPEZAR</span><h3 tabindex="-1" data-focus>Una visita que sólo existe en tu imaginación.</h3><p>Construye un pequeño recorrido para un personaje ficticio. Puedes elegir cualquier opción u omitir las preguntas que prefieras.</p><div class="welcome-facts"><span><strong>7–8</strong> preguntas de ejemplo</span><span><strong>0</strong> respuestas enviadas</span></div><ul class="demo-rules"><li>Todo el contenido de este ejercicio es inventado.</li><li>No introduzcas información personal ni de salud.</li><li>Al recargar o cerrar, tus elecciones desaparecen.</li></ul>${btn('start', 'Comenzar la demostración')}<p class="small-note">Comenzar no constituye consentimiento ni inscripción.</p></div>`;
  } else if (state.stage === 'question') {
    state.index = Math.min(state.index, list.length - 1);
    const q = list[state.index];
    status.textContent = 'En exploración';
    root.innerHTML = `<div class="progress-meta"><span>Pregunta ${state.index + 1} de ${list.length}</span><span>${q.group}</span></div><progress max="${list.length}" value="${state.index + 1}" aria-label="Posición en el recorrido">${state.index + 1} de ${list.length}</progress><form id="demo-form" novalidate><fieldset aria-describedby="question-hint question-error"><legend id="question-title" tabindex="-1" data-focus>${q.title}</legend><p class="question-hint" id="question-hint">${q.hint}</p>${inputOptions(q)}<p id="question-error" class="question-error" role="alert" hidden></p></fieldset><div class="question-actions">${state.index > 0 ? btn('back', 'Anterior', 'button-outline') : '<span></span>'}<button class="button button-dark" type="submit">${state.editing ? 'Volver al resumen' : state.index === list.length - 1 ? 'Revisar mis elecciones' : 'Continuar'}</button></div></form><div class="secondary-actions">${btn('skip', 'Omitir esta pregunta', 'button-text')}${btn('pause', 'Pausar la demo', 'button-text')}${btn('reset', 'Reiniciar', 'button-text')}</div>`;
  } else if (state.stage === 'review') {
    const count = list.filter(q => answered(state.answers[q.id])).length;
    status.textContent = 'En revisión';
    root.innerHTML = `<span class="tag">ANTES DE TERMINAR</span><h3 tabindex="-1" data-focus>Revisa tu recorrido imaginario.</h3><p>${count} de ${list.length} preguntas respondidas. Las demás están marcadas como «Sin responder».</p><dl class="answer-summary">${list.map((q, index) => {
      const value = state.answers[q.id];
      return `<div><dt>${q.title}</dt><dd>${answered(value) ? escapeHtml(Array.isArray(value) ? value.join(', ') : value) : '<span class="unanswered">Sin responder</span>'}</dd><button type="button" data-action="edit" data-index="${index}" aria-label="Editar: ${q.title}">Editar</button></div>`;
    }).join('')}</dl><div class="question-actions">${btn('pause', 'Pausar', 'button-outline')}${btn('finish', 'Finalizar simulación')}</div><p class="small-note">Finalizar no envía tus elecciones ni genera un registro.</p><div class="secondary-actions">${btn('reset', 'Borrar y reiniciar', 'button-text')}</div>`;
  } else if (state.stage === 'paused') {
    status.textContent = 'En pausa';
    root.innerHTML = `<div class="pause-view"><span class="state-symbol" aria-hidden="true">Ⅱ</span><span class="tag">TÓMATE TU TIEMPO</span><h3 tabindex="-1" data-focus>La demostración está en pausa.</h3><p>Puedes continuar donde estabas mientras mantengas esta página abierta. Si recargas o cierras, las elecciones se perderán.</p>${btn('resume', 'Continuar mi recorrido')}<div class="secondary-actions">${btn('reset', 'Borrar y volver al inicio', 'button-text')}</div></div>`;
  } else if (state.stage === 'done') {
    status.textContent = 'Demo finalizada';
    root.innerHTML = `<div class="done-view"><span class="state-symbol" aria-hidden="true">✓</span><span class="tag">RECORRIDO COMPLETADO</span><h3 tabindex="-1" data-focus>Terminaste la demostración.</h3><p>Gracias por explorar la experiencia. <strong>No se envió ninguna respuesta.</strong> Esto no es una inscripción, un consentimiento ni una evaluación.</p><div class="completion-note">Tus elecciones siguen sólo en la memoria de esta página. Puedes revisarlas o borrarlas.</div>${btn('review', 'Ver mis elecciones', 'button-outline')}${btn('reset', 'Borrar y probar otra vez')}<a class="back-home" href="#inicio">Volver al inicio de la página</a></div>`;
  }
  if (focus) {
    const target = root.querySelector('[data-focus]');
    target?.focus({ preventScroll: true });
    if (root.getBoundingClientRect().top < 70 || root.getBoundingClientRect().top > innerHeight * .7) root.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
function advance(skip = false) {
  const q = route()[state.index];
  if (skip) setAnswer(q.id, null);
  else if (!answered(state.answers[q.id])) { error('Elige una opción o pulsa «Omitir esta pregunta».'); return; }
  if (state.editing) { state.editing = false; setStage('review'); }
  else if (state.index < route().length - 1) { state.index++; render(); }
  else setStage('review');
}
root.addEventListener('submit', event => { event.preventDefault(); advance(); });
root.addEventListener('change', event => {
  const input = event.target;
  if (!input.matches('input, select') || state.stage !== 'question') return;
  const q = route()[state.index];
  if (q.type === 'multiple') {
    const values = [...root.querySelectorAll('input:checked')].map(el => el.value);
    if (values.length > 3) { input.checked = false; error('Puedes elegir hasta tres opciones. Desmarca una para elegir otra.'); return; }
    setAnswer(q.id, values);
  } else setAnswer(q.id, input.value);
  error('');
});
root.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  switch (button.dataset.action) {
    case 'start': state.index = 0; setStage('question'); break;
    case 'back': state.index = Math.max(0, state.index - 1); render(); break;
    case 'skip': advance(true); break;
    case 'pause': state.resume = state.stage; setStage('paused'); break;
    case 'resume': setStage(state.resume); break;
    case 'edit': state.index = Number(button.dataset.index); state.editing = true; setStage('question'); break;
    case 'finish': setStage('done'); announcement.textContent = 'Simulación finalizada. No se enviaron respuestas.'; break;
    case 'review': setStage('review'); break;
    case 'reset': resetDialog.showModal(); document.querySelector('#cancel-reset').focus(); break;
  }
});
document.querySelector('#cancel-reset').addEventListener('click', () => resetDialog.close());
document.querySelector('#confirm-reset').addEventListener('click', () => {
  resetDialog.close();
  state = { stage: 'welcome', index: 0, answers: {}, editing: false, resume: 'question' };
  announcement.textContent = 'Se borraron las elecciones. Puedes comenzar una nueva demostración.';
  render();
});
window.addEventListener('pageshow', event => { if (event.persisted) { state = { stage: 'welcome', index: 0, answers: {}, editing: false, resume: 'question' }; render(false); } });
render(false);
