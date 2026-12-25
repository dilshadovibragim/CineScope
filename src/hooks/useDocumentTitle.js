import { useEffect } from 'react';
import { SITE_NAME } from '../utils/constants.js';

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME}: Discover movies worth watching`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
