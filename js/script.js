// ── Smart Hero Video Loading ──
(function initHeroVideo() {
  const video = document.getElementById('hero-video');
  if (!video) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(connection && connection.saveData);
  const isDesktopViewport = window.innerWidth >= 768;

  if (prefersReducedMotion || saveData || !isDesktopViewport) {
    return;
  }

  const videoSrc = video.dataset.src;
  if (!videoSrc) return;

  const source = document.createElement('source');
  source.src = videoSrc;
  source.type = 'video/mp4';
  video.appendChild(source);
  video.load();
  video.play().catch(() => {});
})();

// ── Blog Articles & Modal ──
const blogArticles = {
  fundacoes: {
    category: 'Fundação e Equipamentos',
    title: 'Como Projetar Fundações para Equipamentos Industriais',
    summary: 'A correta concepção das fundações é um dos fatores que mais impactam a segurança, a estabilidade e a vida útil de equipamentos pesados nas plantas industriais.',
    body: [
      '<p>Ao dimensionar fundações para equipamentos industriais, é essencial considerar não apenas o peso estático do equipamento, mas também as cargas dinâmicas geradas por vibração, impacto, torque e operação contínua.</p>',
      '<p>Em muitos casos, a falha ocorre por subestimar os efeitos do movimento repetitivo, especialmente em máquinas de grande porte, compressores, motores e sistemas de britagem.</p>',
      '<p>Além do cálculo estrutural, o projeto precisa prever detalhes de execução como profundidade da fundação, tipo de solo, compatibilização com a base do equipamento, proteção contra vibração e futuras intervenções de manutenção.</p>'
    ]
  },
  estruturas: {
    category: 'Estruturas Metálicas',
    title: 'Principais Erros em Estruturas Metálicas Industriais',
    summary: 'Mesmo em estruturas bem concebidas, pequenos erros de detalhamento ou execução podem comprometer a segurança e a durabilidade do empreendimento.',
    body: [
      '<p>Um dos erros mais frequentes é o uso de detalhes de ligação incompatíveis com as cargas reais da estrutura, principalmente em situações de sobrecarga, expansão térmica ou movimentação de materiais.</p>',
      '<p>Outro ponto crítico é a falta de atenção ao detalhamento de pilar, base, conexão e travamentos, que pode gerar concentrações de tensão e deformações excessivas.</p>',
      '<p>O ideal é integrar projeto estrutural, fabricação e montagem desde a fase inicial para garantir que o que foi calculado seja realmente executável na obra.</p>'
    ]
  },
  inspecao: {
    category: 'Inspeção e Manutenção',
    title: 'Inspeção Estrutural em Armazéns de Açúcar',
    summary: 'A inspeção periódica é essencial para identificar sinais de deterioração antes que se tornem problemas de segurança e operação.',
    body: [
      '<p>Em armazéns de açúcar a granel, a análise estrutural deve considerar a presença de cargas permanentes, ações de vento, corrosão em pontos específicos e deformações acumuladas ao longo do tempo.</p>',
      '<p>Patologias como fissuras, deslocamentos, corrosão de elementos metálicos e problemas nas fundações podem comprometer a estabilidade do sistema sem sinais imediatos.</p>',
      '<p>Uma boa inspeção combina vistoria técnica, medições, avaliação de danos e definição clara de critérios para reforço ou intervenção.</p>'
    ]
  },
  pisos: {
    category: 'Pisos Industriais',
    title: 'Critérios para Pisos Industriais de Alto Desempenho',
    summary: 'Pisos industriais precisam ser projetados para resistir à carga, ao tráfego e à agressividade química com durabilidade e baixo custo de manutenção.',
    body: [
      '<p>O desempenho de um piso industrial depende de fatores como espessura do concreto, resistência característica, tipo de armação, juntas e acabamento superficial.</p>',
      '<p>Em ambientes com tráfego pesado e condições agressivas, a escolha do sistema de proteção e a compatibilidade entre sub-base e revestimento são determinantes.</p>',
      '<p>Um projeto bem executado reduz a necessidade de reforços e melhora a operação diária sem comprometer a segurança da área industrial.</p>'
    ]
  },
  tanques: {
    category: 'Tanques e Reservatórios',
    title: 'Projeto de Tanques Industriais: Aspectos Críticos',
    summary: 'Tanques industriais exigem atenção especial a carregamentos, corrosão, ancoragem e comportamento estrutural ao longo da vida útil.',
    body: [
      '<p>Na análise de tanques, a pressão hidrostática e a ação do produto armazenado precisam ser avaliadas com precisão para evitar deformações e falhas prematuras.</p>',
      '<p>Além disso, a corrosão é um fator estratégico, principalmente em estruturas expostas a ambientes agressivos ou produtos químicos.</p>',
      '<p>O detalhamento da ancoragem, da base e das juntas é fundamental para garantir desempenho, segurança e facilidade de manutenção.</p>'
    ]
  }
};

const blogModal = document.getElementById('blog-modal');
const blogModalTitle = document.getElementById('blog-modal-title');
const blogModalBadge = document.getElementById('blog-modal-badge');
const blogModalSummary = document.querySelector('.blog-modal-summary');
const blogModalBody = document.querySelector('.blog-modal-body');
const closeBlogModalBtn = document.querySelector('.blog-modal-close');
const blogModalBackdrop = document.querySelector('.blog-modal-backdrop');
const blogModalCta = document.getElementById('blog-modal-cta');
const blogGrid = document.getElementById('blog-grid');
const contentSearchInput = document.getElementById('content-search-input');
const contentSearchCount = document.getElementById('content-search-count');

let lastFocusedElement = null;

function selectNewsletterSubject() {
  const assuntoSelect = document.getElementById('assunto');
  const nomeInput = document.getElementById('nome');
  if (assuntoSelect) {
    assuntoSelect.value = 'Receber Conteúdo Técnico (Newsletter)';
  }
  if (nomeInput) {
    setTimeout(() => nomeInput.focus(), 350);
  }
}

function renderBlogCards() {
  if (!blogGrid) return;

  Object.entries(blogArticles).forEach(([postId, article]) => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.setAttribute('data-post-id', postId);
    card.dataset.searchText = `${article.category} ${article.title} ${article.summary}`.toLocaleLowerCase('pt-BR');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <div>
        <span class="post-tag">${article.category}</span>
        <h3 class="post-title">${article.title}</h3>
        <p class="post-excerpt">${article.summary}</p>
      </div>
      <span class="post-read-more">Ler artigo →</span>
    `;

    card.addEventListener('click', () => openBlogModal(postId, card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openBlogModal(postId, card);
      }
    });

    blogGrid.appendChild(card);
  });

  const newsletterCard = document.createElement('article');
  newsletterCard.className = 'post-card post-card-newsletter';
  newsletterCard.innerHTML = `
    <div>
      <span class="post-tag" style="color:var(--accent2)">Newsletter</span>
      <h3 class="post-title">Receba Conteúdo Técnico</h3>
      <p class="post-excerpt">Artigos, normas atualizadas e cases de projetos industriais diretamente no seu e-mail.</p>
    </div>
    <a class="btn-primary post-newsletter-btn" href="#contato" id="newsletter-cta">Quero Receber</a>
  `;
  newsletterCard.dataset.searchText = newsletterCard.textContent.toLocaleLowerCase('pt-BR');

  const newsletterCta = newsletterCard.querySelector('#newsletter-cta');
  if (newsletterCta) {
    newsletterCta.addEventListener('click', selectNewsletterSubject);
  }

  blogGrid.appendChild(newsletterCard);
}

function openBlogModal(postId, triggerEl) {
  const article = blogArticles[postId];
  if (!article) return;

  lastFocusedElement = triggerEl || document.activeElement;
  blogModalBadge.textContent = article.category || 'Conteúdo Técnico';
  blogModalTitle.textContent = article.title;
  blogModalSummary.textContent = article.summary;
  blogModalBody.innerHTML = article.body.join('');
  blogModal.classList.add('open');
  blogModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  closeBlogModalBtn.focus();
}

function closeBlogModal(restoreFocus = true) {
  blogModal.classList.remove('open');
  blogModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

renderBlogCards();

function filterBlogCards() {
  if (!blogGrid || !contentSearchInput || !contentSearchCount) return;

  const query = contentSearchInput.value.trim().toLocaleLowerCase('pt-BR');
  const cards = [...blogGrid.querySelectorAll('.post-card')];
  let visibleCards = 0;

  cards.forEach(card => {
    const matches = !query || card.dataset.searchText.includes(query);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  contentSearchCount.textContent = query
    ? `${visibleCards} ${visibleCards === 1 ? 'resultado encontrado' : 'resultados encontrados'}`
    : `${cards.length} conteúdos disponíveis`;

  let emptyState = blogGrid.querySelector('.content-search-empty');
  if (!visibleCards && query) {
    if (!emptyState) {
      emptyState = document.createElement('p');
      emptyState.className = 'content-search-empty';
      blogGrid.appendChild(emptyState);
    }
    emptyState.textContent = 'Nenhum conteúdo encontrado para esta busca.';
  } else if (emptyState) {
    emptyState.remove();
  }
}

if (contentSearchInput) {
  contentSearchInput.addEventListener('input', filterBlogCards);
  filterBlogCards();
}

if (closeBlogModalBtn) {
  closeBlogModalBtn.addEventListener('click', () => closeBlogModal(true));
}
if (blogModalBackdrop) {
  blogModalBackdrop.addEventListener('click', () => closeBlogModal(true));
}
if (blogModalCta) {
  blogModalCta.addEventListener('click', () => {
    closeBlogModal(false);
    const nomeInput = document.getElementById('nome');
    if (nomeInput) {
      setTimeout(() => nomeInput.focus(), 350);
    }
  });
}

// ── Market Cards Full Click Delegation ──
document.querySelectorAll('.market-card').forEach(card => {
  card.addEventListener('click', (event) => {
    const link = card.querySelector('.market-link');
    if (!link || event.target === link) return;
    link.click();
  });
});

// ── Case Image Viewer ──
const caseImageModal = document.getElementById('case-image-modal');
const caseImageModalContent = caseImageModal ? caseImageModal.querySelector('.case-image-modal-content') : null;
const caseImageModalClose = caseImageModal ? caseImageModal.querySelector('.case-image-modal-close') : null;

function openCaseImage(cardOrButton) {
  if (!caseImageModal || !caseImageModalContent || !caseImageModalClose) return;
  const card = cardOrButton.closest('.case-card') || cardOrButton;
  const image = card.querySelector('.case-image');
  if (!image) return;

  lastFocusedElement = cardOrButton;
  caseImageModalContent.src = image.src;
  caseImageModalContent.alt = image.alt;
  caseImageModal.classList.add('open');
  caseImageModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  caseImageModalClose.focus();
}

function closeCaseImage() {
  if (!caseImageModal || !caseImageModalContent) return;
  caseImageModal.classList.remove('open');
  caseImageModal.setAttribute('aria-hidden', 'true');
  caseImageModalContent.src = '';
  document.body.classList.remove('modal-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

document.querySelectorAll('.case-card').forEach(card => {
  card.addEventListener('click', (event) => {
    const button = card.querySelector('.case-arrow');
    openCaseImage(event.target.closest('.case-arrow') || button || card);
  });
});

if (caseImageModalClose) {
  caseImageModalClose.addEventListener('click', closeCaseImage);
}
if (caseImageModal) {
  const backdrop = caseImageModal.querySelector('[data-close-case-image]');
  if (backdrop) backdrop.addEventListener('click', closeCaseImage);
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (blogModal && blogModal.classList.contains('open')) {
    closeBlogModal(true);
  }
  if (caseImageModal && caseImageModal.classList.contains('open')) {
    closeCaseImage();
  }
});

// ── Contact Info (Centralized) ──
const contactInfo = {
  email: 'sander@bssprojetos.com',
  phone: '+55 (16) 99279-0880',
  whatsapp: 'https://wa.me/5516992790880',
  linkedin: 'https://www.linkedin.com/company/82604793',
  instagram: 'https://www.instagram.com/projetosbss/',
  facebook: 'https://www.facebook.com/bssprojetos'
};

function populateContactLinks() {
  document.querySelectorAll('[data-contact-href]').forEach(el => {
    const key = el.dataset.contactHref;
    if (key === 'email') {
      el.href = `mailto:${contactInfo.email}`;
    } else if (key === 'phone') {
      el.href = contactInfo.whatsapp;
    } else if (contactInfo[key]) {
      el.href = contactInfo[key];
    }
  });

  document.querySelectorAll('[data-contact-text]').forEach(el => {
    const key = el.dataset.contactText;
    if (key === 'email') {
      el.textContent = contactInfo.email;
    } else if (key === 'phone') {
      el.textContent = contactInfo.phone;
    }
  });
}

// ── Mobile Menu ──
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Counter Animation ──
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = prefix + target.toLocaleString('pt-BR') + suffix;
    return;
  }

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = prefix + Math.floor(current).toLocaleString('pt-BR') + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ── Scroll Reveal ──
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(r => revealObserver.observe(r));

// ── Counter Trigger ──
const counters = document.querySelectorAll('[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ── Clients Grid ──
const clients = [
  { src: './assets/img/logos/vittia-grupo.png', alt: 'Grupo Vittia' },
  { src: './assets/img/logos/upl_final.png', alt: 'UPL' },
  { src: './assets/img/logos/engetrad_final.png', alt: 'Engetrad Comercial e Construtora' },
  { src: './assets/img/logos/habiarte_final.png', alt: 'Habiarte' },
  { src: './assets/img/logos/uberpostos_final.png', alt: 'Uberpostos' },
  { src: './assets/img/logos/atvos_final.png', alt: 'ATVOS' },
  { src: './assets/img/logos/guabi_final.png', alt: 'Guabi' },
  { src: './assets/img/logos/alfa_final.png', alt: 'Alfa' },
  { src: './assets/img/logos/alta_mogiana_final.png', alt: 'Usina Alta Mogiana' },
  { src: './assets/img/logos/bp_bioenergy_final.png', alt: 'BP Bioenergy' },
  { src: './assets/img/logos/global_mix_final.png', alt: 'Global Mix' },
  { src: './assets/img/logos/increabase_final.png', alt: 'Increabase' },
  { src: './assets/img/logos/laminacao_sao_joaquim_final.png', alt: 'Laminação São Joaquim' },
  { src: './assets/img/logos/Logo_Tereos_2016_final.png', alt: 'Tereos' },
  { src: './assets/img/logos/marcato_final.png', alt: 'Marcato' },
  { src: './assets/img/logos/minerva_final.png', alt: 'Minerva' },
  { src: './assets/img/logos/realquimica_logo_final.png', alt: 'Realquímica' },
  { src: './assets/img/logos/scala_final.png', alt: 'Scala' },
  { src: './assets/img/logos/sodru_final.png', alt: 'Sodru' },
  { src: './assets/img/logos/usina_cerradao_final.png', alt: 'Usina Cerradão' },
  { src: './assets/img/logos/garra_fundicao_final.png', alt: 'Garra Fundição' },
  { src: './assets/img/logos/taten-engenharia_final.png', alt: 'Taten Engenharia' },
  { src: './assets/img/logos/smi_final.png', alt: 'SMI' },
  { src: './assets/img/logos/sso_energy_final.png', alt: 'SSO Energy' },
  { src: './assets/img/logos/solocon_final.png', alt: 'Solocon' },
  { src: './assets/img/logos/am_braga_final.png', alt: 'AM Braga' },
  { src: './assets/img/logos/apicetec_final.png', alt: 'Apicetec' },
  { src: './assets/img/logos/as_engenharia_final.png', alt: 'AS Engenharia' },
  { src: './assets/img/logos/base_quimica_final.png', alt: 'Base Química' },
  { src: './assets/img/logos/rezende_final.png', alt: 'Rezende' },
  { src: './assets/img/logos/hda_lemos_final.png', alt: 'HDA Lemos' },
  { src: './assets/img/logos/aj_engenharia_final.png', alt: 'AJ Engenharia' }
];

const clientsGrid = document.getElementById('clients-grid');
if (clientsGrid) {
  clients.forEach(({ src, alt }) => {
    const div = document.createElement('div');
    div.className = 'client-logo';

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';

    div.appendChild(img);
    clientsGrid.appendChild(div);
  });
}

// ── Contact Form ──
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.form-submit');
    const botcheck = contactForm.querySelector('[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    const nome = contactForm.querySelector('#nome').value.trim();
    const empresa = contactForm.querySelector('#empresa').value.trim();
    const telefone = contactForm.querySelector('#telefone').value.trim();
    const email = contactForm.querySelector('#email').value.trim();
    const assunto = contactForm.querySelector('#assunto').value;
    const mensagem = contactForm.querySelector('#mensagem').value.trim();

    btn.disabled = true;
    btn.textContent = 'Enviando...';
    if (formStatus) {
      formStatus.hidden = true;
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '4835277f-fdc1-496d-a4f6-c7ec81482531',
          subject: `[Site BSS Projetos] ${assunto} - ${empresa}`,
          from_name: nome || 'Site BSS Projetos',
          nome,
          empresa,
          telefone,
          email,
          assunto,
          mensagem
        })
      });

      const result = await response.json();

      if (result.success) {
        if (formStatus) {
          formStatus.textContent = 'Recebemos sua solicitação com sucesso. Nossa equipe técnica retornará em breve.';
          formStatus.classList.add('is-success');
          formStatus.hidden = false;
        }
        contactForm.reset();
      } else {
        throw new Error(result.message || 'Erro ao enviar');
      }
    } catch (err) {
      if (formStatus) {
        formStatus.textContent = 'Não foi possível enviar o formulário agora. Por favor, tente novamente ou fale diretamente pelo WhatsApp / e-mail.';
        formStatus.classList.add('is-error');
        formStatus.hidden = false;
      }
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Solicitar Proposta →';
    }
  });
}

// ── Nav Scroll Effect ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  nav.style.background = window.scrollY > 60
    ? 'rgba(255, 255, 255, 0.92)'
    : '#ffffff';
}, { passive: true });

// ── Initialize Contact Info ──
populateContactLinks();

// ── Holiday Topbar & Hero Particles ──
(function initHolidayExperience() {
  const holidayBar = document.getElementById('holiday-bar');
  const holidayBarClose = document.getElementById('holiday-bar-close');
  const STORAGE_KEY = 'bss_holiday_bar_closed';

  if (holidayBar) {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        holidayBar.hidden = true;
      }
    } catch (_) {}

    if (holidayBarClose) {
      holidayBarClose.addEventListener('click', () => {
        holidayBar.hidden = true;
        try {
          sessionStorage.setItem(STORAGE_KEY, '1');
        } catch (_) {}
      });
    }
  }

  const canvas = document.getElementById('holiday-snow');
  const hero = document.getElementById('inicio');
  if (!canvas || !hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;
  let isHeroVisible = true;
  let tick = 0;

  function buildParticles() {
    const count = window.innerWidth < 768 ? 28 : 54;
    particles = Array.from({ length: count }, (_, idx) => {
      const isFlake = idx % 2 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isFlake ? 5 + Math.random() * 6 : 1.4 + Math.random() * 2.2,
        vy: isFlake ? 0.45 + Math.random() * 0.7 : 0.35 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.35,
        swayAmp: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.014,
        alpha: isFlake ? 0.32 + Math.random() * 0.42 : 0.25 + Math.random() * 0.4,
        isFlake,
        gold: idx % 5 === 0
      };
    });
  }

  function drawSnowflake(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.strokeStyle = p.gold
      ? `rgba(255, 228, 170, ${p.alpha})`
      : `rgba(255, 255, 255, ${p.alpha})`;
    ctx.lineWidth = Math.max(1, p.r * 0.14);
    ctx.lineCap = 'round';

    const arm = p.r;
    const branch = arm * 0.36;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -arm);
      ctx.moveTo(0, -arm * 0.58);
      ctx.lineTo(-branch * 0.6, -arm * 0.78);
      ctx.moveTo(0, -arm * 0.58);
      ctx.lineTo(branch * 0.6, -arm * 0.78);
      ctx.stroke();
    }
    ctx.restore();
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = width;
    canvas.height = height;
    buildParticles();
  }

  function step() {
    if (!isHeroVisible || document.hidden) {
      rafId = null;
      return;
    }

    tick += 0.015;
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx + Math.sin(tick + p.phase) * p.swayAmp;
      p.y += p.vy;
      p.rotation += p.spin;

      if (p.y > height + 14) {
        p.y = -14;
        p.x = Math.random() * width;
      }
      if (p.x > width + 14) p.x = -14;
      if (p.x < -14) p.x = width + 14;

      if (p.isFlake) {
        drawSnowflake(p);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(255, 182, 0, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.85})`;
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!rafId && isHeroVisible && !document.hidden) {
      rafId = requestAnimationFrame(step);
    }
  }

  resize();
  start();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', start);

  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      isHeroVisible = Boolean(entries[0] && entries[0].isIntersecting);
      if (isHeroVisible) start();
    }, { threshold: 0.05 });
    heroObserver.observe(hero);
  }
})();
