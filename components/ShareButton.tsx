'use client';

import { useState } from 'react';
import { Fund } from '@/lib/calc';

type Props = {
  initialAmount: number;
  monthlyAmount: number;
  years: number;
  funds: Fund[];
};

export default function ShareButton({ initialAmount, monthlyAmount, years, funds }: Props) {
  const [copied, setCopied] = useState(false);

  const buildShareUrl = () => {
    const params = new URLSearchParams();
    params.set('initial', String(initialAmount));
    params.set('monthly', String(monthlyAmount));
    params.set('years', String(years));
    params.set('funds', encodeURIComponent(JSON.stringify(funds)));
    return `${window.location.origin}/?${params.toString()}`;
  };

  const handleCopy = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 bg-white border border-blue-300 text-blue-700 font-medium px-4 py-2 rounded-xl hover:bg-blue-50 transition shadow-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        URLをシェア
      </button>
      {copied && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg animate-fade-in">
          コピーしました！
        </div>
      )}
    </div>
  );
}
