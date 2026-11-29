import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], lang: propLang }) {
  const params = useParams();
  const lang = propLang || params.lang || 'en';

  if (!items || items.length === 0) return null;

  const resolvePath = (rawTo) => {
    if (!rawTo) return `/${lang}`;
    if (rawTo.startsWith('http://') || rawTo.startsWith('https://')) return rawTo;
    if (rawTo.startsWith(`/${lang}`)) return rawTo;
    if (rawTo.startsWith('/#') || rawTo.startsWith('#')) {
      const hashPart = rawTo.startsWith('/') ? rawTo.substring(1) : rawTo;
      return `/${lang}${hashPart}`;
    }
    const clean = rawTo.replace(/^\/(en|id)(\/|$)/, '').replace(/^\/+/, '');
    return `/${lang}/${clean}`;
  };

  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex items-center flex-wrap gap-2 text-xs text-slate-400 font-medium">
        <li className="inline-flex items-center">
          <Link
            to={`/${lang}`}
            className="inline-flex items-center gap-1.5 hover:text-[#fec003] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const targetUrl = resolvePath(item.to);
          return (
            <li key={index} className="inline-flex items-center gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              {isLast ? (
                <span className="text-[#fec003] font-semibold" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={targetUrl}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
