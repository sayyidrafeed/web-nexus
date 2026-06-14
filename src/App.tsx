import { useState, useEffect } from 'react';
import { ChatBox } from './components/ChatBox';
import { sendMessage } from './api';
import type { Message } from './types';

export default function App() {
  const [conversationId, setConversationId] = useState<string | null>(() => {
    return localStorage.getItem('nexus_conversation_id');
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('nexus_messages');
    return saved ? (JSON.parse(saved) as Message[]) : [];
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    if (conversationId) {
      localStorage.setItem('nexus_conversation_id', conversationId);
    } else {
      localStorage.removeItem('nexus_conversation_id');
    }
  }, [conversationId]);

  useEffect(() => {
    localStorage.setItem('nexus_messages', JSON.stringify(messages));
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    // 1. Add user message locally immediately
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setError(null);

    try {
      // 2. Call backend /chat API
      const result = await sendMessage(conversationId, text);

      // 3. Update conversation ID
      setConversationId(result.conversationId);

      // 4. Add assistant response
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.reply,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Failed to connect to backend';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setConversationId(null);
    setMessages([]);
    setError(null);
    localStorage.removeItem('nexus_conversation_id');
    localStorage.removeItem('nexus_messages');
  };

  return (
    <main className="relative min-h-screen w-screen bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Chat App Card */}
      <div className="relative z-10 w-full max-w-4xl flex justify-center">
        <ChatBox
          messages={messages}
          loading={loading}
          onSendMessage={handleSendMessage}
          onNewChat={handleNewChat}
          error={error}
        />
      </div>
    </main>
  );
}
