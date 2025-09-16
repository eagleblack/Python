import React, { useEffect, useMemo, useRef, useState } from 'react';

export type Option = {
  value: string;
  label: string;
};

type CheckboxMultiSelectProps = {
  label?: string;
  icon?: React.ReactNode;
  options: Option[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  showSelectAll?: boolean;
  className?: string;
  maxHeight?: number;
};

const CheckboxMultiSelect: React.FC<CheckboxMultiSelectProps> = ({
  label,
  icon,
  options,
  selectedValues,
  onChange,
  placeholder = 'Select...',
  searchable = true,
  disabled = false,
  showSelectAll = true,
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

  const summaryText = useMemo(() => {
    if (!selectedValues || selectedValues.length === 0) return placeholder;
    return `${selectedValues.length} selected`;
  }, [selectedValues, placeholder]);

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

  const toggleValue = (value: string) => {
    const set = new Set(selectedValues);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    onChange(Array.from(set));
  };

  const selectAll = () => {
    onChange(options.map((o) => o.value));
  };

  const clearAll = () => {
    onChange([]);
  };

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
        <span className={`truncate ${selectedValues.length ? 'text-gray-900' : 'text-gray-400'}`}>{summaryText}</span>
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
          {showSelectAll && (
            <div className="px-3 py-2 border-b border-gray-100 flex items-center gap-2 text-sm text-gray-700">
              <button type="button" className="px-2 py-1 rounded hover:bg-gray-100" onClick={selectAll}>Select all</button>
              <span className="text-gray-300">|</span>
              <button type="button" className="px-2 py-1 rounded hover:bg-gray-100" onClick={clearAll}>Clear</button>
            </div>
          )}
          <div className="max-h-[var(--dd-max-h)] overflow-auto" style={{ ['--dd-max-h' as any]: `${maxHeight}px` }}>
            {filtered.length > 0 ? (
              <ul className="py-1" role="listbox" aria-multiselectable>
                {filtered.map((opt) => {
                  const checked = selectedValues.includes(opt.value);
                  return (
                    <li key={opt.value}>
                      <label className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                          checked={checked}
                          onChange={() => toggleValue(opt.value)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    </li>
                  );
                })}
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

export default CheckboxMultiSelect;

