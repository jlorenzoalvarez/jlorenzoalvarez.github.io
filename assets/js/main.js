(() => {
  'use strict';
  const data = window.SITE_CONTENT;
  if (!data) return;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  // URLs from content.js are restricted to web links or local website files.
  const safeUrl = (value, allowEmail = false) => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, window.location.href);
      if (['https:', 'http:'].includes(url.protocol)) return url.href;
      if (url.protocol === 'file:' && window.location.protocol === 'file:') return url.href;
      if (allowEmail && url.protocol === 'mailto:') return url.href;
    } catch (_) { /* Ignore an invalid optional link. */ }
    return null;
  };
  // Apply the same external-link behavior to static and generated content.
  const configureExternalLink = node => {
    try {
      const current = new URL(window.location.href);
      const url = new URL(node.getAttribute('href'), current);
      if (['https:', 'http:'].includes(url.protocol) && url.origin !== current.origin) {
        node.setAttribute('target', '_blank');
        const relations = (node.getAttribute('rel') || '').split(/\s+/)
          .filter(value => value && value !== 'opener');
        node.setAttribute('rel', [...new Set([...relations, 'noopener', 'noreferrer'])].join(' '));
      }
    } catch (_) { /* Leave an invalid or optional URL unchanged. */ }
    return node;
  };
  const link = (label, href, className, allowEmail = false) => {
    const url = safeUrl(href, allowEmail);
    if (!url) return null;
    const node = el('a', className, label);
    node.href = url;
    return configureExternalLink(node);
  };
  // Text and inline links share one renderer across biography and news.
  const paragraph = value => {
    const node = el('p');
    const parts = Array.isArray(value) ? value : [value];
    parts.forEach(part => {
      if (typeof part === 'string') node.append(part);
      else if (part && typeof part.label === 'string') {
        node.append(link(part.label, part.url, '', true) || part.label);
      }
    });
    return node;
  };
  const slug = text => String(text).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const allPublications = (Array.isArray(data.publications) ? data.publications : [])
    .filter(p => p && typeof p.title === 'string' && p.title.trim())
    .slice().sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
  const topics = Array.isArray(data.research) ? data.research : [];
  const authorText = publication => Array.isArray(publication.authors) ? publication.authors.join(', ') : (publication.authors || '');

  // Shared profile and navigation.
  $$('.brand-name, [data-name]').forEach(node => { node.textContent = data.name; });
  const given = $('[data-given-name]');
  const family = $('[data-family-name]');
  if (given) given.textContent = data.givenName;
  if (family) family.textContent = data.familyName;
  $$('[data-affiliation]').forEach(node => { node.textContent = data.affiliation; });
  $$('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
  const institution = $('[data-institution]');
  if (institution && safeUrl(data.affiliationUrl)) institution.href = safeUrl(data.affiliationUrl);
  $$('[data-github]').forEach(node => {
    const url = safeUrl(data.github);
    if (url) node.href = url;
    else node.hidden = true;
  });
  const pageLabel = { index: '', research: 'Research', publications: 'Publications', teaching: 'Teaching', materials: 'Materials', talks: 'Contributions', cv: 'Curriculum vitae', '404': 'Page not found' }[document.body.dataset.page];
  document.title = (pageLabel ? pageLabel + ' | ' : '') + data.name;
  $('.brand').setAttribute('aria-label', data.name + ' — home');
  $('meta[name="author"]').content = data.name;
  $('meta[property="og:title"]').content = document.title;
  if (document.body.dataset.page === 'index' && data.tagline) {
    const description = data.name + ' — ' + data.affiliation + '. ' + data.tagline + '.';
    $('meta[name="description"]').content = description;
    $('meta[property="og:description"]').content = description;
  }
  const themeButton = $('.theme-toggle');
  const updateThemeLabel = () => {
    const dark = document.documentElement.dataset.theme === 'dark' ||
      (!document.documentElement.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  themeButton.hidden = false;
  updateThemeLabel();
  themeButton.addEventListener('click', () => {
    const dark = themeButton.getAttribute('aria-label') === 'Switch to light theme';
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('academic-theme', next); } catch (_) { /* Storage can be unavailable. */ }
    updateThemeLabel();
  });
  const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
  themeMedia.addEventListener('change', () => {
    let saved;
    try { saved = localStorage.getItem('academic-theme'); } catch (_) { /* Storage can be unavailable. */ }
    if (saved !== 'light' && saved !== 'dark') document.documentElement.dataset.theme = themeMedia.matches ? 'dark' : 'light';
    updateThemeLabel();
  });
  const menuButton = $('.menu-toggle');
  const nav = $('#navigation');
  document.documentElement.classList.add('js-enabled');
  menuButton.hidden = false;
  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header-controls')) closeMenu();
  });
  window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

  // Home page. Biography links use the shared URL validation.
  // Text is appended as text nodes; HTML pasted into content.js is never executed.
  const bio = $('[data-bio]');
  if (bio && Array.isArray(data.bio)) bio.replaceChildren(...data.bio.map(paragraph));
  const photo = $('[data-photo]');
  if (photo) {
    const photoUrl = safeUrl(data.photo);
    const fallback = safeUrl('assets/images/quantum-portrait.svg');
    const fallbackAlt = 'Abstract illustration of intersecting quantum state trajectories';
    photo.addEventListener('error', () => {
      photo.src = fallback; photo.alt = fallbackAlt;
      $('[data-photo-caption]').textContent = 'Quantum theory & computation';
    }, { once: true });
    photo.src = photoUrl || fallback;
    photo.alt = photoUrl ? (data.photoAlt || data.name) : fallbackAlt;
    $('[data-photo-caption]').textContent = photoUrl ? data.affiliation : 'Quantum theory & computation';
  }
  const interests = $('[data-interest-list]');
  if (interests) {
    interests.replaceChildren();
    topics.forEach((topic, i) => {
      const anchor = el('a', 'interest-row');
      anchor.href = 'research.html#' + slug(topic.title);
      const arrow = el('span', '', '↗'); arrow.setAttribute('aria-hidden', 'true');
      anchor.append(el('span', 'item-number', String(i + 1).padStart(2, '0')), el('h3', '', topic.title), arrow);
      interests.append(anchor);
    });
  }
  const news = (Array.isArray(data.news) ? data.news : []).filter(item => item &&
    (Array.isArray(item.text) ? item.text : [item.text]).some(part =>
      typeof part === 'string' ? part.trim() : typeof part?.label === 'string' && part.label.trim()));
  const newsSection = $('[data-news-section]');
  if (newsSection) {
    newsSection.hidden = false;
    const container = $('[data-news]');
    container.replaceChildren();
    container.hidden = news.length === 0;
    const empty = $('[data-news-empty]');
    if (empty) empty.hidden = news.length > 0;
    news.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).slice(0, 5).forEach(item => {
      const article = el('article', 'news-item');
      const time = el('time');
      const date = /^\d{4}-\d{2}-\d{2}$/.test(item.date || '') ? new Date(item.date + 'T12:00:00') : null;
      if (date && !Number.isNaN(date.valueOf())) {
        time.dateTime = item.date;
        time.textContent = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
      } else time.textContent = item.date || '';
      const text = paragraph(item.text);
      if (typeof item.text === 'string' && safeUrl(item.url)) {
        text.replaceChildren(link(item.text, item.url));
      }
      article.append(time, text); container.append(article);
    });
  }

  // Conceptual physical schematics, not numerical plots or experimental results.
  const researchDiagrams = {
    gibbs: {
      label: "A preparation channel transforms an input state into a Gibbs state.",
      markup: `
        <defs><marker id="__RESEARCH_ARROW__" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="currentColor" stroke-width="1.5"/></marker></defs>
        <g class="research-drawing">
          <rect x="5%" y="44" width="18%" height="60" rx="2" class="research-soft"/>
          <line x1="9%" x2="19%" y1="60" y2="60"/><line x1="9%" x2="19%" y1="75" y2="75"/><line x1="9%" x2="19%" y1="90" y2="90"/>
          <line x1="25%" x2="36%" y1="74" y2="74" marker-end="url(#__RESEARCH_ARROW__)"/>
          <rect x="39%" y="44" width="23%" height="60" rx="2" class="research-soft"/>
          <line x1="65%" x2="76%" y1="74" y2="74" marker-end="url(#__RESEARCH_ARROW__)"/>
          <rect x="79%" y="44" width="17%" height="60" rx="2" class="research-soft"/>
          <rect x="82%" y="52" width="11%" height="9" class="research-solid"/><rect x="82%" y="67" width="8%" height="9" class="research-solid" opacity=".65"/><rect x="82%" y="82" width="5%" height="9" class="research-solid" opacity=".35"/>
        </g>
        <text x="50.5%" y="82" class="research-symbol" text-anchor="middle">𝒜<tspan dy="4" font-size="12">β</tspan></text>
        <text x="14%" y="131" text-anchor="middle">Input</text><text x="50.5%" y="131" text-anchor="middle">Prepare</text><text x="87.5%" y="131" text-anchor="middle">ρ<tspan dy="4" font-size="12">β</tspan></text>
        <text x="50%" y="163" text-anchor="middle" class="research-annotation">Gibbs state preparation</text>
      `
    },
    recovery: {
      label: "A many-body chain is divided into regions A, B and C; an arrow represents local recovery from B to BC.",
      markup: `
        <defs><marker id="__RESEARCH_ARROW__" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="currentColor" stroke-width="1.5"/></marker></defs>
        <g class="research-drawing">
          <rect x="5%" y="28" width="26%" height="70" rx="2" class="research-soft"/>
          <rect x="37%" y="28" width="26%" height="70" rx="2" class="research-soft"/>
          <rect x="69%" y="28" width="26%" height="70" rx="2" class="research-soft" stroke-dasharray="3 4"/>
          <line x1="12%" x2="88%" y1="75" y2="75"/>
          <circle cx="12%" cy="75" r="5"/><circle cx="24%" cy="75" r="5"/><circle cx="44%" cy="75" r="5"/><circle cx="56%" cy="75" r="5"/>
          <circle cx="76%" cy="75" r="5" opacity=".6"/><circle cx="88%" cy="75" r="5" opacity=".6"/>
          <line x1="50%" x2="83%" y1="120" y2="120" marker-end="url(#__RESEARCH_ARROW__)"/>
        </g>
        <text x="18%" y="53" text-anchor="middle">A</text><text x="50%" y="53" text-anchor="middle">B</text><text x="82%" y="53" text-anchor="middle">C</text>
        <text x="29%" y="125" text-anchor="middle" class="research-symbol">ℛ</text>
        <text x="50%" y="163" text-anchor="middle" class="research-annotation">Correlations &amp; local recovery</text>
      `
    },
    thermalization: {
      label: "A spin chain is coupled at its ends to a thermal bath, illustrating an approach to thermal equilibrium.",
      markup: `
        <defs><marker id="__RESEARCH_ARROW__" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="currentColor" stroke-width="1.5"/></marker></defs>
        <g class="research-drawing">
          <rect x="5%" y="12" width="90%" height="38" rx="2" class="research-soft"/>
          <line x1="12%" x2="12%" y1="58" y2="85" marker-start="url(#__RESEARCH_ARROW__)" marker-end="url(#__RESEARCH_ARROW__)"/>
          <line x1="88%" x2="88%" y1="58" y2="85" marker-start="url(#__RESEARCH_ARROW__)" marker-end="url(#__RESEARCH_ARROW__)"/>
          <line x1="12%" x2="88%" y1="100" y2="100"/>
          <circle cx="12%" cy="100" r="6"/><circle cx="27%" cy="100" r="6"/><circle cx="42%" cy="100" r="6"/><circle cx="58%" cy="100" r="6"/><circle cx="73%" cy="100" r="6"/><circle cx="88%" cy="100" r="6"/>
        </g>
        <text x="50%" y="37" text-anchor="middle">Thermal bath</text>
        <text x="50%" y="130" text-anchor="middle">Many-body system</text>
        <text x="50%" y="163" text-anchor="middle" class="research-annotation">ρ₀ → ρ(t) → ρβ</text>
      `
    }
  };
  const researchIntro = $('[data-research-intro]');
  if (researchIntro && data.researchIntro) researchIntro.textContent = data.researchIntro;
  const researchList = $('[data-research-list]');
  if (researchList) {
    researchList.replaceChildren();
    topics.forEach((topic, i) => {
      const section = el('section', 'research-entry'); section.id = slug(topic.title);
      const description = el('div', 'research-description');
      description.append(el('span', 'item-number', String(i + 1).padStart(2, '0')), el('h2', '', topic.title), el('p', '', topic.description || ''));
      if (Array.isArray(topic.keywords) && topic.keywords.length) {
        const keywords = el('div', 'research-keywords');
        topic.keywords.forEach(word => keywords.append(el('span', '', word)));
        description.append(keywords);
      }
      const diagram = el('div', 'research-diagram');
      const definition = researchDiagrams[topic.diagram] || researchDiagrams.gibbs;
      const markerId = 'research-arrow-' + i;
      // Only the fixed schematic definitions above are inserted as markup.
      diagram.innerHTML = '<svg class="research-figure" width="300" height="174" role="img">' +
        definition.markup.replaceAll('__RESEARCH_ARROW__', markerId) + '</svg>';
      diagram.querySelector('svg').setAttribute('aria-label', definition.label);
      section.append(description, diagram); researchList.append(section);
    });
    if (window.location.hash) {
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { id = ''; }
      const target = document.getElementById(id);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
    }
  }

  // Publications. A single data entry powers this page and selected work on Home.
  const publicationNode = (publication, index) => {
    const article = el('article', 'publication');
    article.append(el('span', 'publication-index', '[' + String(index + 1).padStart(2, '0') + ']'));
    const content = el('div');
    content.append(el('h3', '', publication.title));
    if (authorText(publication)) content.append(el('p', 'publication-authors', authorText(publication)));
    if (publication.venue) content.append(el('p', 'publication-venue', publication.venue));
    if (publication.links && typeof publication.links === 'object') {
      const actions = el('div', 'publication-actions');
      Object.entries(publication.links).forEach(([label, url]) => {
        const anchor = link(label, url, 'publication-link');
        if (anchor) actions.append(anchor);
      });
      if (actions.childElementCount) content.append(actions);
    }
    [['Abstract', publication.abstract, false], ['BibTeX', publication.bibtex, true]].forEach(([label, text, code]) => {
      if (!text) return;
      const details = el('details');
      details.append(el('summary', '', label));
      details.append(el(code ? 'pre' : 'p', code ? 'bibtex' : 'publication-abstract', text));
      content.append(details);
    });
    article.append(content); return article;
  };
  const selected = allPublications.filter(p => p.selected);
  if ($('[data-selected-section]') && selected.length) {
    $('[data-selected-section]').hidden = false;
    selected.slice(0, 3).forEach((p, i) => $('[data-selected-publications]').append(publicationNode(p, i)));
  }
  const publicationList = $('[data-publications]');
  if (publicationList) {
    const scholarLink = $('[data-scholar-link]');
    if (safeUrl(data.scholar)) { scholarLink.href = safeUrl(data.scholar); scholarLink.hidden = false; }
    if (allPublications.length) {
      $('[data-publications-empty]').hidden = true;
      $('[data-publication-tools]').hidden = false;
      $('[data-result-count]').hidden = false;
      const search = $('#publication-search');
      const yearSelect = $('#publication-year');
      const years = [...new Set(allPublications.map(p => String(p.year || '')).filter(Boolean))].sort((a,b) => Number(b) - Number(a));
      years.forEach(year => {
        const option = el('option', '', year); option.value = year; yearSelect.append(option);
      });
      const renderPublications = () => {
        const normalize = value => String(value).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
        const query = normalize(search.value).trim();
        const visible = allPublications.filter(p =>
          (yearSelect.value === 'all' || String(p.year) === yearSelect.value) &&
          normalize([p.title, authorText(p), p.venue || '', p.abstract || ''].join(' ')).includes(query)
        );
        publicationList.replaceChildren();
        let previousYear = null;
        visible.forEach((p, index) => {
          const year = String(p.year || 'Undated');
          if (year !== previousYear) { publicationList.append(el('h2', 'publication-year-heading', year)); previousYear = year; }
          publicationList.append(publicationNode(p, index));
        });
        $('[data-result-count]').textContent = visible.length + (visible.length === 1 ? ' publication' : ' publications');
        $('[data-no-results]').hidden = visible.length !== 0;
      };
      search.addEventListener('input', renderPublications);
      yearSelect.addEventListener('change', renderPublications);
      renderPublications();
    }
  }

  // Teaching and conference contributions: one data source for pages and CV.
  const teaching = (Array.isArray(data.teaching) ? data.teaching : [])
    .filter(item => item && typeof item.title === 'string' && item.title.trim());
  const talks = (Array.isArray(data.talks) ? data.talks : [])
    .filter(item => item && typeof item.title === 'string' && item.title.trim())
    .slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const talkDate = value => {
    if (!value) return '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return String(value);
    const date = new Date(value + 'T12:00:00');
    return Number.isNaN(date.valueOf()) ? String(value)
      : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  };
  const renderActivities = (kind, records) => {
    const container = $('[data-' + kind + '-list]');
    if (!container) return;
    const intro = $('[data-' + kind + '-intro]');
    const introText = data[kind + 'Intro'];
    if (intro && typeof introText === 'string') intro.textContent = introText;
    container.replaceChildren();
    const hasRecords = records.length > 0;
    container.hidden = !hasRecords;
    $('[data-' + kind + '-empty]').hidden = hasRecords;
    const yearGroups = new Map();
    records.forEach(item => {
      const grouped = kind === 'teaching';
      let parent = container;
      if (grouped) {
        if (!yearGroups.has(item.period)) {
          const section = el('section', 'teaching-year');
          if (item.period) section.append(el('h2', '', item.period));
          const list = el('ul', 'teaching-courses');
          section.append(list);
          yearGroups.set(item.period, list);
          container.append(section);
        }
        parent = yearGroups.get(item.period);
        const entry = el('li');
        const title = item.title.trim();
        const label = title + (/[.!?]$/.test(title) ? '' : '.');
        const heading = el('strong');
        heading.append(link(label, item.url) || document.createTextNode(label));
        entry.append(heading);
        const context = [item.course, item.institution].filter(Boolean).join(' · ');
        if (context) entry.append(' ' + context + (/[.!?]$/.test(context) ? '' : '.'));
        const notes = [item.role, item.description].filter(Boolean);
        if (notes.length) {
          const details = el('ul', 'teaching-details');
          notes.forEach(note => details.append(el('li', '', note)));
          entry.append(details);
        }
        if (item.links && typeof item.links === 'object') {
          const actions = el('div', 'activity-links');
          Object.entries(item.links).forEach(([label, url]) => {
            const anchor = link(label, url, 'publication-link');
            if (anchor) actions.append(anchor);
          });
          if (actions.childElementCount) entry.append(actions);
        }
        parent.append(entry);
        return;
      }
      const article = el('article', 'activity-entry');
      const when = el('div', 'activity-date');
      if (kind === 'talks' && item.date) {
        const time = el('time', '', talkDate(item.date));
        if (/^\d{4}-\d{2}-\d{2}$/.test(item.date)) time.dateTime = item.date;
        when.append(time);
      } else if (item.period) when.textContent = item.period;
      const content = el('div', 'activity-content');
      const category = kind === 'talks' ? (item.type || 'Talk') : item.role;
      if (category) content.append(el('p', kind === 'talks' ? 'activity-kind contribution-type' : 'activity-kind', category));
      content.append(el('h2', '', item.title));
      const context = kind === 'talks' ? [item.event, item.location]
        : [item.course, item.institution];
      const contextText = context.filter(Boolean).join(' · ');
      if (contextText) content.append(el('p', 'activity-context', contextText));
      if (item.description) content.append(el('p', 'activity-description', item.description));
      if (item.links && typeof item.links === 'object') {
        const actions = el('div', 'activity-links');
        Object.entries(item.links).forEach(([label, url]) => {
          const anchor = link(label, url, 'publication-link');
          if (anchor) actions.append(anchor);
        });
        if (actions.childElementCount) content.append(actions);
      }
      article.append(when, content);
      parent.append(article);
    });
  };
  renderActivities('teaching', teaching);

  // Keep all contributions chronological; use the type to filter oral and poster presentations.
  const contributionFilters = $('[data-contribution-filters]');
  if (contributionFilters) {
    const counter = $('[data-contribution-count]');
    const hasContributions = talks.length > 0;
    contributionFilters.hidden = !hasContributions;
    counter.hidden = !hasContributions;
    const categoryOf = item => /poster/i.test(String(item.type || '')) ? 'poster' : 'talk';
    let selectedType = null;
    const filterButtons = [];
    const renderContributions = () => {
      const visible = talks.filter(item => selectedType === null || categoryOf(item) === selectedType);
      renderActivities('talks', visible);
      counter.textContent = visible.length + (visible.length === 1 ? ' contribution' : ' contributions');
      filterButtons.forEach(({ button, type }) => button.setAttribute('aria-pressed', String(type === selectedType)));
      const emptyTitle = $('[data-contribution-empty-title]');
      const emptyText = $('[data-contribution-empty-text]');
      if (selectedType === 'talk') {
        emptyTitle.textContent = 'Talks to come.';
        emptyText.textContent = 'Talks and seminars will be listed here.';
      } else if (selectedType === 'poster') {
        emptyTitle.textContent = 'Posters to come.';
        emptyText.textContent = 'Poster presentations will be listed here.';
      } else {
        emptyTitle.textContent = 'Research in conversation.';
        emptyText.textContent = 'Conference talks, posters and seminars will be listed here.';
      }
    };
    [
      { label: 'All Contributions', type: null },
      { label: 'Talks', type: 'talk' },
      { label: 'Poster Sessions', type: 'poster' }
    ].forEach(({ label, type }) => {
      const button = el('button', 'contribution-filter', label);
      button.type = 'button';
      button.setAttribute('aria-controls', 'contribution-list');
      button.addEventListener('click', () => { selectedType = type; renderContributions(); });
      filterButtons.push({ button, type });
      contributionFilters.append(button);
    });
    renderContributions();
  }

  // Shared resources. Category filters are generated from the actual material types.
  const materialList = $('[data-materials-list]');
  if (materialList) {
    const intro = $('[data-materials-intro]');
    if (typeof data.materialsIntro === 'string') intro.textContent = data.materialsIntro;
    const materials = (Array.isArray(data.materials) ? data.materials : [])
      .filter(item => item && typeof item.title === 'string' && item.title.trim())
      .map(item => ({ ...item, type: typeof item.type === 'string' && item.type.trim() ? item.type.trim() : 'Other' }));
    const hasMaterials = materials.length > 0;
    materialList.hidden = !hasMaterials;
    $('[data-materials-empty]').hidden = hasMaterials;
    const filters = $('[data-material-filters]');
    const counter = $('[data-material-count]');
    filters.hidden = !hasMaterials;
    counter.hidden = !hasMaterials;
    let selectedType = null;
    const filterButtons = [];
    const renderMaterials = () => {
      const visible = materials.filter(item => selectedType === null || item.type === selectedType);
      materialList.replaceChildren();
      visible.forEach(item => {
        const article = el('article', 'activity-entry material-entry');
        const meta = el('div', 'material-meta');
        meta.append(el('span', 'activity-kind', item.type));
        if (item.year) meta.append(el('span', 'activity-date', item.year));
        const content = el('div', 'activity-content');
        content.append(el('h2', '', item.title));
        if (item.context) content.append(el('p', 'activity-context', item.context));
        if (item.description) content.append(el('p', 'activity-description', item.description));
        if (item.links && typeof item.links === 'object') {
          const actions = el('div', 'activity-links');
          Object.entries(item.links).forEach(([label, url]) => {
            const anchor = link(label, url, 'publication-link');
            if (anchor) actions.append(anchor);
          });
          if (actions.childElementCount) content.append(actions);
        }
        const previewSource = safeUrl(item.preview);
        if (previewSource) {
          const urls = item.links && typeof item.links === 'object' ? Object.values(item.links) : [];
          const target = urls.find(url => safeUrl(url));
          const preview = link('', target, 'material-preview') || el('div', 'material-preview');
          if (target) preview.setAttribute('aria-label', 'Open ' + item.title);
          const image = el('img');
          image.src = previewSource;
          image.alt = item.previewAlt || 'Preview of ' + item.title;
          image.setAttribute('width', Number(item.previewWidth) > 0 ? item.previewWidth : 640);
          image.setAttribute('height', Number(item.previewHeight) > 0 ? item.previewHeight : 900);
          // Keep the intrinsic proportions even while external styles are loading.
          image.style.width = '100%';
          image.style.height = 'auto';
          image.style.maxHeight = '280px';
          image.style.objectFit = 'contain';
          image.setAttribute('loading', 'lazy');
          image.setAttribute('decoding', 'async');
          image.addEventListener('error', () => {
            preview.remove();
            article.classList.remove('material-with-preview');
          }, { once: true });
          preview.append(image);
          meta.prepend(preview);
          article.classList.add('material-with-preview');
        }
        article.append(meta, content); materialList.append(article);
      });
      counter.textContent = visible.length + (visible.length === 1 ? ' resource' : ' resources');
      filterButtons.forEach(({ button, type }) => button.setAttribute('aria-pressed', String(type === selectedType)));
    };
    const addFilter = (label, type) => {
      const button = el('button', 'material-filter', label);
      button.type = 'button';
      button.addEventListener('click', () => { selectedType = type; renderMaterials(); });
      filterButtons.push({ button, type });
      filters.append(button);
    };
    if (hasMaterials) {
      addFilter('All materials', null);
      [...new Set(materials.map(item => item.type))].sort((a, b) => a.localeCompare(b))
        .forEach(type => addFilter(type, type));
      renderMaterials();
    }
  }

  // CV: optional sections, optional PDF, and a print-friendly layout.
  const cvDownload = $('[data-cv-download]');
  if (cvDownload && safeUrl(data.cvPdf)) { cvDownload.href = safeUrl(data.cvPdf); cvDownload.hidden = false; }
  const cvSections = $('[data-cv-sections]');
  if (cvSections) {
    cvSections.replaceChildren();
    const sections = (Array.isArray(data.cv) ? data.cv : []).map(section => {
      // Explicit CV entries take precedence over automatically generated summaries.
      if (Array.isArray(section.entries) && section.entries.length) return section;
      const teachingSection = section.title === 'Teaching';
      const records = teachingSection ? teaching : (['Contributions', 'Talks & conferences'].includes(section.title) ? talks : null);
      if (!records) return section;
      return { ...section, entries: records.map(item => ({
        title: item.title,
        date: teachingSection ? item.period : talkDate(item.date),
        subtitle: (teachingSection ? [item.role, item.course, item.institution] : [item.type, item.event, item.location]).filter(Boolean).join(' · '),
        description: item.description || ''
      })) };
    }).filter(section => Array.isArray(section.entries) && section.entries.length);
    sections.forEach(section => {
      const block = el('section', 'cv-section'); block.append(el('h2', '', section.title));
      const entries = el('div', 'cv-entries');
      section.entries.forEach(entry => {
        const article = el('article', 'cv-entry');
        if (entry.date) article.append(el('span', 'cv-date', entry.date));
        const heading = el('h3'); heading.append(link(entry.title, entry.url) || document.createTextNode(entry.title || ''));
        article.append(heading);
        if (entry.subtitle) article.append(el('p', 'cv-subtitle', entry.subtitle));
        if (entry.description) article.append(el('p', 'cv-description', entry.description));
        entries.append(article);
      });
      block.append(entries); cvSections.append(block);
    });
    $('[data-cv-interests]').textContent = topics.map(topic => topic.title).join(' · ');
    if (sections.some(section => section.title !== 'Affiliation') || data.cvPdf) $('[data-cv-note]').hidden = true;
  }
  $$('a[href]').forEach(configureExternalLink);
})();
