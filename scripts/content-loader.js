// Content loader: fetch site content JSON from jsDelivr (GitHub) and apply to elements with data-cms/data-cms-url
// Replace USERNAME/REPO@branch with your GitHub repo info after you push site-content.json
const JSON_URL = 'https://cdn.jsdelivr.net/gh/USERNAME/REPO@main/website/site-content.json';
// Development: add a cache-busting query param to ensure latest file is fetched during edits.
const DEV_CACHE_BUST = true; // set to false in production if you want CDN caching

async function loadSiteContent() {
  try {
    const fetchUrl = JSON_URL + (DEV_CACHE_BUST ? ('?_ts=' + Date.now()) : '');
    console.info('Fetching site content from', fetchUrl);
    const res = await fetch(fetchUrl, { cache: 'no-cache' });
    if (!res.ok) throw new Error('Failed to fetch content JSON: ' + res.status);
    const data = await res.json();
    console.info('Site content loaded', data);

    // map keys to elements
    document.querySelectorAll('[data-cms]').forEach(el => {
      const key = el.getAttribute('data-cms');
      if (!key || !(key in data)) return;
      const val = data[key];
      const tag = el.tagName.toUpperCase();
      if (tag === 'IMG') {
        el.src = val;
      } else if (tag === 'IFRAME') {
        el.src = val;
      } else if (tag === 'A') {
        el.href = val;
      } else if (tag === 'BUTTON') {
        // set visible text
        el.innerText = val;
      } else {
        el.innerText = val;
      }
    });

    // support separate URL keys on elements (data-cms-url)
    document.querySelectorAll('[data-cms-url]').forEach(el => {
      const urlKey = el.getAttribute('data-cms-url');
      if (!urlKey || !(urlKey in data)) return;
      const url = data[urlKey];
      const tag = el.tagName.toUpperCase();
      if (tag === 'A') el.href = url;
      else if (tag === 'BUTTON') {
        // remove previous click listeners by cloning node
        const newEl = el.cloneNode(true);
        newEl.addEventListener('click', () => window.open(url, '_blank'));
        el.parentNode.replaceChild(newEl, el);
      }
    });

  } catch (err) {
    console.error('Content loader error:', err);
  }
}

document.addEventListener('DOMContentLoaded', loadSiteContent);
