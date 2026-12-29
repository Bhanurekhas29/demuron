import { useEffect } from 'react';
import { apiRequest } from '../services/api.js';

// Page title and meta description from Access Control > SEO Settings
export default function usePageMeta(page, fallback, siteName) {
  useEffect(() => {
    let current = true;
    document.title = fallback;
    apiRequest(`public/seo.php?page=${page}`).then(({ seo }) => {
      // An empty field comes back as the website name
      if (!current) return;
      if (seo.meta_title !== siteName) document.title = seo.meta_title;
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.head.appendChild(document.createElement('meta'));
        tag.name = 'description';
      }
      tag.content = seo.meta_description === siteName ? '' : seo.meta_description;
    }).catch(() => {});
    return () => { current = false; };
  }, [page, fallback, siteName]);
}
