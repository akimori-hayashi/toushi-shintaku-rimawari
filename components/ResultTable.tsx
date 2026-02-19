'use client';

import { FundResult } from '@/lib/calc';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type Props = {
  results: FundResult[];
};

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4', '#10b981'];

export default function ResultTable({ results }: Props) {
  if (results.length === 0) return null;

  const maxFinal = Math.max(...results.map((r) => r.finalAmount));

  const chartData = results.map((r) => ({
    name: r.name,
    元本: r.totalInvested,
    運用益: Math.max(r.profit, 0),
  }));

  return (
    <div className="space-y-6">
      {/* 比較表 */}
      <div className="bg-white rounded-2xl shadow-lg p-6 overflow-x-auto">
        <h2 className="text-xl font-bold text-blue-800 mb-4">シミュレーション結果</h2>
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 px-3 font-semibold text-gray-600">項目</th>
              {results.map((r, i) => (
                <th
                  key={i}
                  className={`text-right py-2 px-3 font-semibold ${
                    r.finalAmount === maxFinal ? 'text-green-700' : 'text-gray-600'
                  }`}
                >
                  {r.name}
                  {r.finalAmount === maxFinal && (
                    <span className="ml-1 text-xs bg-green-100 text-green-700 px-1 py-0.5 rounded">
                      最高
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              {
                label: '実質年利（%）',
                key: 'effectiveReturn' as keyof FundResult,
                format: (v: number) => `${v.toFixed(3)}%`,
              },
              {
                label: '総投資元本（万円）',
                key: 'totalInvested' as keyof FundResult,
                format: (v: number) => `${v.toLocaleString()}万円`,
              },
              {
                label: '最終資産額（万円）',
                key: 'finalAmount' as keyof FundResult,
                format: (v: number) => `${v.toLocaleString()}万円`,
                highlight: true,
              },
              {
                label: '運用益（万円）',
                key: 'profit' as keyof FundResult,
                format: (v: number) => `${v.toLocaleString()}万円`,
              },
              {
                label: '元本比率（%）',
                key: 'principalRatio' as keyof FundResult,
                format: (v: number) => `${v.toFixed(1)}%`,
              },
              {
                label: '運用益比率（%）',
                key: 'profitRatio' as keyof FundResult,
                format: (v: number) => `${v.toFixed(1)}%`,
              },
            ].map((row) => (
              <tr key={row.label} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 px-3 text-gray-600 whitespace-nowrap">{row.label}</td>
                {results.map((r, i) => {
                  const val = r[row.key] as number;
                  const isBest = row.highlight && r.finalAmount === maxFinal;
                  return (
                    <td
                      key={i}
                      className={`text-right py-2 px-3 font-mono ${
                        isBest
                          ? 'bg-green-50 text-green-800 font-bold'
                          : 'text-gray-800'
                      }`}
                    >
                      {row.format(val)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 棒グラフ */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-base font-semibold text-gray-700 mb-4">資産内訳グラフ（万円）</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v.toLocaleString()}`} />
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <Tooltip formatter={(value: any) => [`${Number(value).toLocaleString()}万円`]} />
            <Legend />
            <Bar dataKey="元本" stackId="a" fill="#93c5fd" radius={[0, 0, 0, 0]} />
            <Bar dataKey="運用益" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
