interface Env {
  ANTHROPIC_API_KEY?: string;
  CLAUDE_MODEL?: string;
  PUBLIC_POLAR_ORGANIZATION_ID?: string;
}

interface PolishRequestBody {
  brief?: string;
  nicheName?: string;
  licenseKey?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const MAX_BRIEF_CHARS = 4000;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!env.ANTHROPIC_API_KEY) {
    return jsonResponse(
      { error: 'AI Scope Polisher is not enabled on this deployment yet (missing ANTHROPIC_API_KEY).' },
      503,
    );
  }
  if (!env.PUBLIC_POLAR_ORGANIZATION_ID) {
    return jsonResponse(
      { error: 'Polar license validation is not configured on this deployment.' },
      503,
    );
  }

  let body: PolishRequestBody;
  try {
    body = (await request.json()) as PolishRequestBody;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const brief = (body.brief || '').trim();
  const nicheName = (body.nicheName || 'Freelance Project').trim().slice(0, 120);
  const licenseKey = (body.licenseKey || '').trim();

  if (!licenseKey) {
    return jsonResponse({ error: 'A valid ScopeForge Pro license key is required.' }, 401);
  }
  if (brief.length < 20) {
    return jsonResponse({ error: 'Please paste at least 20 characters of client brief or notes.' }, 400);
  }
  if (brief.length > MAX_BRIEF_CHARS) {
    return jsonResponse({ error: `Client brief exceeds maximum length (${MAX_BRIEF_CHARS} chars).` }, 400);
  }

  // 1. Validate Polar license key server-side BEFORE calling Anthropic
  const polarRes = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      key: licenseKey,
      organization_id: env.PUBLIC_POLAR_ORGANIZATION_ID,
    }),
  });

  if (!polarRes.ok) {
    return jsonResponse({ error: 'Invalid or inactive ScopeForge Pro license key.' }, 401);
  }

  const polarData = (await polarRes.json()) as { status?: string };
  if (polarData.status && polarData.status !== 'granted') {
    return jsonResponse({ error: 'License key is not currently active.' }, 401);
  }

  // 2. Call Claude API with tight token cap to protect API credits
  const model = env.CLAUDE_MODEL || 'claude-sonnet-4-20250514';
  const systemPrompt = [
    'You are a senior agency operations director turning a messy client email or call notes into a crisp Scope of Work JSON object.',
    'Return ONLY valid JSON with exact keys:',
    '{ "deliverables": [{ "title": string, "description": string, "hours": number }], "outOfScope": string[], "risks": string[] }',
    'Keep deliverables concrete (3 to 7 items), hours realistic positive integers, outOfScope 3 to 5 crisp protections, risks 2 to 4 brief scope-creep warnings.',
  ].join(' ');

  const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      temperature: 0.2,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Niche context: ${nicheName}\n\nClient brief:\n${brief}`,
        },
      ],
    }),
  });

  if (!anthropicRes.ok) {
    return jsonResponse({ error: 'AI service returned an error. Please try again shortly.' }, 502);
  }

  const anthropicData = (await anthropicRes.json()) as {
    content?: Array<{ type?: string; text?: string }>;
  };

  const textBlock = anthropicData.content?.find((c) => c.type === 'text')?.text || '';
  const jsonMatch = textBlock.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return jsonResponse({ error: 'Could not parse structured scope from AI output.' }, 502);
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    return jsonResponse({ ok: true, result: parsed }, 200);
  } catch {
    return jsonResponse({ error: 'Malformed JSON from AI output.' }, 502);
  }
}
