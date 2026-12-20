import { useState } from 'react';
import { ChatbotWindow } from './ChatbotWindow';

export function ChatbotTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center">
      {isOpen && (
        <ChatbotWindow onClose={() => setIsOpen(false)} />
      )}

      <div className="ai-agent-float chatbot-se-float relative inline-flex items-center">
        {!isOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[calc(100%-4px)] bottom-[96%] flex flex-col items-end"
          >
            <span className="chatbot-se-bubble glass-button px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl font-newsreader text-[11px] sm:text-sm font-medium leading-tight tracking-normal text-on-surface whitespace-nowrap">
              Hey, how can I assist you today?
            </span>
            <span className="glass-button w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full mt-1 sm:mt-1.5 mr-3" />
            <span className="glass-button w-1.5 h-1.5 rounded-full mt-1 mr-1" />
          </div>
        )}

        <button
          type="button"
          aria-label={isOpen ? 'Close MOCHA' : 'Open MOCHA'}
          aria-expanded={isOpen}
          aria-controls="portfolio-chat-window"
          title="MOCHA"
          onClick={() => setIsOpen(previous => !previous)}
          className="group relative chatbot-se-btn glass-button light-hover-pink-link inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] rounded-full overflow-hidden p-0 text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src="/images/chatbot-lightmode.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover scale-[1.12] translate-x-[4%] -translate-y-[5%] opacity-65 group-hover:opacity-85 transition-opacity duration-state-change ease-state-change dark:hidden"
          />
          <img
            src="/images/chatbot-darkmode.png"
            alt=""
            aria-hidden="true"
            className="hidden w-full h-full object-cover scale-[1.12] translate-x-[4%] -translate-y-[5%] opacity-65 group-hover:opacity-85 transition-opacity duration-state-change ease-state-change dark:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/35 via-white/5 to-transparent dark:from-white/20 dark:via-white/[0.03] dark:to-transparent ring-1 ring-inset ring-white/40 dark:ring-white/20"
          />
        </button>
      </div>
    </div>
  );
}
