/**
 * Zero-dependency rehype plugin for C1ves blog:
 * 1. Adds tabindex="-1" to headings with id (accessible scrollspy & anchor focus).
 * 2. Wraps Shiki <pre> code blocks in a clean header + body wrapper with language pill and copy button.
 * 3. Wraps <table> in a horizontally scrollable container.
 * 4. Adds lazy loading and lightbox trigger class to markdown images.
 */
function walk(node, callback, parent = null, index = -1) {
  if (!node || typeof node !== 'object') return;
  const result = callback(node, parent, index);
  if (result === 'skip') return;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      walk(node.children[i], callback, node, i);
    }
  }
}

const LANG_LABELS = {
  bash: 'bash',
  sh: 'sh',
  shell: 'shell',
  zsh: 'zsh',
  python: 'python',
  py: 'python',
  php: 'php',
  js: 'javascript',
  javascript: 'javascript',
  ts: 'typescript',
  typescript: 'typescript',
  html: 'html',
  css: 'css',
  json: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  sql: 'sql',
  http: 'http',
  plaintext: 'text',
  text: 'text',
  txt: 'text',
};

export function rehypeBlogEnhancements() {
  return (tree) => {
    walk(tree, (node, parent, index) => {
      if (node.type !== 'element') return;

      // 1. Headings with id -> tabindex="-1" for accessible anchor/scrollspy navigation
      if (/^h[1-6]$/.test(node.tagName) && node.properties?.id) {
        node.properties.tabIndex = -1;
        return;
      }

      // 2. Wrap <pre> code blocks with header bar + copy button
      if (node.tagName === 'pre' && parent && Array.isArray(parent.children)) {
        const rawLang =
          String(node.properties?.dataLanguage || node.properties?.['data-language'] || '').trim().toLowerCase();
        const langLabel = LANG_LABELS[rawLang] || (rawLang && rawLang !== 'plaintext' ? rawLang : 'text');

        const wrapper = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['code-block'] },
          children: [
            {
              type: 'element',
              tagName: 'div',
              properties: { className: ['code-header'] },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['code-lang'] },
                  children: [{ type: 'text', value: langLabel }],
                },
                {
                  type: 'element',
                  tagName: 'button',
                  properties: {
                    type: 'button',
                    className: ['code-copy'],
                    'aria-label': '复制代码',
                    'data-copy-btn': '',
                  },
                  children: [
                    {
                      type: 'element',
                      tagName: 'span',
                      properties: { className: ['code-copy-text'] },
                      children: [{ type: 'text', value: 'Copy' }],
                    },
                  ],
                },
              ],
            },
            node,
          ],
        };

        parent.children[index] = wrapper;
        return 'skip';
      }

      // 3. Wrap <table> for responsive horizontal scrolling
      if (node.tagName === 'table' && parent && Array.isArray(parent.children)) {
        const tableWrap = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'], tabIndex: 0, role: 'region', 'aria-label': '数据表格' },
          children: [node],
        };
        parent.children[index] = tableWrap;
        return 'skip';
      }

      // 4. Optimize markdown images & mark for lightbox
      if (node.tagName === 'img') {
        node.properties = node.properties || {};
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
        node.properties['data-lightbox'] = 'true';
        if (!node.properties.alt || node.properties.alt === 'alt text') {
          node.properties.alt = '文章配图';
        }
      }
    });
  };
}
