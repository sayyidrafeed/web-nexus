import type { ChatResponse } from './types';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:3001';

/**
 * Sends a chat message to the backend.
 * @param conversationId - The ongoing conversation UUID, or null to start a new thread.
 * @param message - The content of the user message.
 */
export async function sendMessage(
  conversationId: string | null,
  message: string
): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      conversationId: conversationId || undefined,
      message,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown network error');
    throw new Error(`API Error (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as ChatResponse;
  if (!data.conversationId || typeof data.reply !== 'string') {
    throw new Error('Invalid response structure received from API');
  }

  return data;
}
