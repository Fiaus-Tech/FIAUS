import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { MapPin, Plane, Search } from 'lucide-react';
import { airportByCode, searchAirports } from './airports';

// Type-to-search airport picker: type a city, airport, country or IATA
// code ("dha", "bangladesh", "DAC", "دكا") and pick from the dropdown.
// Full keyboard support (↑ ↓ Enter Esc) + ARIA combobox semantics.
export default function AirportAutocomplete({
  id, label, value, onChange, t, ar, inputCls, labelCls, placeholder,
}) {
  const selected = airportByCode(value);
  const display = selected
    ? `${ar ? selected.cityAr : selected.city} (${selected.code})`
    : value || '';
  const [text, setText] = useState(display);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId().replace(/:/g, '');

  // Keep the box in sync when the value changes from outside
  // (swap button, popular-route chips) — but never while typing.
  useEffect(() => { if (!open) setText(display); }, [display, open]);

  const results = useMemo(() => searchAirports(query, 8), [query]);

  useEffect(() => { setActive(0); }, [query, open]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const pick = (airport) => {
    onChange(airport.code);
    setText(`${ar ? airport.cityAr : airport.city} (${airport.code})`);
    setQuery('');
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      setActive((i) => {
        const n = results.length;
        if (!n) return 0;
        return e.key === 'ArrowDown' ? (i + 1) % n : (i - 1 + n) % n;
      });
    } else if (e.key === 'Enter') {
      if (open && results[active]) {
        e.preventDefault();
        pick(results[active]);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
      setText(display);
    }
  };

  return (
    <div ref={rootRef} className="relative min-w-0">
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-600 dark:text-sky-300"
          aria-hidden="true"
        />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && results[active] ? `${listId}-${results[active].code}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck="false"
          className={`${inputCls} travel-airport-input w-full ps-10 pe-16`}
          placeholder={placeholder || t('Type city, airport or code…', 'اكتب المدينة أو المطار أو الرمز…')}
          value={text}
          onFocus={(e) => { setQuery(''); setOpen(true); e.target.select(); }}
          onChange={(e) => { setText(e.target.value); setQuery(e.target.value); setOpen(true); }}
          onKeyDown={onKeyDown}
          onBlur={() => {
            // Delay so a tap/click on an option registers first.
            setTimeout(() => {
              if (!rootRef.current?.contains(document.activeElement)) {
                setOpen(false);
                setQuery('');
                setText(display);
              }
            }, 120);
          }}
        />
        {selected && (
          <span
            className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 rounded-md bg-sky-700 px-1.5 py-0.5 font-mono text-[11px] font-extrabold tracking-widest text-white"
            dir="ltr"
            aria-hidden="true"
          >
            {selected.code}
          </span>
        )}
      </div>

      {open && (
        <ul
          id={listId}
          ref={listRef}
          role="listbox"
          aria-label={label}
          className="travel-airport-list absolute start-0 top-full z-40 mt-2 max-h-[320px] w-[min(380px,92vw)] min-w-full overflow-y-auto rounded-2xl border border-sky-100 bg-white p-1.5 shadow-[0_28px_56px_-20px_rgba(8,47,73,0.5)] dark:border-slate-700 dark:bg-navy-850"
        >
          {!query && (
            <li className="px-3 pb-1 pt-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400" aria-hidden="true">
              {t('Popular airports', 'مطارات شائعة')}
            </li>
          )}
          {results.length === 0 && (
            <li className="px-3 py-3.5 text-sm text-slate-500 dark:text-slate-400" role="option" aria-selected="false">
              {t('No airport found — try a city or code like DAC.', 'لم يتم العثور على مطار — جرّب مدينة أو رمزاً مثل DAC.')}
            </li>
          )}
          {results.map((a, i) => (
            <li
              key={a.code}
              id={`${listId}-${a.code}`}
              role="option"
              aria-selected={a.code === value}
              data-active={i === active}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => { e.preventDefault(); pick(a); }}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                i === active
                  ? 'bg-gradient-to-r from-sky-50 to-amber-50 dark:from-sky-950 dark:to-amber-950/40'
                  : ''
              } ${a.code === value ? 'ring-1 ring-inset ring-sky-300 dark:ring-sky-700' : ''}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-700/10 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                <Plane className="h-4 w-4 rotate-45" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-bold leading-tight text-slate-900 dark:text-white">
                  {ar ? a.cityAr : a.city}
                  <span className="font-semibold text-slate-500 dark:text-slate-400"> · {a.country}</span>
                </span>
                <span className="flex items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{a.name}</span>
                </span>
              </span>
              <span className="shrink-0 rounded-md bg-[#082f49] px-2 py-1 font-mono text-xs font-extrabold tracking-widest text-white dark:bg-sky-700" dir="ltr">
                {a.code}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
