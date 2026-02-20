'use client';

import { useState, useRef } from 'react';
import SimulatorForm from '@/components/SimulatorForm';
import ResultCard from '@/components/ResultCard';
import AiExplanation from '@/components/AiExplanation';
import ShareButton from '@/components/ShareButton';
import { TaxInput, TaxResult, calcTax } from '@/lib/taxCalc';

export default function Page() {
  const [result, setResult] = useState<TaxResult | null>(null);
  const [currentInput, setCurrentInput] = useState<TaxInput | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (input: TaxInput) => {
    const taxResult = calcTax(input);
    setResult(taxResult);
    setCurrentInput(input);
    // スクロールで結果へ
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* ヘッダー */}
      <header className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-900 tracking-tight">
          副業確定申告 税額簡易シミュレーター
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          給与収入と副業収入を入力して、おおよその税額と確定申告の必要性を確認できます
        </p>
      </header>

      {/* 入力フォーム */}
      <SimulatorForm onSubmit={handleSubmit} />

      {/* 結果表示 */}
      {result && currentInput && (
        <div ref={resultRef} className="space-y-5">
          <h2 className="text-xl font-bold text-blue-900">シミュレーション結果</h2>

          <ResultCard result={result} input={currentInput} />

          {/* AI解説 */}
          <AiExplanation result={result} input={currentInput} />

          {/* シェアボタン */}
          <div className="flex justify-center pt-2">
            <ShareButton />
          </div>
        </div>
      )}

      {/* フッター */}
      <footer className="text-center text-xs text-gray-400 pb-4 space-y-1">
        <p>
          ※ 本ツールは概算シミュレーションです。実際の税額は収入・控除の詳細によって異なります。
        </p>
        <p>正確な税額・申告方法については、必ず税理士または税務署にご確認ください。</p>
      </footer>
    </div>
  );
}
