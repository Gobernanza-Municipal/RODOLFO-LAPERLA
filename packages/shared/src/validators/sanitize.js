const HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[&<>"']/g, (ch) => HTML_ENTITIES[ch]);
}
