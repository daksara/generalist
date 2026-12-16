const SYS = 'You are a strict but kind tutor for AI-training generalist tasks. The learner writes in English; reply in Indonesian with a short English line for the key phrase. Give: 1) what is good, 2) what is missing or wrong, 3) one improved English version of the learner answer. Max 180 words.';
export async function POST(req) {
  try {
    const { provider, key, model, task, answer } = await req.json();
    if (!key || !answer) return Response.json({ error: 'Kunci API dan jawaban wajib diisi.' }, { status: 400 });
    const user = `Task:\n${task}\n\nLearner answer:\n${answer}`;
    let text = '';
    if (provider === 'groq') {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: model || 'llama-3.3-70b-versatile', temperature: 0.3, messages: [{ role: 'system', content: SYS }, { role: 'user', content: user }] }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Groq error');
      text = d.choices[0].message.content;
    } else {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model || 'gemini-2.5-flash'}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: SYS }] }, contents: [{ role: 'user', parts: [{ text: user }] }] }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Gemini error');
      text = d.candidates[0].content.parts.map((p) => p.text).join('');
    }
    return Response.json({ text });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
