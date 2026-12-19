import { Bot } from 'lucide-react';

export function ChatbotTrigger() {
  return (
    <div className="ai-agent-float chatbot-se-float relative inline-flex items-center">
      {/* Constant thought-cloud prompt at the top-left corner of the chatbot */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[calc(100%-4px)] bottom-[96%] flex flex-col items-end"
      >
        <span className="chatbot-se-bubble glass-button px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl font-body text-[11px] sm:text-sm font-medium leading-tight tracking-normal text-on-surface whitespace-nowrap">
          Hey, how can I assist you today?
        </span>
        <span className="glass-button w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full mt-1 sm:mt-1.5 mr-3" />
        <span className="glass-button w-1.5 h-1.5 rounded-full mt-1 mr-1" />
      </div>

      <button
        type="button"
        aria-label="AI Agent"
        title="AI Agent"
        className="chatbot-se-btn glass-button light-hover-pink-link inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] rounded-full text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Bot className="chatbot-se-icon w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
      </button>
    </div>
  );
}
