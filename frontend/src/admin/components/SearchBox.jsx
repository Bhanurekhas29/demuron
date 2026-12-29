import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { brand } from '../../config/brand.js';
import { search } from '../../services/admin.js';
import { SearchIcon, CloseIcon } from './Icons.jsx';
import useDismiss from './useDismiss.js';

export default function SearchBox() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ status: 'idle', groups: [] });
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false); // small screens
  const [active, setActive] = useState(-1);
  const close = useCallback(() => {
    setOpen(false);
    setExpanded(false);
  }, []);
  const ref = useDismiss(open || expanded, close);
  const items = results.groups.flatMap((group) => group.items);

  useEffect(() => {
    const term = query.trim();
    setActive(-1);
    if (term.length < 2) {
      setResults({ status: 'idle', groups: [] });
      return undefined;
    }
    let current = true;
    setResults({ status: 'loading', groups: [] });
    const timer = setTimeout(() => {
      search(term)
        .then((data) => current && setResults({ status: 'done', groups: data.groups }))
        .catch(() => current && setResults({ status: 'error', groups: [] }));
    }, 300);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query]);

  const choose = (item) => {
    close();
    setQuery('');
    navigate(item.route);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!items.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((index) => (index < 0 && step < 0 ? items.length - 1 : (index + step + items.length) % items.length));
    } else if (event.key === 'Enter' && items[active]) {
      choose(items[active]);
    }
  };

  const showList = open && results.status !== 'idle';
  let position = -1;

  return (
    <div className={`search${expanded ? ' expanded' : ''}`} ref={ref}>
      <button type="button" className="icon-btn search-toggle" aria-label="Search" onClick={() => setExpanded(true)}>
        <SearchIcon />
      </button>
      <div className="search-field">
        <SearchIcon />
        <input
          type="search"
          role="combobox"
          aria-label="Search"
          aria-expanded={showList}
          aria-controls="search-results"
          aria-activedescendant={active >= 0 ? `search-option-${active}` : undefined}
          placeholder={brand.searchPlaceholder}
          value={query}
          ref={(input) => expanded && input && !query && input.focus()}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <button type="button" className="icon-btn search-close" aria-label="Close search" onClick={close}>
          <CloseIcon />
        </button>
      </div>

      {showList && (
        <div className="pop search-results" id="search-results" role="listbox">
          {results.status === 'loading' && <p className="pop-state">Searching…</p>}
          {results.status === 'error' && <p className="pop-state">Search is not available right now.</p>}
          {results.status === 'done' && !items.length && <p className="pop-state">No results</p>}
          {results.groups.map((group) => (
            <div key={group.module} role="group" aria-label={group.module}>
              <h3 className="group-title">{group.module}</h3>
              {group.items.map((item) => {
                position += 1;
                const index = position;
                return (
                  <button type="button" key={item.id} id={`search-option-${index}`} role="option"
                    aria-selected={index === active} className={`result${index === active ? ' active' : ''}`}
                    onClick={() => choose(item)}>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
