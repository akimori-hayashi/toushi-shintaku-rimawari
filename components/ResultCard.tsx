'use client';

import { TaxResult, TaxInput, formatYen, formatMan } from '@/lib/taxCalc';

type Props = {
  result: TaxResult;
  input: TaxInput;
};

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`flex justify-between py-2 border-b border-gray-100 last:border-0 ${highlight ? 'font-bold' : ''}`}>
      <span className="text-gray-600">{label}</span>
      <span className={`font-mono ${highlight ? 'text-blue-700 text-base' : 'text-gray-800'}`}>{value}</span>
    </div>
  );
}

export default function ResultCard({ result, input }: Props) {
  const {
    salaryDeduction,
    salaryEarnings,
    sideJobEarnings,
    totalEarnings,
    basicDeduction,
    socialInsuranceDeduction,
    spouseDeduction,
    dependentDeduction,
    totalDeductions,
    taxableIncome,
    incomeTax,
    reconstructionTax,
    residenceTax,
    totalTax,
    additionalTax,
    effectiveTaxRate,
    filingRequired,
  } = result;

  return (
    <div className="space-y-5">
      {/* 確定申告の要否バナー */}
      <div
        className={`rounded-2xl p-5 text-center shadow-md ${
          filingRequired
            ? 'bg-red-50 border-2 border-red-400'
            : 'bg-green-50 border-2 border-green-400'
        }`}
      >
        <p className="text-sm font-medium text-gray-600 mb-1">確定申告の要否</p>
        <p
          className={`text-2xl font-extrabold ${
            filingRequired ? 'text-red-600' : 'text-green-600'
          }`}
        >
          {filingRequired ? '確定申告が必要です' : '原則、確定申告は不要です'}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          {filingRequired
            ? '副業所得が20万円を超えているため、確定申告が必要です。'
            : '副業所得が20万円以下のため原則不要ですが、住民税の申告が必要な場合があります。'}
        </p>
      </div>

      {/* 所得の内訳 */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <h3 className="text-base font-bold text-blue-800 mb-3">所得の内訳</h3>
        <Row label="給与所得控除" value={`-${formatMan(salaryDeduction)}`} />
        <Row label="給与所得" value={formatMan(salaryEarnings)} />
        <Row label="副業所得（収入 - 経費）" value={formatMan(sideJobEarnings)} />
        <Row label="合計所得" value={formatMan(totalEarnings)} highlight />
      </div>

      {/* 控除の内訳 */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <h3 className="text-base font-bold text-blue-800 mb-3">控除の内訳</h3>
        <Row label="基礎控除" value={formatMan(basicDeduction)} />
        <Row label="社会保険料控除" value={formatMan(socialInsuranceDeduction)} />
        {spouseDeduction > 0 && (
          <Row label="配偶者控除" value={formatMan(spouseDeduction)} />
        )}
        {dependentDeduction > 0 && (
          <Row label={`扶養控除（${input.dependents}人）`} value={formatMan(dependentDeduction)} />
        )}
        <Row label="合計控除額" value={formatMan(totalDeductions)} highlight />
      </div>

      {/* 税額の内訳 */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <h3 className="text-base font-bold text-blue-800 mb-3">税額の内訳</h3>
        <Row label="課税所得" value={formatMan(taxableIncome)} />
        <Row label="所得税" value={formatYen(incomeTax)} />
        <Row label="復興特別所得税（所得税×2.1%）" value={formatYen(reconstructionTax)} />
        <Row label="住民税（課税所得×10%）" value={formatYen(residenceTax)} />
        <Row label="合計税額" value={formatYen(totalTax)} highlight />
      </div>

      {/* 副業による追加税負担 */}
      <div className="bg-orange-50 border border-orange-200 rounded-2xl shadow p-5">
        <h3 className="text-base font-bold text-orange-700 mb-2">副業による追加税負担（概算）</h3>
        <p className="text-3xl font-extrabold text-orange-600 font-mono">
          {formatYen(additionalTax)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          副業がなかった場合との税額の差分（概算）
        </p>
      </div>

      {/* 実効税率 */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl shadow p-5 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-blue-800">実効税率</h3>
          <p className="text-xs text-gray-500 mt-1">合計税額 ÷ 合計所得</p>
        </div>
        <p className="text-3xl font-extrabold text-blue-700 font-mono">
          {effectiveTaxRate.toFixed(1)}%
        </p>
      </div>
    </div>
  );
}
