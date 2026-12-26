import once from './once';

export default function domReady() {
  if (document.readyState !== 'loading') return Promise.resolve();
  return new Promise((resolve) => {
    once(document, 'DOMContentLoaded', resolve);
  });
}
