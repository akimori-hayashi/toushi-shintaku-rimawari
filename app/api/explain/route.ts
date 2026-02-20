export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { TaxResult, SideJobType, sideJobTypeLabels } from '@/lib/taxCalc';

interface ExplainRequest {
  result: TaxResult;
  sideJobType: SideJobType;
  salaryIncome: number;
  sideJobIncome: number;
  sideJobExpenses: number;
}

export async function POST(req: NextRequest) {
  try {
    const body: ExplainRequest = await req.json();
    const { result, sideJobType, salaryIncome, sideJobIncome, sideJobExpenses } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY が設定されていません' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const sideJobLabel = sideJobTypeLabels[sideJobType];
    const filingStatus = result.filingRequired ? '必要' : '原則不要';

    const prompt = `あなたは税務の専門家です。以下の副業確定申告シミュレーション結果をもとに、ユーザーにわかりやすく解説してください。

【シミュレーション結果】
- 給与収入：${salaryIncome}万円
- 副業の種類：${sideJobLabel}
- 副業年間収入：${sideJobIncome}万円
- 副業経費：${sideJobExpenses}万円
- 給与所得：${result.salaryEarnings.toFixed(1)}万円
- 副業所得：${result.sideJobEarnings.toFixed(1)}万円
- 合計所得：${result.totalEarnings.toFixed(1)}万円
- 課税所得：${result.taxableIncome.toFixed(1)}万円
- 所得税：${result.incomeTax.toFixed(1)}万円
- 復興特別所得税：${result.reconstructionTax.toFixed(2)}万円
- 住民税：${result.residenceTax.toFixed(1)}万円
- 合計税額：${result.totalTax.toFixed(1)}万円
- 副業による追加税負担（概算）：${result.additionalTax.toFixed(1)}万円
- 実効税率：${result.effectiveTaxRate.toFixed(1)}%
- 確定申告：${filingStatus}

【解説に含める内容】
1. 確定申告が必要かどうかの理由
2. 税額が高い・低い理由のポイント
3. 節税のために検討できる具体的な方法（iDeCo、小規模企業共済、青色申告、経費計上など）
4. 申告時の注意点
5. 副業の種類（${sideJobLabel}）に応じたアドバイス

【制約】
- 300〜400文字程度で簡潔にまとめる
- 難しい専門用語は避け、わかりやすい言葉で説明する
- 「必ず税理士に相談してください」などの免責を最後に1行添える`;

    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const text =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ explanation: text });
  } catch (error) {
    console.error('Claude API error:', error);
    return NextResponse.json(
      { error: 'AIによる解説の取得に失敗しました' },
      { status: 500 }
    );
  }
}
