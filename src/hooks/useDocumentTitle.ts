import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | BOOKORA` : 'BOOKORA | Discover Your Next Favourite Book';
  }, [title]);
}
