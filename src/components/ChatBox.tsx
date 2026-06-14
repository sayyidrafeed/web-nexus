import React, { useRef, useEffect, useState } from 'react';
import { Send, Bot, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import type { Message } from '../types';

interface ChatBoxProps {
  messages: Message[];
  loading: boolean;
  onSendMessage: (message: string) => void;
  onNewChat: () => void;
  error: string | null;
}

const QUICK_PROMPTS = [
  'How do I implement Drizzle with Neon Postgres?',
  'Explain the benefits of Tailwind CSS v4.',
  'Write a TypeScript function to validate UUIDs.',
  'Design a schema for a nested comment thread.',
];

export const ChatBox: React.FC<ChatBoxProps> = ({
  messages,
  loading,
  onSendMessage,
  onNewChat,
  error,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-4xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-violet-950/20 overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20">
            <Bot className="w-5 h-5" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-1.5">
              Nexus AI
              <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
            </h2>
            <p className="text-xs text-slate-400 font-medium">OpenRouter Enabled</p>
          </div>
        </div>

        <button
          onClick={onNewChat}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-slate-100 bg-slate-850 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-all active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          New Chat
        </button>
      </header>

      {/* Messages / Welcome State */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-track-slate-950 scrollbar-thumb-slate-800"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center max-w-xl mx-auto space-y-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-850 border border-slate-800 text-violet-400 shadow-inner">
              <Bot className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-indigo-300 bg-clip-text text-transparent">
                How can I assist you today?
              </h1>
              <p className="text-sm text-slate-400 mt-2">
                Ask a technical question, brainstorm a feature, or test Nexus AI responses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-4">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => onSendMessage(prompt)}
                  className="p-3 text-left text-xs font-medium text-slate-300 hover:text-slate-100 bg-slate-850/50 hover:bg-slate-800/80 border border-slate-800/80 hover:border-violet-850 rounded-xl transition-all cursor-pointer hover:shadow-lg hover:shadow-violet-950/10"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-indigo-100'
                      : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {msg.role === 'user' ? 'U' : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className="flex flex-col space-y-1">
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-950/10'
                        : 'bg-slate-850/90 text-slate-200 border border-slate-800 rounded-tl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span
                    className={`text-[10px] text-slate-500 font-medium px-1 ${
                      msg.role === 'user' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex gap-3 max-w-[80%] mr-auto">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-slate-850 text-slate-400 border border-slate-800">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex flex-col space-y-1">
                  <div className="px-4 py-3 bg-slate-850/60 border border-slate-800 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error Bar */}
      {error && (
        <div className="px-6 py-2 bg-rose-950/40 border-t border-rose-900/30 flex items-center gap-2 text-rose-300 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Footer Form */}
      <footer className="p-4 border-t border-slate-800 bg-slate-950/40">
        <form onSubmit={handleSubmit} className="flex gap-2 items-end">
          <div className="flex-1 relative flex items-center bg-slate-900 border border-slate-800 rounded-xl focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask anything..."
              rows={1}
              className="w-full pl-4 pr-12 py-3 bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none resize-none max-h-24 scrollbar-none"
              style={{ height: 'auto' }}
            />
          </div>
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex items-center justify-center w-11 h-11 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-slate-800 text-white disabled:text-slate-600 transition-all hover:scale-105 active:scale-95 disabled:scale-100 cursor-pointer shadow-md shadow-violet-950/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-slate-500 text-center mt-2.5 font-medium">
          Nexus uses OpenRouter to deliver lightning fast responses.
        </p>
      </footer>
    </div>
  );
};
