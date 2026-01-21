export type AIAction = 'summarize' | 'continue' | 'improve' | 'suggest-tags';

interface AIRequest {
  action: AIAction;
  content: string;
  tags?: string[];
}

interface AIResponse {
  result?: string;
  error?: string;
}

export async function callAI(request: AIRequest): Promise<string> {
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  const data: AIResponse = await response.json();

  if (!response.ok || data.error) {
    throw new Error(data.error || 'AI request failed');
  }

  return data.result || '';
}

export async function summarizeNote(content: string): Promise<string> {
  return callAI({ action: 'summarize', content });
}

export async function continueText(content: string): Promise<string> {
  return callAI({ action: 'continue', content });
}

export async function improveText(content: string): Promise<string> {
  return callAI({ action: 'improve', content });
}

export async function suggestTags(content: string, existingTags: string[] = []): Promise<string[]> {
  const result = await callAI({ action: 'suggest-tags', content, tags: existingTags });
  return result
    .split(',')
    .map(tag => tag.trim().toLowerCase())
    .filter(tag => tag.length > 0 && !existingTags.includes(tag));
}
