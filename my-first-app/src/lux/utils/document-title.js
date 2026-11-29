export function setDocumentTitle(title) {
  if (typeof document !== 'undefined' && title) {
    document.title = title;
  }
}
