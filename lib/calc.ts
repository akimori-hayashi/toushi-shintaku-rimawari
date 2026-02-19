export type Fund = {
  name: string;
  annualReturn: number; // 年利回り（%）
  annualFee: number;    // 信託報酬（年率 %）
};

export type FundResult = {
  name: string;
  finalAmount: number;       // 最終資産額（万円）
  totalInvested: number;     // 総投資元本（万円）
  profit: number;            // 運用益（万円）
  principalRatio: number;    // 元本比率（%）
  profitRatio: number;       // 運用益比率（%）
  effectiveReturn: number;   // 実質年利（%）
};

export type CalcInput = {
  initialAmount: number; // 初期投資額（万円）
  monthlyAmount: number; // 毎月積立額（万円）
  years: number;         // 運用期間（年）
  funds: Fund[];
};

export function calcFundResult(
  initialAmount: number,
  monthlyAmount: number,
  years: number,
  fund: Fund
): FundResult {
  const effectiveReturn = fund.annualReturn - fund.annualFee; // 実質年利（%）
  const r = effectiveReturn / 100 / 12; // 月次実質利回り
  const n = years * 12; // 総月数

  let finalAmount: number;
  if (r === 0) {
    finalAmount = initialAmount + monthlyAmount * n;
  } else {
    const initialFV = initialAmount * Math.pow(1 + r, n);
    const monthlyFV = monthlyAmount * ((Math.pow(1 + r, n) - 1) / r);
    finalAmount = initialFV + monthlyFV;
  }

  const totalInvested = initialAmount + monthlyAmount * n;
  const profit = finalAmount - totalInvested;
  const principalRatio = (totalInvested / finalAmount) * 100;
  const profitRatio = (profit / finalAmount) * 100;

  return {
    name: fund.name,
    finalAmount: Math.round(finalAmount * 10) / 10,
    totalInvested: Math.round(totalInvested * 10) / 10,
    profit: Math.round(profit * 10) / 10,
    principalRatio: Math.round(principalRatio * 10) / 10,
    profitRatio: Math.round(profitRatio * 10) / 10,
    effectiveReturn: Math.round(effectiveReturn * 1000) / 1000,
  };
}

export function calcAllFunds(input: CalcInput): FundResult[] {
  return input.funds.map((fund) =>
    calcFundResult(input.initialAmount, input.monthlyAmount, input.years, fund)
  );
}

export const DEFAULT_FUNDS: Fund[] = [
  { name: 'オルカン相当', annualReturn: 7, annualFee: 0.057 },
  { name: 'S&P500相当', annualReturn: 8, annualFee: 0.09 },
  { name: 'アクティブ型', annualReturn: 6, annualFee: 1.5 },
];
