

// ==UserScript==
// @name         HorizonView - Leantime Task Links
// @namespace    https://github.com/Charis-Fernandes/leantime-github-task-links
// @version      1.2.1
// @description  Automatically links GitHub commit IDs to Leantime tickets.
// @author       HorizonView
// @homepageURL  https://github.com/Charis-Fernandes/leantime-github-task-links
// @supportURL   https://github.com/Charis-Fernandes/leantime-github-task-links/issues
// @updateURL    https://raw.githubusercontent.com/Charis-Fernandes/leantime-github-task-links/main/leantime-links.user.js
// @downloadURL  https://raw.githubusercontent.com/Charis-Fernandes/leantime-github-task-links/main/leantime-links.user.js
// @match        https://github.com/NextHorizonView/hvcrm/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==



(() => {
  'use strict';

  const LEANTIME_URL =
    'https://manage.horizonview.global/tickets/showKanban#/tickets/showTicket/';

  const BADGE_CLASS = 'hv-leantime-badge';
  const HOLDER_CLASS = 'hv-leantime-holder';
  const PROCESSED_ATTR = 'data-hv-leantime-ids';

  // Extract ALL #numbers, without requiring the word "task".
  function extractTaskIds(text) {
    const ids = [];
    const seen = new Set();

    const regex = /#\s*(\d+)/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const id = match[1];

      if (!seen.has(id)) {
        seen.add(id);
        ids.push(id);
      }
    }

    return ids;
  }

  function createBadge(id) {
    const link = document.createElement('a');

    link.className = BADGE_CLASS;
    link.href = LEANTIME_URL + encodeURIComponent(id);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    link.textContent = `↗ Leantime #${id}`;
    link.title = `Open Leantime task #${id}`;

    link.style.cssText = `
      display: inline-flex;
      align-items: center;
      margin-left: 6px;
      padding: 2px 7px;
      border: 1px solid var(--color-border-default, #d0d7de);
      border-radius: 999px;
      background: var(--color-canvas-subtle, #f6f8fa);
      color: var(--color-accent-fg, #0969da);
      font-size: 11px;
      font-weight: 600;
      line-height: 1.5;
      text-decoration: none;
      white-space: nowrap;
      vertical-align: middle;
    `;

    link.addEventListener('mouseenter', () => {
      link.style.textDecoration = 'underline';
    });

    link.addEventListener('mouseleave', () => {
      link.style.textDecoration = 'none';
    });

    return link;
  }

  function addLinks(element) {
    if (!(element instanceof HTMLElement)) return;

    if (element.closest(`.${BADGE_CLASS}, .${HOLDER_CLASS}`)) {
      return;
    }

    const ids = extractTaskIds(element.textContent || '');
    const signature = ids.join(',');

    if (element.getAttribute(PROCESSED_ATTR) === signature) {
      return;
    }

    const next = element.nextElementSibling;

    if (next?.classList.contains(HOLDER_CLASS)) {
      next.remove();
    }

    element.removeAttribute(PROCESSED_ATTR);

    if (!ids.length) return;

    element.setAttribute(PROCESSED_ATTR, signature);

    const holder = document.createElement('span');
    holder.className = HOLDER_CLASS;

    holder.style.cssText = `
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      margin-left: 2px;
    `;

    ids.forEach(id => {
      holder.appendChild(createBadge(id));
    });

    element.insertAdjacentElement('afterend', holder);
  }

  function scan() {
    if (!location.pathname.startsWith('/NextHorizonView/hvcrm/')) {
      return;
    }

    // GitHub commit history
    document.querySelectorAll(
      'main a[href*="/NextHorizonView/hvcrm/commit/"]'
    ).forEach(addLinks);

    // Individual commit pages
    document.querySelectorAll(
      'main h1, main h2, main .commit-title, main [data-testid="commit-title"]'
    ).forEach(addLinks);
  }

  let queued = false;

  function queueScan() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  }

  scan();

  const observer = new MutationObserver(queueScan);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  window.addEventListener('popstate', queueScan);

})();
