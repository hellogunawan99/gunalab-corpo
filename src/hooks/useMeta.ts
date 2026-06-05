import { useEffect } from 'react';

type Meta = {
  title: string;
  description: string;
  path?: string;
};

const SITE_NAME = 'Gunalab';
const SITE_URL = 'https://gunalab.id';

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useMeta({ title, description, path }: Meta) {
  useEffect(() => {
    const fullTitle = `${title} — ${SITE_NAME}`;
    document.title = fullTitle;

    setMeta('description', description);
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', description, 'property');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);

    const url = path ? `${SITE_URL}${path}` : SITE_URL;
    setMeta('og:url', url, 'property');

    return () => {
      // Tidak reset, biarkan halaman berikutnya menimpa
    };
  }, [title, description, path]);
}
