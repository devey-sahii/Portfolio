import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Send, X, LoaderCircle, ArrowUpRight } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotWindowProps {
  onClose: () => void;
}

const API_URL =
  import.meta.env.VITE_CHAT_API_URL ||
  'http://localhost:4000/api/chat';

const INITIAL_WELCOME_MESSAGE = `Hey there! Welcome to Sahina's corner of the internet.

Curious about her projects, skills, achievements or creative journey? I'm here to help you explore!`;

const SUGGESTED_QUESTIONS = [
  { number: '01', text: "What is Sahina's professional journey?" },
  { number: '02', text: 'What projects has Sahina worked on?' },
  { number: '03', text: 'What hackathons and achievements has she earned?' },
  { number: '04', text: 'What technologies and skills does Sahina work with?' },
  { number: '05', text: 'Is Sahina open to internships and collaborations?' }
] as const;

function renderWelcomeMessage(text: string) {
  const [greeting, ...rest] = text.split('\n\n');
  const body = rest.join('\n\n');

  return (
    <div className="space-y-2">
      <p className="font-semibold text-[14px] leading-snug text-on-surface">
        {greeting}
      </p>
      {body && (
        <p className="text-[13px] leading-relaxed text-on-surface/85">
          {body}
        </p>
      )}
    </div>
  );
}

function sanitizeMarkdown(text: string): string {
  const protectedUrls: string[] = [];

  // Convert Markdown links first so their URLs can be protected alongside bare URLs.
  let cleaned = text.replace(
    /!?\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g,
    (_match, label: string, url: string) => {
      const trimmedLabel = label.trim();
      const trimmedUrl = url.trim();
      if (!trimmedLabel || trimmedLabel === trimmedUrl) {
        return trimmedUrl;
      }
      return `${trimmedLabel} (${trimmedUrl})`;
    }
  );

  // Protect URLs and email addresses before stripping _, *, or # characters.
  cleaned = cleaned.replace(
    /(https?:\/\/[^\s)\]>]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    match => {
      const token = `\u0000URL${protectedUrls.length}\u0000`;
      protectedUrls.push(match);
      return token;
    }
  );

  cleaned = cleaned
    .replace(/```[\w-]*\n?/g, '')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/`/g, '')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}([-*_]){3,}\s*$/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d{1,2}[.)]\s+/gm, '')
    .replace(/\*\*([^\n]+?)\*\*/g, '$1')
    .replace(/__([^\n]+?)__/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?;:])/g, '$1$2')
    .replace(/\*\*|__/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return cleaned.replace(/\u0000URL(\d+)\u0000/g, (_match, index: string) => {
    return protectedUrls[Number(index)] ?? '';
  });
}

function renderCleanMessage(text: string) {
  const sanitized = sanitizeMarkdown(text);
  const parts = sanitized.split(/(https?:\/\/[^\s)\]>]+)/g);

  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      const trailingMatch = part.match(/([.,!?;:]+)$/);
      const trailing = trailingMatch ? trailingMatch[1] : '';
      const cleanUrl = trailing ? part.slice(0, -trailing.length) : part;

      return (
        <span key={index}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent transition-colors"
          >
            {cleanUrl}
          </a>
          {trailing}
        </span>
      );
    }

    return part;
  });
}

export function ChatbotWindow({ onClose }: ChatbotWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: INITIAL_WELCOME_MESSAGE
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const hasStartedConversation = messages.some(message => message.role === 'user');

  useEffect(() => {
    if (!hasStartedConversation) return;

    const container = messagesContainerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth'
    });
  }, [hasStartedConversation, messages, isLoading]);

  async function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();
    if (!message || isLoading) return;

    const history = messages.slice(-8);

    setMessages(previous => [
      ...previous,
      { role: 'user', text: message }
    ]);

    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setMessages(previous => [
        ...previous,
        { role: 'model', text: data.answer }
      ]);
    } catch {
      setMessages(previous => [
        ...previous,
        {
          role: 'model',
          text: "I'm having trouble connecting right now. Please try again shortly."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();
    if (!message || isLoading) return;

    setInput('');
    void sendMessage(message);
  }

  return (
    <section
      id="portfolio-chat-window"
      aria-label="MOCHA — Sahina's Portfolio Assistant"
      data-lenis-prevent
      className="glass-button absolute bottom-full right-0 mb-4 flex flex-col w-[min(360px,calc(100vw-2rem))] h-[min(480px,calc(100dvh-120px))] max-h-[min(480px,calc(100dvh-120px))] min-h-0 overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
    >
      <header className="shrink-0 flex items-center justify-between gap-3 p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full border border-accent/40 overflow-hidden shrink-0">
            <img
              src="/images/chatbot-lightmode.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover scale-[1.12] translate-x-[4%] -translate-y-[5%] dark:hidden"
            />
            <img
              src="/images/chatbot-darkmode.png"
              alt=""
              aria-hidden="true"
              className="hidden w-full h-full object-cover scale-[1.12] translate-x-[4%] -translate-y-[5%] dark:block"
            />
          </div>
          <div>
            <p className="font-oswald tracking-wide font-semibold text-sm text-on-surface">
              MOCHA
            </p>
            <p className="font-newsreader text-xs opacity-60">Sahina's little portfolio companion</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close MOCHA"
          className="p-2 rounded-full opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={18} />
        </button>
      </header>

      <div
        ref={messagesContainerRef}
        aria-live="polite"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-4 space-y-3 font-newsreader"
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                message.role === 'user'
                  ? 'bg-accent text-black rounded-br-sm'
                  : 'border border-white/10 bg-white/5 text-on-surface rounded-bl-sm'
              }`}
            >
              {message.role === 'model'
                ? message.text === INITIAL_WELCOME_MESSAGE
                  ? renderWelcomeMessage(message.text)
                  : renderCleanMessage(message.text)
                : message.text}
            </div>
          </div>
        ))}

        {!hasStartedConversation && (
          <div className="pt-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-on-surface-variant/80 shrink-0">
                START WITH
              </span>
              <span className="h-px flex-1 bg-on-surface/10" aria-hidden="true" />
            </div>

            <div className="divide-y divide-on-surface/10">
              {SUGGESTED_QUESTIONS.map(question => (
                <button
                  key={question.number}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(question.text)}
                  className="group w-full flex items-center gap-3 py-2.5 px-1 text-left transition-colors duration-150 hover:bg-on-surface/[0.03] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
                >
                  <span className="text-[11px] font-mono tabular-nums text-on-surface-variant/65 shrink-0 transition-colors group-hover:text-accent">
                    {question.number}
                  </span>
                  <span className="flex-1 text-[13px] leading-snug text-on-surface/90 transition-colors group-hover:text-on-surface">
                    {question.text}
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-on-surface-variant/60 transition-all duration-150 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs opacity-60">
            <LoaderCircle size={14} className="animate-spin" />
            Thinking...
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="shrink-0 flex items-center gap-2 p-3 border-t border-white/10"
      >
        <input
          value={input}
          onChange={event => setInput(event.target.value)}
          disabled={isLoading}
          maxLength={1000}
          placeholder="Ask something about Sahina..."
          aria-label="Your message"
          className="min-w-0 flex-1 bg-transparent font-newsreader text-sm text-on-surface outline-none placeholder:opacity-50"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          aria-label="Send message"
          className="flex items-center justify-center w-9 h-9 rounded-full bg-accent text-black disabled:opacity-40 transition-opacity"
        >
          <Send size={16} />
        </button>
      </form>
    </section>
  );
}
