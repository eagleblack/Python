import React, { useEffect, useMemo, useRef, useState } from 'react';

export type SingleOption = {
  value: string;
  label: string;
};

type SingleSelectProps = {
  label?: string;
  icon?: React.ReactNode;
  options: SingleOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
  maxHeight?: number;
};

const SingleSelect: React.FC<SingleSelectProps> = ({
  label,
  icon,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = true,
  disabled = false,
  className = '',
  maxHeight = 240,
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return options;
    return options.filter((o) => o.label.toLowerCase().includes(term));
  }, [options, search]);

  const labelText = useMemo(() => {
    const current = options.find((o) => o.value === value);
    return current ? current.label : placeholder;
  }, [options, value, placeholder]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!(e.target instanceof Node)) return;
      if (!containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 flex items-center justify-center pointer-events-none">
          {icon}
        </div>
      )}
      {label && (
        <label className="sr-only">{label}</label>
      )}
      <button
        type="button"
        className={`w-full text-left ${icon ? 'pl-10' : 'pl-4'} pr-9 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-sm md:text-base flex items-center justify-between`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
      >
        <span className={`truncate ${value ? 'text-gray-900' : 'text-gray-400'}`}>{labelText}</span>
        <svg className="w-4 h-4 text-gray-400 ml-2 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
          {searchable && (
            <div className="p-2 border-b border-gray-200">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
            </div>
          )}
          <div className="max-h-[var(--dd-max-h)] overflow-auto" style={{ ['--dd-max-h' as any]: `${maxHeight}px` }}>
            {filtered.length > 0 ? (
              <ul className="py-1" role="listbox">
                {filtered.map((opt) => (
                  <li key={opt.value}>
                    <button
                      type="button"
                      className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 text-sm ${value === opt.value ? 'bg-purple-50 text-purple-700' : ''}`}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                    >
                      {opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-3 text-gray-500 text-sm">No options</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleSelect;

