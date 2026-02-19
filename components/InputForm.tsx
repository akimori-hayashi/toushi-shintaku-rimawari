'use client';

import { Fund } from '@/lib/calc';

type Props = {
  initialAmount: number;
  monthlyAmount: number;
  years: number;
  funds: Fund[];
  onChangeInitialAmount: (v: number) => void;
  onChangeMonthlyAmount: (v: number) => void;
  onChangeYears: (v: number) => void;
  onChangeFunds: (funds: Fund[]) => void;
  onCalculate: () => void;
};

export default function InputForm({
  initialAmount,
  monthlyAmount,
  years,
  funds,
  onChangeInitialAmount,
  onChangeMonthlyAmount,
  onChangeYears,
  onChangeFunds,
  onCalculate,
}: Props) {
  const updateFund = (index: number, field: keyof Fund, value: string | number) => {
    const updated = funds.map((f, i) =>
      i === index ? { ...f, [field]: field === 'name' ? value : Number(value) } : f
    );
    onChangeFunds(updated);
  };

  const addFund = () => {
    if (funds.length >= 5) return;
    onChangeFunds([...funds, { name: `ファンド${funds.length + 1}`, annualReturn: 5, annualFee: 0.5 }]);
  };

  const removeFund = (index: number) => {
    if (funds.length <= 1) return;
    onChangeFunds(funds.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-blue-800">シミュレーション条件</h2>

      {/* 基本設定 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            初期投資額（万円）
          </label>
          <input
            type="number"
            min={0}
            step={10}
            value={initialAmount}
            onChange={(e) => onChangeInitialAmount(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            毎月積立額（万円）
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={monthlyAmount}
            onChange={(e) => onChangeMonthlyAmount(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            運用期間（年）
          </label>
          <input
            type="number"
            min={1}
            max={50}
            step={1}
            value={years}
            onChange={(e) => onChangeYears(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* ファンド設定 */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-gray-700">比較ファンド</h3>
          <button
            onClick={addFund}
            disabled={funds.length >= 5}
            className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            + ファンド追加
          </button>
        </div>
        <div className="space-y-3">
          {funds.map((fund, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2 p-3 bg-gray-50 rounded-xl">
              <input
                type="text"
                value={fund.name}
                maxLength={30}
                placeholder="ファンド名"
                onChange={(e) => updateFund(i, 'name', e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <div className="flex items-center gap-1">
                <label className="text-xs text-gray-500 whitespace-nowrap">年利回り(%)</label>
                <input
                  type="number"
                  min={-100}
                  max={100}
                  step={0.1}
                  value={fund.annualReturn}
                  onChange={(e) => updateFund(i, 'annualReturn', e.target.value)}
                  className="w-20 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="flex items-center gap-1">
                <label className="text-xs text-gray-500 whitespace-nowrap">信託報酬(%)</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.001}
                  value={fund.annualFee}
                  onChange={(e) => updateFund(i, 'annualFee', e.target.value)}
                  className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <button
                onClick={() => removeFund(i)}
                disabled={funds.length <= 1}
                className="text-red-400 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed text-sm px-2"
              >
                削除
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1">最大5本まで追加できます</p>
      </div>

      {/* 計算ボタン */}
      <button
        onClick={onCalculate}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl shadow hover:from-blue-700 hover:to-indigo-700 transition text-lg"
      >
        シミュレーション実行
      </button>
    </div>
  );
}
