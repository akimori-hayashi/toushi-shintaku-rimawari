'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InputForm from '@/components/InputForm';
import ResultTable from '@/components/ResultTable';
import ShareButton from '@/components/ShareButton';
import { Fund, FundResult, DEFAULT_FUNDS, calcAllFunds } from '@/lib/calc';

function FundTool() {
  const searchParams = useSearchParams();

  const parseFromUrl = (): {
    initialAmount: number;
    monthlyAmount: number;
    years: number;
    funds: Fund[];
  } | null => {
    const initial = searchParams.get('initial');
    const monthly = searchParams.get('monthly');
    const yearsParam = searchParams.get('years');
    const fundsParam = searchParams.get('funds');
    if (!initial || !monthly || !yearsParam || !fundsParam) return null;
    try {
      const funds = JSON.parse(decodeURIComponent(fundsParam)) as Fund[];
      return {
        initialAmount: Number(initial),
        monthlyAmount: Number(monthly),
        years: Number(yearsParam),
        funds,
      };
    } catch {
      return null;
    }
  };

  const urlState = parseFromUrl();

  const [initialAmount, setInitialAmount] = useState(urlState?.initialAmount ?? 100);
  const [monthlyAmount, setMonthlyAmount] = useState(urlState?.monthlyAmount ?? 3);
  const [years, setYears] = useState(urlState?.years ?? 20);
  const [funds, setFunds] = useState<Fund[]>(urlState?.funds ?? DEFAULT_FUNDS);
  const [results, setResults] = useState<FundResult[]>([]);
  const [explanation, setExplanation] = useState('');
  const [loadingExplain, setLoadingExplain] = useState(false);
  const [explainError, setExplainError] = useState('');
  const [hasCalculated, setHasCalculated] = useState(false);

  useEffect(() => {
    if (urlState) {
      handleCalculate(urlState.initialAmount, urlState.monthlyAmount, urlState.years, urlState.funds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCalculate = (
    ia = initialAmount,
    ma = monthlyAmount,
    yr = years,
    fd = funds
  ) => {
    const res = calcAllFunds({ initialAmount: ia, monthlyAmount: ma, years: yr, funds: fd });
    setResults(res);
    setHasCalculated(true);
    setExplanation('');
    setExplainError('');
  };

  const handleExplain = async () => {
    setLoadingExplain(true);
    setExplainError('');
    setExplanation('');
    try {
      const payload = {
        conditions: { initialAmount, monthlyAmount, years },
        results,
      };
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setExplanation(data.explanation);
    } catch (e) {
      setExplainError(
        e instanceof Error ? e.message : 'AIによる解説の取得に失敗しました。'
      );
    } finally {
      setLoadingExplain(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* ヘッダー */}
      <header className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
          投資信託 利回り比較・計算ツール
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          複利＋毎月積立シミュレーションで複数ファンドを比較
        </p>
      </header>

      {/* 入力フォーム */}
      <InputForm
        initialAmount={initialAmount}
        monthlyAmount={monthlyAmount}
        years={years}
        funds={funds}
        onChangeInitialAmount={setInitialAmount}
        onChangeMonthlyAmount={setMonthlyAmount}
        onChangeYears={setYears}
        onChangeFunds={setFunds}
        onCalculate={() => handleCalculate()}
      />

      {/* 結果表示 */}
      {hasCalculated && results.length > 0 && (
        <>
          <ResultTable results={results} />

          {/* シェア + AI解説 */}
          <div className="flex flex-wrap gap-3 items-center">
            <ShareButton
              initialAmount={initialAmount}
              monthlyAmount={monthlyAmount}
              years={years}
              funds={funds}
            />
            <button
              onClick={handleExplain}
              disabled={loadingExplain}
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium px-5 py-2 rounded-xl hover:from-violet-700 hover:to-indigo-700 disabled:opacity-60 transition shadow"
            >
              {loadingExplain ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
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
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  AIが解説中...
                </>
              ) : (
                <>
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
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  AIで解説する
                </>
              )}
            </button>
          </div>

          {/* AI解説カード */}
          {(explanation || explainError) && (
            <div
              className={`rounded-2xl shadow-lg p-6 ${
                explainError
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-gradient-to-br from-violet-50 to-indigo-50 border border-indigo-200'
              }`}
            >
              <h3 className="text-base font-bold text-indigo-800 mb-3">AIによる解説</h3>
              {explainError ? (
                <p className="text-red-600 text-sm">{explainError}</p>
              ) : (
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {explanation}
                </p>
              )}
            </div>
          )}
        </>
      )}

      {/* フッター */}
      <footer className="text-center text-xs text-gray-400 pb-4">
        ※ このツールはシミュレーション目的のみです。実際の投資成果を保証するものではありません。
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">読み込み中...</div>}>
      <FundTool />
    </Suspense>
  );
}
