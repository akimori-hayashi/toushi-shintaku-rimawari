export type SideJobType =
  | 'freelance'
  | 'resale'
  | 'affiliate'
  | 'youtube'
  | 'realestate'
  | 'other';

export interface TaxInput {
  salaryIncome: number; // 万円
  sideJobType: SideJobType;
  sideJobIncome: number; // 万円
  sideJobExpenses: number; // 万円
  socialInsurance: number; // 万円
  hasSpouse: boolean;
  dependents: number;
}

export interface TaxResult {
  // 所得
  salaryDeduction: number;
  salaryEarnings: number;
  sideJobEarnings: number;
  totalEarnings: number;

  // 控除
  basicDeduction: number;
  socialInsuranceDeduction: number;
  spouseDeduction: number;
  dependentDeduction: number;
  totalDeductions: number;

  // 税額
  taxableIncome: number;
  incomeTax: number;
  reconstructionTax: number;
  residenceTax: number;
  totalTax: number;

  // 副業による追加税負担
  additionalTax: number;

  // 実効税率
  effectiveTaxRate: number;

  // 確定申告要否
  filingRequired: boolean;
}

/** 給与所得控除を計算（2025年度基準、単位：万円） */
export function calcSalaryDeduction(salaryIncome: number): number {
  if (salaryIncome <= 162.5) return 55;
  if (salaryIncome <= 180) return salaryIncome * 0.4 - 10;
  if (salaryIncome <= 360) return salaryIncome * 0.3 + 8;
  if (salaryIncome <= 660) return salaryIncome * 0.2 + 44;
  if (salaryIncome <= 850) return salaryIncome * 0.1 + 110;
  return 195;
}

/** 所得税（超過累進課税）を計算（単位：万円） */
function calcIncomeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;
  if (taxableIncome <= 195) return taxableIncome * 0.05;
  if (taxableIncome <= 330) return taxableIncome * 0.1 - 9.75;
  if (taxableIncome <= 695) return taxableIncome * 0.2 - 42.75;
  if (taxableIncome <= 900) return taxableIncome * 0.23 - 63.6;
  if (taxableIncome <= 1800) return taxableIncome * 0.33 - 153.6;
  if (taxableIncome <= 4000) return taxableIncome * 0.4 - 279.6;
  return taxableIncome * 0.45 - 479.6;
}

export function calcTax(input: TaxInput): TaxResult {
  const {
    salaryIncome,
    sideJobIncome,
    sideJobExpenses,
    socialInsurance,
    hasSpouse,
    dependents,
  } = input;

  // --- 所得計算 ---
  const salaryDeduction = calcSalaryDeduction(salaryIncome);
  const salaryEarnings = Math.max(salaryIncome - salaryDeduction, 0);
  const sideJobEarnings = Math.max(sideJobIncome - sideJobExpenses, 0);
  const totalEarnings = salaryEarnings + sideJobEarnings;

  // --- 控除計算 ---
  const basicDeduction = totalEarnings <= 2400 ? 48 : 0;
  const socialInsuranceDeduction = socialInsurance;
  const spouseDeduction = hasSpouse && totalEarnings <= 900 ? 38 : 0;
  const dependentDeduction = 38 * dependents;
  const totalDeductions =
    basicDeduction +
    socialInsuranceDeduction +
    spouseDeduction +
    dependentDeduction;

  // --- 税額計算 ---
  const taxableIncome = Math.max(totalEarnings - totalDeductions, 0);
  const incomeTax = calcIncomeTax(taxableIncome);
  const reconstructionTax = incomeTax * 0.021;
  const residenceTax = taxableIncome * 0.1;
  const totalTax = incomeTax + reconstructionTax + residenceTax;

  // --- 副業による追加税負担 ---
  // 副業がなかった場合の計算
  const noSideTaxableIncome = Math.max(salaryEarnings - totalDeductions, 0);
  const noSideIncomeTax = calcIncomeTax(noSideTaxableIncome);
  const noSideReconstructionTax = noSideIncomeTax * 0.021;
  const noSideResidenceTax = noSideTaxableIncome * 0.1;
  const noSideTotalTax =
    noSideIncomeTax + noSideReconstructionTax + noSideResidenceTax;
  const additionalTax = Math.max(totalTax - noSideTotalTax, 0);

  // --- 実効税率 ---
  const effectiveTaxRate =
    totalEarnings > 0 ? (totalTax / totalEarnings) * 100 : 0;

  // --- 確定申告要否 ---
  const filingRequired = sideJobEarnings > 20;

  return {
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
  };
}

/** 万円 → 円に変換してカンマ区切り表示 */
export function formatYen(man: number): string {
  const yen = Math.round(man * 10000);
  return yen.toLocaleString('ja-JP') + '円';
}

/** 万円表示（小数点第1位まで） */
export function formatMan(man: number): string {
  return man.toFixed(1) + '万円';
}

export const sideJobTypeLabels: Record<SideJobType, string> = {
  freelance: 'フリーランス・業務委託',
  resale: 'ネット販売・せどり',
  affiliate: 'アフィリエイト',
  youtube: 'YouTube・動画収益',
  realestate: '不動産収入',
  other: 'その他雑所得',
};
