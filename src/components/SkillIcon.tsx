import {
  Bug,
  Flag,
  Layers,
  LayoutTemplate,
  MonitorSmartphone,
  MousePointerClick,
  Network,
  PenTool,
  Radar,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from 'lucide-react';
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Renders a recognizable 16x16 icon for each skill or tool.
 * Uses crisp inline brand marks for technologies and Lucide icons for disciplines.
 */
export function SkillIcon({ name, className = 'w-4 h-4 shrink-0' }: { name: string; className?: string }) {
  const svgProps: IconProps = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
  };

  switch (name) {
    case 'linux':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c-2.5 0-4 2-4 5.5 0 2-1.5 4-2.5 6-.7 1.4.2 3 1.7 3h9.6c1.5 0 2.4-1.6 1.7-3-1-2-2.5-4-2.5-6C16 5 14.5 3 12 3z" />
          <path d="M9.5 18.5 7 21M14.5 18.5 17 21" />
          <circle cx="10.2" cy="7.5" r="0.7" fill="currentColor" />
          <circle cx="13.8" cy="7.5" r="0.7" fill="currentColor" />
          <path d="M10.5 10.2 12 11.2l1.5-1" />
        </svg>
      );

    case 'bash':
      return <Terminal className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'networking':
      return <Network className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'nmap':
      return <Radar className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'wireshark':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 17h18" />
          <path d="M6 17c1.5-6.5 5.5-10.5 10.5-11.5-.8 3.5-.3 7.5 1.5 11.5" />
        </svg>
      );

    case 'burp-suite':
      return <Bug className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'owasp':
      return <ShieldCheck className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'ctf':
      return <Flag className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'html5':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8.5 8h7l-.3 3H9l.3 3.2L12 15l2.7-.8.2-2.2" />
        </svg>
      );

    case 'css3':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 8h8l-.5 3.5H9.5m5.8 0-.4 3.2-2.9.8-2.9-.8-.2-1.7" />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10.5v5a1.5 1.5 0 0 1-3 0" />
          <path d="M16.5 11.5a1.5 1.5 0 0 0-3 .3c0 1.4 3 1.2 3 2.8a1.5 1.5 0 0 1-3 .4" />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h4.5M9.75 10.5v6.5" />
          <path d="M16.8 11.5a1.5 1.5 0 0 0-2.8.3c0 1.4 3 1.2 3 2.8a1.5 1.5 0 0 1-3 .4" />
        </svg>
      );

    case 'react':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'tailwindcss':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 10.5C7.7 7.5 9.8 6.5 12.2 7.2c1.5.5 2.4 1.6 3.3 2.2 1.1.7 2.2.5 3.3-.7-1.2 3-3.3 4-5.7 3.3-1.5-.5-2.4-1.6-3.3-2.2-1.1-.7-2.2-.5-3.3.7z" />
          <path d="M3.5 16.5C4.7 13.5 6.8 12.5 9.2 13.2c1.5.5 2.4 1.6 3.3 2.2 1.1.7 2.2.5 3.3-.7-1.2 3-3.3 4-5.7 3.3-1.5-.5-2.4-1.6-3.3-2.2-1.1-.7-2.2-.5-3.3.7z" />
        </svg>
      );

    case 'vite':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 3L5.5 13.5h5.5L10 21l8.5-10.5H13V3z" />
        </svg>
      );

    case 'git':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M18 10.2c0 3.8-3 4.8-12 4.8" />
        </svg>
      );

    case 'github':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.5 3.5 20 5.2v13.6l-3.5 1.7-8.5-7.7-3.5 2.7L3 14.3V9.7l1.5-1.2 3.5 2.7 8.5-7.7z" />
          <path d="M16.5 3.5v17" />
        </svg>
      );

    case 'figma':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M9 15h3v3a3 3 0 0 1-3-3z" />
          <circle cx="15" cy="12" r="3" />
        </svg>
      );

    case 'figjam':
      return (
        <svg {...svgProps} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 14c1.5-3.5 3.5-4.5 5-2 1.2 2 2.2 1.5 3-.5" />
          <circle cx="9" cy="9" r="1" fill="currentColor" />
        </svg>
      );

    case 'stitch':
      return <Sparkles className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'wireframing':
      return <LayoutTemplate className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'prototyping':
      return <MousePointerClick className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'design-systems':
      return <Layers className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'responsive':
      return <MonitorSmartphone className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'user-research':
      return <Users className={className} strokeWidth={1.8} aria-hidden="true" />;

    case 'interface-design':
      return <PenTool className={className} strokeWidth={1.8} aria-hidden="true" />;

    default:
      return <Terminal className={className} strokeWidth={1.8} aria-hidden="true" />;
  }
}
