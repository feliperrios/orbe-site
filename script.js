// ---------- Textos em inglês (o português já está no index.html) ----------
const EN = {
  docTitle: 'Orbe · Small products, big routines',
  docDesc: 'Orbe brings together simple apps to organize your routine. Meet FitFlow, E-Travel, the Dashboard and Doses.',
  logoAria: 'Orbe, home page',
  navAria: 'Main',
  langAria: 'Language',
  navProducts: 'Products',
  navAbout: 'About',
  navContact: 'Contact',
  ctaLogin: 'Open dashboard',
  heroTitle: 'Small products, big routines.',
  heroText: 'Orbe brings together simple apps to organize your routine: workouts, nutrition, travel, bills and shopping.',
  ctaTrial: 'Create a free account',
  trialNote: 'Testing phase: no card and no time limit. After 30 days in a row without access, a 60-day period starts; then the modules are locked and your data is kept.',
  menuAria: 'Menu',
  ffText: 'Clients, personal trainers and nutritionists connected in one app.',
  etText: 'Trip expenses and itinerary, even offline.',
  aboutTitle: 'Each product solves one problem, and solves it well.',
  aboutText: "Orbe is the home of the apps I'm building. It started with FitFlow, for people who live and breathe training and nutrition, then came E-Travel, for people who love to travel, Doses, to remember your medicines, and the Dashboard, which brings it all together. They are all in beta.",
  contactTitle: 'Want to talk about the products?',
  contactText: 'Send a message with your question, suggestion or app idea.',
  closeAria: 'Close video',
  privacy: 'Privacy',
  terms: 'Terms',
  painelNome: 'Dashboard',
  pnText: 'Your apps in one place, with calendar and tasks.',
  dsText: 'The time of each medicine.',
  fiText: 'Bills, spending and goals, inside the Dashboard.',
  coTitle: 'Shopping',
  coText: 'Lists and split bills, inside the Dashboard.',
  ecTitle: 'Office',
  ecText: 'Projects and tasks, inside the Dashboard.',
  abrirApp: 'Open',
  verVideo: 'Watch the video',
  fiTitle: 'Finance',
  soonTitle: 'Coming soon',
  eb1n: 'Nutritionist',
  eb1: 'Appointments, calendar and patients in one place.',
  eb2n: 'Personal trainer',
  eb2: 'Clients, workouts and assessments.',
  eb3n: 'Books',
  eb3: 'Reading clubs with a ranking.',
  eb5n: 'Calendar',
  eb5: 'Appointments from every module.',
  eb6n: 'Yoga',
  eb6: 'Your yoga practice.',
  eb7n: 'Pilates',
  eb7: 'Your pilates practice.',
  uiTreino: 'Chest and triceps',
  uiEx1: 'Bench press',
  uiEx2: 'Incline fly',
  uiEx3: 'Rope pushdown',
  uiEx4: 'Bench dip',
  uiViagem: 'Lisbon and Porto',
  uiDia: 'Day 3 of 7',
  uiL1: 'Belém Tower',
  uiL2: 'Jerónimos Monastery',
  uiL4: 'São Jorge Castle',
  uiHoje: 'Today',
  uiTarefas: 'Tasks',
  uiA1: 'Workout, 18:00',
  uiA2: 'Medicine, 21:00',
  uiT1: 'Pay the internet bill',
  uiT2: 'Buy coffee',
  uiC1: 'Rent',
  uiC2: 'Internet',
  uiC3: 'Phone',
  uiV1: '€930.00',
  uiV2: '€45.00',
  uiPaga: 'paid',
  uiM1: 'Coffee',
  uiM2: 'Rice',
  uiM3: 'Olive oil',
  chText: 'Your recipes, their cost and step-by-step cooking, inside the Dashboard.',
  uiCh1: '€0.60',
  uiCh2: 'Mushrooms',
  uiCh3: '€2.40',
  uiCh4: 'Parmesan',
  uiCh5: '€1.10',
};

// Cada produto: vídeo, capa, textos da janela e link, nos dois idiomas
const PRODUCTS = {
  fitflow: {
    name: 'FitFlow',
    url: 'https://fitflow.orbehub.app',
    pt: { video: '/assets/fitflow-apresentacao.mp4', poster: '/assets/fitflow-capa.jpg',
          text: 'Treino, dieta e acompanhamento num lugar só.', cta: 'Acessar o FitFlow →', aria: 'Vídeo de apresentação do FitFlow' },
    en: { video: '/assets/fitflow-presentation-en.mp4', poster: '/assets/fitflow-cover-en.jpg',
          text: 'Workouts, nutrition and coaching in one place.', cta: 'Go to FitFlow →', aria: 'FitFlow intro video' },
  },
  etravel: {
    name: 'E-Travel',
    url: 'https://e-travel.orbehub.app',
    pt: { video: '/assets/etravel-apresentacao.mp4', poster: '/assets/etravel-capa.jpg',
          text: 'Os gastos e o roteiro da sua viagem num lugar só.', cta: 'Acessar o E-Travel →', aria: 'Vídeo de apresentação do E-Travel' },
    en: { video: '/assets/etravel-presentation-en.mp4', poster: '/assets/etravel-cover-en.jpg',
          text: 'Your trip expenses and itinerary in one place.', cta: 'Go to E-Travel →', aria: 'E-Travel intro video' },
  },
  painel: {
    name: 'Painel',
    url: 'https://painel.orbehub.app',
    pt: { video: '/assets/painel-apresentacao.mp4', poster: '/assets/painel-capa.jpg',
          text: 'Todos os seus apps num lugar só, com agenda e tarefas.', cta: 'Acessar o painel →', aria: 'Vídeo de apresentação do Painel' },
    en: { video: '/assets/painel-presentation-en.mp4', poster: '/assets/painel-cover-en.jpg',
          text: 'All your apps in one place, with calendar and tasks.', cta: 'Open the dashboard →', aria: 'Dashboard intro video' },
  },
  doses: {
    name: 'Doses',
    url: 'https://doses.orbehub.app',
    pt: { video: '/assets/doses-apresentacao.mp4', poster: '/assets/doses-capa.jpg',
          text: 'Lembra e registra seus remédios. Não substitui a orientação médica.', cta: 'Acessar o Doses →', aria: 'Vídeo de apresentação do Doses' },
    en: { video: '/assets/doses-presentation-en.mp4', poster: '/assets/doses-cover-en.jpg',
          text: 'Reminds you and logs your medicines. Not a substitute for medical advice.', cta: 'Go to Doses →', aria: 'Doses intro video' },
  },
  financeiro: {
    name: 'Financeiro',
    url: 'https://painel.orbehub.app',
    pt: { video: '/assets/financeiro-apresentacao.mp4', poster: '/assets/financeiro-capa.jpg',
          text: 'Contas, gastos e metas dentro do painel.', cta: 'Acessar o painel →', aria: 'Vídeo de apresentação do Financeiro' },
    en: { video: '/assets/financeiro-presentation-en.mp4', poster: '/assets/financeiro-cover-en.jpg',
          text: 'Bills, spending and goals inside the dashboard.', cta: 'Open the dashboard →', aria: 'Financeiro intro video' },
  },
};

// Guarda o português original de cada elemento para poder voltar
const PT = {};
document.querySelectorAll('[data-i18n]').forEach(el => { PT[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll('[data-i18n-html]').forEach(el => { PT[el.dataset.i18nHtml] = el.innerHTML; });
document.querySelectorAll('[data-i18n-aria]').forEach(el => { PT[el.dataset.i18nAria] ??= el.getAttribute('aria-label'); });
PT.docTitle = document.title;
PT.docDesc = document.querySelector('meta[name="description"]').content;

const video = document.getElementById('product-video');
const modal = document.getElementById('video-modal');
let lang = 'pt';
let current = null; // produto aberto na janela

function fillModal() {
  if (!current) return;
  const p = PRODUCTS[current], m = p[lang];
  document.getElementById('modal-name').textContent = p.name;
  document.getElementById('modal-text').textContent = m.text;
  const cta = document.getElementById('modal-cta');
  cta.textContent = m.cta;
  cta.href = p.url;
  modal.setAttribute('aria-label', m.aria);
  if (!video.src.endsWith(m.video)) { video.src = m.video; video.poster = m.poster; }
}

function setLang(l) {
  lang = l;
  const t = l === 'en' ? EN : PT;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  document.title = t.docTitle;
  document.querySelector('meta[name="description"]').content = t.docDesc;
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
  document.documentElement.setAttribute('data-lang', l);
  fillModal();

  document.querySelectorAll('.lang-menu [data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  document.getElementById('lang-cur').textContent = l.toUpperCase();
  try { localStorage.setItem('orbe-lang', l); } catch (e) {}
}

// Listas do topo (idioma e, no celular, o menu): abrem e fecham com toque fora ou Esc
const listas = [['lang-btn', 'lang-menu'], ['menu-btn', 'menu-lista']].map(ids => ids.map(id => document.getElementById(id)));
const abrir = (btn, lista, sim) => { lista.hidden = !sim; btn.setAttribute('aria-expanded', String(sim)); };
listas.forEach(([btn, lista]) => btn.addEventListener('click', () => abrir(btn, lista, lista.hidden)));
document.addEventListener('click', (e) => listas.forEach(([btn, lista]) => { if (!btn.parentElement.contains(e.target)) abrir(btn, lista, false); }));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') listas.forEach(([btn, lista]) => { if (!lista.hidden) { abrir(btn, lista, false); btn.focus(); } }); });
document.querySelectorAll('.lang-menu [data-lang]').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang); abrir(...listas[0], false); listas[0][0].focus(); }));
document.querySelectorAll('#menu-lista a').forEach(a => a.addEventListener('click', () => abrir(...listas[1], false)));

setLang(document.documentElement.getAttribute('data-lang') || 'pt');

// ---------- Cards empilhados: só um fica aberto (atributo name do details) ----------
// O que fecha acima puxa a página: se o card aberto saiu pelo topo, volta a aparecer
document.querySelectorAll('.app').forEach(d => d.addEventListener('toggle', () => {
  if (d.open && d.getBoundingClientRect().top < 0) d.scrollIntoView();
}));

// ---------- Vídeo de cada produto: o botão do card abre a janela ----------
document.querySelectorAll('[data-product]').forEach(card => card.addEventListener('click', () => {
  current = card.dataset.product;
  fillModal();
  modal.dataset.product = current;
  modal.showModal();
  video.currentTime = 0;
  video.play().catch(() => {});
}));
const fechar = () => { video.pause(); modal.close(); };
document.getElementById('close-video').addEventListener('click', fechar);
modal.addEventListener('click', (e) => { if (e.target === modal) fechar(); }); // clique fora fecha
modal.addEventListener('cancel', () => video.pause()); // tecla Esc

document.getElementById('ano').textContent = new Date().getFullYear();
