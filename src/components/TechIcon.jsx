import {
  Boxes,
  Braces,
  Code2,
  Database,
  Globe,
  KeyRound,
  Layers,
  LayoutGrid,
  Palette,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

function ReactSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#61DAFB"
        strokeWidth="1.5"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#61DAFB"
        strokeWidth="1.5"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

function JsSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
      <path
        d="M10.5 11.5v5.1c0 1.4-.7 2.1-1.9 2.1-.8 0-1.4-.4-1.8-1l1.2-.8c.2.4.4.6.7.6.4 0 .6-.2.6-.9v-5.1h1.2Zm2.3 5.2c.4.6 1 1 1.9 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.2.9-2.2 2.4-2.2 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.5.6 2.3 1.3 2.3 2.7 0 1.5-1.1 2.3-2.7 2.3-1.5 0-2.4-.7-2.9-1.6l1.2-.6Z"
        fill="#111827"
      />
    </svg>
  );
}

function TsSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
      <path
        d="M6.5 11.2h5.2v1.3H9.9v6.2H8.3v-6.2H6.5v-1.3Zm6.2 5.7c.4.5 1 .8 1.8.8.7 0 1.2-.3 1.2-.8s-.4-.7-1.3-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.1 1.1l-1.1.7c-.2-.4-.6-.6-1-.6s-.8.3-.8.6c0 .4.3.6 1 .9l.5.2c1.4.6 2.1 1.2 2.1 2.5 0 1.4-1.1 2.2-2.6 2.2-1.4 0-2.3-.6-2.7-1.4l1-.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function HtmlSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
      <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#EF652A" />
      <path
        d="M7.5 7.5h9l-.2 2.1H9.7l.2 2.2h6.2l-.5 5.3-3.6 1-3.6-1-.2-2.6h2.1l.1 1.2 1.6.4 1.6-.4.2-1.9H7.9L7.5 7.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CssSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
      <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#33A9DC" />
      <path
        d="M7.6 7.5h8.8l-.3 2.1h-6.3l.2 2h5.9l-.5 5.4-3.4 1-3.4-1-.2-2.4h2.1l.1 1 1.4.4 1.5-.4.2-2H7.9l-.3-6.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function BootstrapSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="3" width="19" height="18" rx="4.5" fill="#7952B3" />
      <path
        d="M8.5 7.2h4.2c1.8 0 2.9.9 2.9 2.3 0 1-.6 1.8-1.5 2.1 1.2.3 1.9 1.1 1.9 2.4 0 1.7-1.3 2.8-3.3 2.8H8.5V7.2Zm2 3.9h2c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-2v2.2Zm0 4h2.2c.9 0 1.5-.5 1.5-1.2 0-.8-.6-1.2-1.5-1.2h-2.2v2.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function SpringSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.4 20.3 7.2v9.6L12 21.6l-8.3-4.8V7.2L12 2.4Z"
        fill="#6DB33F"
        fillOpacity="0.18"
        stroke="#6DB33F"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 14.8c2.6 1.5 6.4.4 7.5-3.4.5-1.6.2-3.1-.3-4-1.2 2.1-3.3 3.7-6.4 4.2-1.2.2-2 .9-2 2 0 .6.4 1 .9 1.2"
        stroke="#6DB33F"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DjangoSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0C4B33" />
      <path
        d="M10.5 6.5h2v10.2c-1 .2-1.8.3-2.7.3-2.5 0-3.8-1.1-3.8-3.3 0-2.1 1.4-3.4 3.5-3.4.4 0 .7 0 1 .2v-4Zm0 5.5c-.3-.1-.6-.2-.9-.2-1 0-1.6.7-1.6 1.8s.6 1.8 1.6 1.8c.3 0 .6 0 .9-.1V12Zm4.5-5.5h2v2h-2v-2Zm0 3.7h2v5.3c0 1.8-.4 2.7-1.6 3.5l-1.5-.9c1-.6 1.1-1.3 1.1-2.7v-5.2Z"
        fill="#44B78B"
      />
    </svg>
  );
}

function PhpSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10.2" ry="6.5" fill="#777BB4" />
      <path
        d="M5.6 14.8 6.7 9.4h2.1c1 0 1.6.6 1.4 1.6-.2 1.2-1 1.8-2.1 1.8H7l-.4 2H5.6Zm1.6-2.9h.8c.6 0 1-.3 1.1-.9.1-.5-.2-.8-.8-.8h-.7l-.4 1.7Zm3.3 2.9 1.1-5.4h1l-.3 1.4h.9c1 0 1.5.5 1.3 1.5l-.5 2.5h-1l.5-2.3c.1-.5-.1-.8-.6-.8h-.8l-.6 3.1h-1Zm4.4 0 1.1-5.4h2.1c1 0 1.6.6 1.4 1.6-.2 1.2-1 1.8-2.1 1.8h-1.1l-.4 2h-1Zm1.6-2.9h.8c.6 0 1-.3 1.1-.9.1-.5-.2-.8-.8-.8h-.7l-.4 1.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
        fill="#00599C"
      />
      <path
        d="M15.4 9.5A4.4 4.4 0 0 0 12 8a4.2 4.2 0 1 0 0 8.4 4.4 4.4 0 0 0 3.4-1.5l-1.5-1.2a2.5 2.5 0 0 1-1.9.8 2.3 2.3 0 1 1 0-4.6c.8 0 1.4.3 1.9.8l1.5-1.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PostgresSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#336791" fillOpacity="0.25" stroke="#336791" strokeWidth="1.7" />
      <path
        d="M5 6v11.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6"
        stroke="#336791"
        strokeWidth="1.7"
      />
      <path d="M5 11.8c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#689FCD" strokeWidth="1.5" />
    </svg>
  );
}

function MysqlSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#00758F" fillOpacity="0.25" stroke="#00758F" strokeWidth="1.7" />
      <path
        d="M5 6v11.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6"
        stroke="#00758F"
        strokeWidth="1.7"
      />
      <path d="M5 11.8c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#F29111" strokeWidth="1.6" />
    </svg>
  );
}

function PostmanSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path
        d="M15.4 8.6 8.2 12.2l2.6 1 3.7-3.4-2.4 4.1 2.7 1.1 1.6-6.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function NodeSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
        fill="#5FA04E"
        fillOpacity="0.2"
        stroke="#5FA04E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 15.2V8.8l5 6.4V8.8"
        stroke="#5FA04E"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExpressSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.5 14.5c0-2 1.2-3.5 2.7-3.5s2.5 1.3 2.5 3H6.5m6.7-3 4.3 5m0-5-4.3 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function JavaSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 3.5c1.5 1.3-.5 2.4.5 3.8M14 3c1.5 1.4-.4 2.6.5 4"
        stroke="#F89820"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.5 10h9.5v4.2a4.75 4.75 0 0 1-9.5 0V10Z"
        stroke="#E76F00"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M16 11h1.7a2 2 0 0 1 0 4H16M6 20h11"
        stroke="#5382A1"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FigmaSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
      <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
      <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
    </svg>
  );
}

function GitSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="12"
        y="2.2"
        width="13.8"
        height="13.8"
        rx="2.4"
        transform="rotate(45 12 2.2)"
        fill="#F05032"
      />
      <circle cx="10.2" cy="9.5" r="1.4" fill="#FFFFFF" />
      <circle cx="10.2" cy="15.2" r="1.4" fill="#FFFFFF" />
      <circle cx="14.5" cy="12" r="1.4" fill="#FFFFFF" />
      <path
        d="M10.2 6.8v7M10.2 9.5l4.3 2.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GithubSvg({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ViteSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 4.5 12.4 20.5a.5.5 0 0 1-.88 0L3 4.5l9 2 9-2Z" fill="#646CFF" />
      <path
        d="M15.6 3.2 9.7 10.6h2.7l-1.3 6.2 5.4-7.6h-2.6l1.7-6Z"
        fill="#FFD62E"
      />
    </svg>
  );
}

function FramerMotionSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3h16v6h-8L4 3Zm0 6h8l8 6H4V9Zm0 6h8v6l-8-6Z" fill="#BB4B96" />
    </svg>
  );
}

function EslintSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z"
        stroke="#8080F2"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z"
        fill="#4B32C3"
      />
    </svg>
  );
}

function VsCodeSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m16.5 3-9.5 8.7L3.8 9.2 2.5 10v4l1.3.8L7 12.3l9.5 8.7 4.5-2V5l-4.5-2Z"
        fill="#007ACC"
      />
      <path d="m16.5 7.2-5.4 4.8 5.4 4.8V7.2Z" fill="#1F9CF0" />
    </svg>
  );
}

function PythonSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4V6.8h3.1v.8H7.2S4.5 7.3 4.5 10.7c0 3.4 2.4 3.3 2.4 3.3h1.4v-1.7s-.1-2.4 2.3-2.4h4.1s2.2 0 2.2-2.1V4.9S17.2 3 11.8 3Z"
        fill="#3776AB"
      />
      <path
        d="M12.2 21c3.3 0 3-1.4 3-1.4v-2.4h-3.1v-.8h4.7s2.7.3 2.7-3.1c0-3.4-2.4-3.3-2.4-3.3h-1.4v1.7s.1 2.4-2.3 2.4H9.3s-2.2 0-2.2 2.1v2.9S6.8 21 12.2 21Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function TailwindSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

const ICON_MATCHERS = [
  { test: /react/i, render: (size) => <ReactSvg size={size} /> },
  { test: /typescript/i, render: (size) => <TsSvg size={size} /> },
  { test: /javascript/i, render: (size) => <JsSvg size={size} /> },
  { test: /html/i, render: (size) => <HtmlSvg size={size} /> },
  { test: /bootstrap/i, render: (size) => <BootstrapSvg size={size} /> },
  { test: /css grid/i, render: (size) => <LayoutGrid size={size} color="#38BDF8" /> },
  { test: /flexbox/i, render: (size) => <Layers size={size} color="#38BDF8" /> },
  { test: /\bcss/i, render: (size) => <CssSvg size={size} /> },
  { test: /tailwind/i, render: (size) => <TailwindSvg size={size} /> },
  { test: /framer/i, render: (size) => <FramerMotionSvg size={size} /> },
  { test: /spring/i, render: (size) => <SpringSvg size={size} /> },
  { test: /django/i, render: (size) => <DjangoSvg size={size} /> },
  { test: /\bphp\b/i, render: (size) => <PhpSvg size={size} /> },
  { test: /node/i, render: (size) => <NodeSvg size={size} /> },
  { test: /express/i, render: (size) => <ExpressSvg size={size} /> },
  { test: /rest|api/i, render: (size) => <Globe size={size} color="var(--accent)" /> },
  { test: /\bjava\b/i, render: (size) => <JavaSvg size={size} /> },
  { test: /python/i, render: (size) => <PythonSvg size={size} /> },
  { test: /^c$/i, render: (size) => <CSvg size={size} /> },
  { test: /postgres/i, render: (size) => <PostgresSvg size={size} /> },
  { test: /mysql/i, render: (size) => <MysqlSvg size={size} /> },
  { test: /sql|database/i, render: (size) => <Database size={size} color="#38BDF8" /> },
  { test: /jwt/i, render: (size) => <KeyRound size={size} color="var(--accent)" /> },
  { test: /rbac|role-based|access control/i, render: (size) => <ShieldCheck size={size} color="var(--accent)" /> },
  { test: /oop|object-oriented/i, render: (size) => <Boxes size={size} color="var(--accent2)" /> },
  { test: /postman/i, render: (size) => <PostmanSvg size={size} /> },
  { test: /figma/i, render: (size) => <FigmaSvg size={size} /> },
  { test: /github/i, render: (size) => <GithubSvg size={size} /> },
  { test: /\bgit\b/i, render: (size) => <GitSvg size={size} /> },
  { test: /vite/i, render: (size) => <ViteSvg size={size} /> },
  { test: /eslint/i, render: (size) => <EslintSvg size={size} /> },
  { test: /vs\s*code|visual studio code/i, render: (size) => <VsCodeSvg size={size} /> },
  { test: /design system|glassmorphism/i, render: (size) => <Palette size={size} color="var(--accent2)" /> },
  { test: /lucide/i, render: (size) => <Sparkles size={size} color="var(--accent)" /> },
  { test: /state management/i, render: (size) => <Workflow size={size} color="var(--accent)" /> },
  { test: /json/i, render: (size) => <Braces size={size} color="var(--accent)" /> },
];

export function TechIcon({ name, size = 13 }) {
  const match = ICON_MATCHERS.find((item) => item.test.test(name));
  return match ? match.render(size) : <Code2 size={size} color="var(--accent)" aria-hidden="true" />;
}
