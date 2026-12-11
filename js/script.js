'use strict';

const DATA_URL = 'data/portfolio.json';
const THEME_KEY = 'portfolio-theme';

const dom = {
  status:        document.getElementById('status'),
  content:       document.getElementById('content'),
  brand:         document.getElementById('brand'),
  nav:           document.getElementById('primaryNav'),
  navToggle:     document.getElementById('navToggle'),
  themeToggle:   document.getElementById('themeToggle'),
  heroRole:      document.getElementById('heroRole'),
  heroTitle:     document.getElementById('heroTitle'),
  heroTagline:   document.getElementById('heroTagline'),
  heroCta:       document.getElementById('heroCta'),
  heroImage:     document.getElementById('heroImage'),
  about:         document.getElementById('aboutContent'),
  skills:        document.getElementById('skillsGrid'),
  filterBar:     document.getElementById('projectFilter'),
  filterStatus:  document.getElementById('filterStatus'),
  projects:      document.getElementById('projectGrid'),
  education:     document.getElementById('educationList'),
  contactEmail:  document.getElementById('contactEmail'),
  contactLead:   document.getElementById('contactLead'),
  contactLinks:  document.getElementById('contactLinks'),
  footerIdentity:document.getElementById('footerIdentity'),
  footerNote:    document.getElementById('footerNote'),
  footerName:    document.getElementById('footerName'),
  year:          document.getElementById('year'),
  backToTop:     document.getElementById('backToTop')
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function placeholderFor(label) {
  const letter = (label || '?').trim().charAt(0).toUpperCase() || '?';
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#1d4ed8"/>' +
    '<text x="200" y="180" font-family="system-ui,sans-serif" font-size="130" ' +
    'fill="#ffffff" text-anchor="middle">' + letter + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function attachImageFallback(img, label) {
  img.addEventListener('error', function onError() {
    img.removeEventListener('error', onError);
    img.src = placeholderFor(label);
  }, { once: true });
}

const ICONS = {
  github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
  linkedin: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 22 10.7 22 14.3V21h-4v-5.9c0-1.4-.5-2.36-1.75-2.36-.96 0-1.53.65-1.78 1.28-.09.22-.11.53-.11.84V21H9z"/>',
  facebook: '<path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.12-2.41-.12-2.39 0-4.03 1.46-4.03 4.14V9.9H7.5V13h2.76v8z"/>',
  link: '<path fill="currentColor" d="M10.6 13.4a1 1 0 0 0 1.4 0l2.8-2.8a3 3 0 1 0-4.24-4.24l-1.4 1.4 1.4 1.42 1.4-1.42a1 1 0 0 1 1.42 1.42l-2.8 2.8a1 1 0 0 0 0 1.42zm2.8-2.8a1 1 0 0 0-1.4 0l-2.8 2.8a3 3 0 1 0 4.24 4.24l1.4-1.4-1.4-1.42-1.4 1.42a1 1 0 0 1-1.42-1.42l2.8-2.8a1 1 0 0 0 0-1.42z"/>'
};

function iconSvg(name) {
  const path = ICONS[name] || ICONS.link;
  return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' + path + '</svg>';
}

function showLoading() {
  dom.status.hidden = false;
  dom.status.className = 'status';
  clear(dom.status);
  const spinner = el('span', 'spinner');
  spinner.setAttribute('aria-hidden', 'true');
  dom.status.appendChild(spinner);
  dom.status.appendChild(el('p', 'status-text', 'Loading portfolio…'));
  dom.content.hidden = true;
}

function showError(message) {
  dom.status.hidden = false;
  dom.status.className = 'status status-error';
  clear(dom.status);

  const box = el('div', 'error-box');
  box.appendChild(el('p', 'error-title', 'We couldn’t load the portfolio data.'));
  box.appendChild(el('p', 'error-message', message));
  box.appendChild(el('p', 'error-hint', 'Please check your connection and try again.'));

  const retry = el('button', 'btn btn-primary', 'Try again');
  retry.type = 'button';
  retry.addEventListener('click', init);
  box.appendChild(retry);

  dom.status.appendChild(box);
  dom.content.hidden = true;
}

function hideStatus() {
  dom.status.hidden = true;
  dom.content.hidden = false;
}

function renderMeta(info, meta) {
  document.title = meta.siteName || info.fullName || 'Portfolio';

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', meta.description || '');

  const titles = meta.sectionTitles || {};
  const headingMap = {
    aboutTitle:     titles.about,
    skillsTitle:    titles.skills,
    projectsTitle:  titles.projects,
    educationTitle: titles.education,
    contactTitle:   titles.contact
  };

  Object.keys(headingMap).forEach(function (id) {
    const node = document.getElementById(id);
    if (node) node.textContent = headingMap[id] || '';
  });

  if (dom.contactLead) {
    dom.contactLead.textContent = info.contactLead || '';
  }
}

function renderBrand(info) {
  dom.brand.textContent = info.fullName || 'Portfolio';
}

function renderNav(links) {
  clear(dom.nav);
  if (!Array.isArray(links)) return;
  links.forEach(function (link) {
    const a = el('a', 'nav-link', link.label);
    a.href = link.href;
    dom.nav.appendChild(a);
  });
}

function renderHero(info) {
  dom.heroRole.textContent = info.title || '';
  dom.heroTitle.textContent = info.fullName || '';
  dom.heroTagline.textContent = info.tagline || '';

  dom.heroCta.textContent = (info.cta && info.cta.label) || 'Get in touch';
  dom.heroCta.href = (info.cta && info.cta.href) || '#contact';

  dom.heroImage.src = info.profileImage || '';
  dom.heroImage.alt = info.profileImageAlt || '';
  attachImageFallback(dom.heroImage, info.fullName);
}

function renderAbout(about) {
  clear(dom.about);
  if (!about) return;

  const intro = el('p', 'about-intro', about.introduction);
  dom.about.appendChild(intro);

  if (about.background) {
    const card = el('article', 'about-card');
    card.appendChild(el('h3', null, 'Background'));
    card.appendChild(el('p', null, about.background));
    dom.about.appendChild(card);
  }

  if (Array.isArray(about.interests) && about.interests.length) {
    const card = el('article', 'about-card');
    card.appendChild(el('h3', null, 'Interests'));
    const ul = el('ul', 'interest-list');
    about.interests.forEach(function (item) {
      ul.appendChild(el('li', null, item));
    });
    card.appendChild(ul);
    dom.about.appendChild(card);
  }

  if (about.goals) {
    const card = el('article', 'about-card');
    card.appendChild(el('h3', null, 'Goals'));
    card.appendChild(el('p', null, about.goals));
    dom.about.appendChild(card);
  }
}

function renderSkills(skills) {
  clear(dom.skills);
  if (!Array.isArray(skills)) return;

  skills.forEach(function (group) {
    const card = el('article', 'skill-card');
    card.appendChild(el('h3', null, group.category));

    const ul = el('ul', 'chip-list');
    (group.items || []).forEach(function (item) {
      ul.appendChild(el('li', 'chip', item));
    });
    card.appendChild(ul);
    dom.skills.appendChild(card);
  });
}

function renderProjects(projects) {
  clear(dom.projects);
  if (!Array.isArray(projects)) return;

  projects.forEach(function (project) {
    const article = el('article', 'project-card');

    const media = el('div', 'project-media');
    const img = el('img');
    img.src = project.image || '';
    img.alt = project.imageAlt || project.title || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 600;
    img.height = 380;
    attachImageFallback(img, project.title);
    media.appendChild(img);
    article.appendChild(media);

    const body = el('div', 'project-body');
    body.appendChild(el('h3', null, project.title));
    body.appendChild(el('p', 'project-desc', project.description));

    if (Array.isArray(project.technologies) && project.technologies.length) {
      const ul = el('ul', 'chip-list tech-list');
      project.technologies.forEach(function (tech) {
        const li = el('li', 'chip chip-small', tech);
        li.dataset.tech = tech.toLowerCase();
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    if (project.link) {
      const a = el('a', 'project-link', 'View project');
      a.href = project.link;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      body.appendChild(a);
    }

    article.appendChild(body);
    dom.projects.appendChild(article);
  });
}

function renderFilter(projects) {
  clear(dom.filterBar);
  dom.filterStatus.textContent = '';
  if (!Array.isArray(projects) || !projects.length) return;

  const techs = [];
  projects.forEach(function (p) {
    (p.technologies || []).forEach(function (t) {
      if (techs.indexOf(t) === -1) techs.push(t);
    });
  });

  function makeButton(label, value) {
    const btn = el('button', 'filter-btn', label);
    btn.type = 'button';
    btn.dataset.filter = value;
    btn.setAttribute('aria-pressed', value === 'all' ? 'true' : 'false');
    return btn;
  }

  dom.filterBar.appendChild(makeButton('All', 'all'));
  techs.forEach(function (t) {
    dom.filterBar.appendChild(makeButton(t, t.toLowerCase()));
  });

  dom.filterBar.addEventListener('click', function (event) {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    const value = btn.dataset.filter;

    dom.filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });

    let shown = 0;
    dom.projects.querySelectorAll('.project-card').forEach(function (card) {
      const match = value === 'all' ||
        Array.from(card.querySelectorAll('.chip-small'))
          .some(function (chip) { return chip.dataset.tech === value; });
      card.hidden = !match;
      if (match) shown += 1;
    });

    dom.filterStatus.textContent = value === 'all'
      ? 'Showing all ' + shown + ' projects.'
      : 'Showing ' + shown + ' project' + (shown === 1 ? '' : 's') + ' using ' + btn.textContent + '.';
  });
}

function renderEducation(education) {
  clear(dom.education);
  if (!Array.isArray(education)) return;

  education.forEach(function (record) {
    const article = el('article', 'education-card');
    article.appendChild(el('h3', null, record.program));
    article.appendChild(el('p', 'education-meta', record.institution + ' · ' + record.dates));
    article.appendChild(el('p', null, record.description));
    dom.education.appendChild(article);
  });
}

function renderContact(info, socialLinks) {
  dom.contactEmail.textContent = info.email || 'Email me';
  dom.contactEmail.href = 'mailto:' + (info.email || '');

  clear(dom.contactLinks);
  if (!Array.isArray(socialLinks)) return;

  socialLinks.forEach(function (social) {
    const li = el('li');
    const a = el('a', 'social-link');
    a.href = social.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const icon = el('span', 'social-icon');
    icon.innerHTML = iconSvg(social.icon);
    a.appendChild(icon);
    a.appendChild(el('span', null, social.label));

    li.appendChild(a);
    dom.contactLinks.appendChild(li);
  });
}

function renderFooter(info, meta) {
  dom.footerIdentity.textContent = meta.siteName || info.fullName || '';
  dom.footerNote.textContent = meta.footerNote || '';
  dom.footerName.textContent = info.fullName || '';
  dom.year.textContent = new Date().getFullYear();
}

function renderPortfolio(data) {
  const info = data.personalInfo || {};
  const meta = data.siteMetadata || {};

  renderMeta(info, meta);
  renderBrand(info);
  renderNav(meta.navLinks);
  renderHero(info);
  renderAbout(info.about);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderFilter(data.projects);
  renderEducation(data.education);
  renderContact(info, data.socialLinks);
  renderFooter(info, meta);

  hideStatus();
}

async function init() {
  showLoading();

  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error('HTTP ' + response.status + ' — could not load ' + DATA_URL);
    }

    const data = await response.json();
    renderPortfolio(data);
    initInteractions();
  } catch (error) {
    console.error('Portfolio load failed:', error);
    showError(error.message || 'Unknown error while loading data.');
  }
}

function initInteractions() {
  setupMobileMenu();
  setupThemeToggle();
  setupBackToTop();
  setupScrollSpy();
  dom.year.textContent = new Date().getFullYear();
}

function setupMobileMenu() {
  const toggle = dom.navToggle;

  function closeMenu() {
    dom.nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  toggle.addEventListener('click', function () {
    const isOpen = dom.nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    if (isOpen) {
      const first = dom.nav.querySelector('a');
      if (first) first.focus();
    }
  });

  dom.nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && dom.nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 820) closeMenu();
  });
}

function setupThemeToggle() {
  const toggle = dom.themeToggle;

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-16v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  }

  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* storage blocked */ }

  const prefersDark = window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  apply(saved || (prefersDark ? 'dark' : 'light'));

  toggle.addEventListener('click', function () {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
  });
}

function setupBackToTop() {
  const btn = dom.backToTop;

  function onScroll() {
    btn.hidden = window.scrollY < 400;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', function () {
    const reduce = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    dom.brand.focus({ preventScroll: true });
  });
}

function setupScrollSpy() {
  const links = Array.from(dom.nav.querySelectorAll('.nav-link'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  const sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const id = '#' + entry.target.id;
      links.forEach(function (a) {
        const active = a.getAttribute('href') === id;
        a.classList.toggle('is-active', active);
        if (active) { a.setAttribute('aria-current', 'true'); }
        else { a.removeAttribute('aria-current'); }
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(function (s) { observer.observe(s); });
}


document.addEventListener('DOMContentLoaded', init);