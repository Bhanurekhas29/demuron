import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api.js';

export default function useCardSection(name) {
  const [section, setSection] = useState(null);
  useEffect(() => {
    apiRequest(`public/section.php?name=${name}`).then((result) => setSection(result.section)).catch(() => setSection(null));
  }, [name]);
  return section;
}
