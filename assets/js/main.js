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
  const link = (label, href, className, allowEmail = false) => {
    const url = safeUrl(href, allowEmail);
    if (!url) return null;
    const node = el('a', className, label);
    node.href = url;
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

  // Home page. Text uses textContent so pasted content remains plain text.
  const bio = $('[data-bio]');
  if (bio && Array.isArray(data.bio)) bio.replaceChildren(...data.bio.map(text => el('p', '', text)));
  const profileLinks = $('[data-profile-links]');
  if (profileLinks) {
    profileLinks.replaceChildren();
    const profiles = [
      ['Email', data.email ? 'mailto:' + data.email : '', true],
      ['Google Scholar', data.scholar], ['ORCID', data.orcid], ['GitHub', data.github]
    ];
    if (data.cvPdf) profiles.push(['CV', data.cvPdf]);
    profiles.forEach(([label, href, allowEmail]) => {
      const anchor = link(label, href, '', allowEmail);
      if (anchor) {
        const arrow = el('span', '', allowEmail ? '↗' : '↗');
        arrow.setAttribute('aria-hidden', 'true');
        anchor.append(arrow); profileLinks.append(anchor);
      }
    });
  }
  const photo = $('[data-photo]');
  if (photo && safeUrl(data.photo)) {
    const fallback = photo.src;
    const fallbackAlt = photo.alt;
    photo.addEventListener('error', () => {
      photo.src = fallback; photo.alt = fallbackAlt;
      $('[data-photo-caption]').textContent = 'Quantum theory & computation';
    }, { once: true });
    photo.src = safeUrl(data.photo);
    photo.alt = data.photoAlt || data.name;
    $('[data-photo-caption]').textContent = data.affiliation;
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
  const news = (Array.isArray(data.news) ? data.news : []).filter(item => item && typeof item.text === 'string' && item.text.trim());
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
      const text = el('p');
      text.append(link(item.text, item.url) || document.createTextNode(item.text));
      article.append(time, text); container.append(article);
    });
  }

  // Local, code-native illustrations. These are conceptual motifs, not data plots.
  const diagramPaths = {
    circuit: '<path d="M20 35h200M20 70h200M20 105h200"/><rect x="51" y="22" width="27" height="26" rx="2" fill="var(--surface)"/><path d="M59 28v14m11-14v14m-11-7h11M145 35v70"/><circle cx="145" cy="35" r="4" fill="currentColor"/><circle cx="145" cy="105" r="9" fill="var(--surface)"/><path d="M139 105h12m-6-6v12"/><rect x="95" y="57" width="27" height="26" rx="2" fill="var(--surface)"/><path d="m102 76 12-12m-12 0h12v12"/>',
    correlations: '<circle cx="71" cy="70" r="25"/><circle cx="169" cy="70" r="25"/><path d="M96 65c17-20 31-20 48 0M96 75c17 20 31 20 48 0M71 45V25m98 20V25M71 95v20m98-20v20"/><circle cx="71" cy="70" r="4" fill="currentColor"/><circle cx="169" cy="70" r="4" fill="currentColor"/><path d="M31 70h15m148 0h15"/>',
    dynamics: '<circle cx="120" cy="70" r="26"/><circle cx="120" cy="70" r="43" stroke-dasharray="2 6" opacity=".5"/><path d="M55 70h35m-9-6 9 6-9 6M150 70h35m-9-6 9 6-9 6M120 10v28m-6-9 6 9 6-9M120 102v28m-6-9 6 9 6-9"/><circle cx="120" cy="70" r="5" fill="currentColor"/><circle cx="43" cy="70" r="4"/><circle cx="198" cy="70" r="4"/>'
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
      const diagram = el('div', 'research-diagram'); diagram.setAttribute('aria-hidden', 'true');
      // The markup below is developer-owned. User content is never inserted as HTML.
      diagram.innerHTML = '<svg viewBox="0 0 240 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (diagramPaths[topic.diagram] || diagramPaths.circuit) + '</svg>';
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
    records.forEach(item => {
      const article = el('article', 'activity-entry');
      const when = el('div', 'activity-date');
      if (kind === 'talks' && item.date) {
        const time = el('time', '', talkDate(item.date));
        if (/^\d{4}-\d{2}-\d{2}$/.test(item.date)) time.dateTime = item.date;
        when.append(time);
      } else if (item.period) when.textContent = item.period;
      const content = el('div', 'activity-content');
      const category = kind === 'talks' ? item.type : item.role;
      if (category) content.append(el('p', 'activity-kind', category));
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
      article.append(when, content); container.append(article);
    });
  };
  renderActivities('teaching', teaching);
  renderActivities('talks', talks);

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
})();
