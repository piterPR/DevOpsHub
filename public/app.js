const tabsEl = document.querySelector('.tabs');
const markdownEl = document.getElementById('markdown');
const pageCount = document.getElementById('pageCount');
let pages = [];

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const renderInline = (value) => {
  const parts = value.split(/`([^`]+)`/g);
  return parts
    .map((part, index) => {
      if (index % 2 === 1) {
        const escaped = escapeHtml(part);
        return `<code class="copyable" data-copy="${escaped}" data-tooltip="Click to copy">${escaped}</code>`;
      }
      return escapeHtml(part);
    })
    .join('');
};

const renderMarkdown = (text) => {
  const lines = text.split('\n');
  const html = [];
  let inCodeBlock = false;
  let codeBuffer = [];

  const flushCode = () => {
    if (!codeBuffer.length) return;
    html.push(`<pre><code>${escapeHtml(codeBuffer.join('\n'))}</code></pre>`);
    codeBuffer = [];
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        inCodeBlock = false;
        flushCode();
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (line.startsWith('# ')) {
      html.push(`<h1>${escapeHtml(line.replace('# ', '').trim())}</h1>`);
    } else if (line.startsWith('## ')) {
      html.push(`<h2>${escapeHtml(line.replace('## ', '').trim())}</h2>`);
    } else if (line.startsWith('### ')) {
      html.push(`<h3>${escapeHtml(line.replace('### ', '').trim())}</h3>`);
    } else if (line.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        const raw = lines[i].replace('- ', '').trim();
        items.push(`<li>${renderInline(raw)}</li>`);
        i += 1;
      }
      i -= 1;
      html.push(`<ul>${items.join('')}</ul>`);
    } else if (line.trim()) {
      html.push(`<p>${renderInline(line)}</p>`);
    }
  }

  flushCode();
  markdownEl.innerHTML = html.join('');
};

const setActiveTab = (id) => {
  tabsEl.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.id === id);
  });
};

const loadMarkdown = async (page) => {
  try {
    const response = await fetch(page.file);
    if (!response.ok) throw new Error('load failed');
    const text = await response.text();
    renderMarkdown(text);
  } catch (error) {
    markdownEl.innerHTML = '<p>Unable to load markdown.</p>';
  }
};

const renderTabs = () => {
  tabsEl.innerHTML = '';
  pages.forEach((page, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `tab${index === 0 ? ' is-active' : ''}`;
    button.dataset.id = page.id;
    button.textContent = page.title;
    button.addEventListener('click', () => {
      setActiveTab(page.id);
      loadMarkdown(page);
    });
    tabsEl.appendChild(button);
  });

  pageCount.textContent = `${pages.length} pages`;
};

const loadPages = async () => {
  try {
    const response = await fetch('/content/index.json');
    if (!response.ok) throw new Error('index failed');
    const data = await response.json();
    pages = data;
    renderTabs();
    if (pages.length) {
      setActiveTab(pages[0].id);
      await loadMarkdown(pages[0]);
    }
  } catch (error) {
    markdownEl.innerHTML = '<p>No content available.</p>';
  }
};

loadPages();

document.addEventListener('click', (event) => {
  const code = event.target.closest('code.copyable');
  if (!code) return;
  const text = code.dataset.copy || code.textContent || '';
  if (!text) return;
  navigator.clipboard.writeText(text).then(
    () => {
      code.classList.add('is-copied');
      setTimeout(() => {
        code.classList.remove('is-copied');
      }, 1200);
    },
    () => {
      code.classList.add('is-failed');
      setTimeout(() => {
        code.classList.remove('is-failed');
      }, 1200);
    },
  );
});
