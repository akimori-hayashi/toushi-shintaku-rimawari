'use client';

import { useState } from 'react';
import { TaxResult, TaxInput } from '@/lib/taxCalc';

type Props = {
  result: TaxResult;
  input: TaxInput;
};

export default function AiExplanation({ result, input }: Props) {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [fetched, setFetched] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          result,
          sideJobType: input.sideJobType,
          salaryIncome: input.salaryIncome,
          sideJobIncome: input.sideJobIncome,
          sideJobExpenses: input.sideJobExpenses,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'エラーが発生しました');
      } else {
        setExplanation(data.explanation);
        setFetched(true);
      }
    } catch {
      setError('通信エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl shadow p-5">
      <div className="flex items-center gap-2 mb-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        <h3 className="text-base font-bold text-indigo-800">AI（Claude）による解説</h3>
      </div>

      {!fetched && !loading && (
        <button
          onClick={handleFetch}
          className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-xl hover:bg-indigo-700 transition shadow"
        >
          AIで解説を見る
        </button>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-3 py-6">
          <svg
            className="animate-spin h-6 w-6 text-indigo-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span className="text-indigo-600 font-medium">AIが解説を生成中...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {fetched && explanation && (
        <div className="space-y-3">
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{explanation}</p>
          <button
            onClick={handleFetch}
            className="text-xs text-indigo-500 hover:underline"
          >
            再生成する
          </button>
        </div>
      )}
    </div>
  );
}
