export const runtime = 'nodejs';

import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const systemPrompt =
      'あなたは投資アドバイザーです。以下の投資信託シミュレーション結果を、初心者にもわかりやすく日本語で解説してください。各ファンドの特徴、コストの影響、長期投資の効果について具体的に説明し、最後に注意点も添えてください。';

    const userMessage = `以下の投資信託シミュレーション結果を解説してください：\n\n${JSON.stringify(body, null, 2)}`;

    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    });

    const explanation =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error('Claude API error:', error);
    return NextResponse.json(
      { error: 'AIによる解説の生成に失敗しました。' },
      { status: 500 }
    );
  }
}
