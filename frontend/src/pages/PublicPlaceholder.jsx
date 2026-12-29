import { useEffect } from 'react';
import { useSite } from '../config/SiteContext.jsx';

// Stands in until the page is built.
export default function PublicPlaceholder({ title }) {
  const { name } = useSite();
  useEffect(() => {
    document.title = `${title} | ${name}`;
  }, [title, name]);

  return (
    <div className="page-center">
      <h1>{title}</h1>
      <p>This page is being built.</p>
    </div>
  );
}
