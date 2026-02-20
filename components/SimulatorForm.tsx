'use client';

import { useState } from 'react';
import { TaxInput, SideJobType, sideJobTypeLabels } from '@/lib/taxCalc';

type Props = {
  onSubmit: (input: TaxInput) => void;
};

const sideJobTypes: SideJobType[] = [
  'freelance',
  'resale',
  'affiliate',
  'youtube',
  'realestate',
  'other',
];

export default function SimulatorForm({ onSubmit }: Props) {
  const [salaryIncome, setSalaryIncome] = useState<string>('500');
  const [sideJobType, setSideJobType] = useState<SideJobType>('freelance');
  const [sideJobIncome, setSideJobIncome] = useState<string>('50');
  const [sideJobExpenses, setSideJobExpenses] = useState<string>('10');
  const [socialInsurance, setSocialInsurance] = useState<string>('');
  const [hasSpouse, setHasSpouse] = useState<boolean>(false);
  const [dependents, setDependents] = useState<string>('0');

  const salaryNum = Number(salaryIncome) || 0;
  const defaultSocialInsurance = Math.round(salaryNum * 0.145 * 10) / 10;
  const socialInsuranceNum =
    socialInsurance === '' ? defaultSocialInsurance : Number(socialInsurance);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      salaryIncome: salaryNum,
      sideJobType,
      sideJobIncome: Number(sideJobIncome) || 0,
      sideJobExpenses: Number(sideJobExpenses) || 0,
      socialInsurance: socialInsuranceNum,
      hasSpouse,
      dependents: Number(dependents) || 0,
    });
  };

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-blue-800">入力情報</h2>

      {/* 給与収入 */}
      <div>
        <label className={labelClass}>
          給与収入（本業）<span className="text-red-500 ml-1">*</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            step={1}
            value={salaryIncome}
            onChange={(e) => setSalaryIncome(e.target.value)}
            className={inputClass}
            placeholder="例：500"
            required
          />
          <span className="text-gray-500 whitespace-nowrap">万円</span>
        </div>
      </div>

      {/* 副業収入の種類 */}
      <div>
        <label className={labelClass}>
          副業収入の種類<span className="text-red-500 ml-1">*</span>
        </label>
        <select
          value={sideJobType}
          onChange={(e) => setSideJobType(e.target.value as SideJobType)}
          className={inputClass}
          required
        >
          {sideJobTypes.map((t) => (
            <option key={t} value={t}>
              {sideJobTypeLabels[t]}
            </option>
          ))}
        </select>
      </div>

      {/* 副業年間収入 */}
      <div>
        <label className={labelClass}>
          副業年間収入<span className="text-red-500 ml-1">*</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            step={1}
            value={sideJobIncome}
            onChange={(e) => setSideJobIncome(e.target.value)}
            className={inputClass}
            placeholder="例：50"
            required
          />
          <span className="text-gray-500 whitespace-nowrap">万円</span>
        </div>
      </div>

      {/* 副業経費 */}
      <div>
        <label className={labelClass}>副業にかかった経費</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            step={1}
            value={sideJobExpenses}
            onChange={(e) => setSideJobExpenses(e.target.value)}
            className={inputClass}
            placeholder="例：10"
          />
          <span className="text-gray-500 whitespace-nowrap">万円</span>
        </div>
      </div>

      {/* 社会保険料控除 */}
      <div>
        <label className={labelClass}>
          社会保険料控除額
          <span className="ml-2 text-xs text-gray-400 font-normal">
            （未入力の場合、給与収入の14.5%を自動計算）
          </span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            step={0.1}
            value={socialInsurance}
            onChange={(e) => setSocialInsurance(e.target.value)}
            className={inputClass}
            placeholder={`自動計算: ${defaultSocialInsurance}万円`}
          />
          <span className="text-gray-500 whitespace-nowrap">万円</span>
        </div>
        {socialInsurance === '' && salaryNum > 0 && (
          <p className="text-xs text-blue-500 mt-1">
            自動計算値: {defaultSocialInsurance.toFixed(1)} 万円（給与収入 × 14.5%）
          </p>
        )}
      </div>

      {/* 配偶者の有無 */}
      <div>
        <label className={labelClass}>配偶者の有無</label>
        <div className="flex gap-6 mt-1">
          {[
            { label: 'あり', value: true },
            { label: 'なし', value: false },
          ].map(({ label, value }) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="hasSpouse"
                checked={hasSpouse === value}
                onChange={() => setHasSpouse(value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 扶養家族の人数 */}
      <div>
        <label className={labelClass}>扶養家族の人数</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={20}
            step={1}
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
            className={inputClass}
            placeholder="0"
          />
          <span className="text-gray-500 whitespace-nowrap">人</span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl shadow hover:from-blue-700 hover:to-indigo-700 transition text-lg"
      >
        税額をシミュレーション
      </button>
    </form>
  );
}
