import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
  focusable: false,
} as const;

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} fill="none" {...props}>
      <path
        d="M4 12.8l4.6 4.6L20 6"
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 1.5c.7 6.6 3.6 9.6 10.5 10.5-6.9.9-9.8 3.9-10.5 10.5-.7-6.6-3.6-9.6-10.5-10.5C8.4 11.1 11.3 8.1 12 1.5Z" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.5c-3.6 0-6 2.7-6 6.3v4.4c0 1.3-.7 2.3-2 3.3V18h16v-1.5c-1.3-1-2-2-2-3.3V8.8c0-3.6-2.4-6.3-6-6.3Z" />
      <path d="M9.5 19.2h5L12 21.8Z" />
    </svg>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="1.5" width="6" height="12" rx="3" />
      <path
        d="M5.8 10.5v.7a6.2 6.2 0 0 0 12.4 0v-.7"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <rect x="10.9" y="17" width="2.2" height="5.5" rx="1" />
    </svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 7.2c-1-2.6-2.6-4.2-4.3-4.2A2.2 2.2 0 0 0 5.5 5.2c0 1.2 1 2 2.3 2Zm0 0c1-2.6 2.6-4.2 4.3-4.2a2.2 2.2 0 0 1 2.2 2.2c0 1.2-1 2-2.3 2Z" />
      <rect x="2.5" y="8" width="8.4" height="4" rx=".6" />
      <rect x="13.1" y="8" width="8.4" height="4" rx=".6" />
      <rect x="3.8" y="13.2" width="7.1" height="8.3" rx=".6" />
      <rect x="13.1" y="13.2" width="7.1" height="8.3" rx=".6" />
    </svg>
  );
}

export function ClocheIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="7" r="1.7" />
      <path d="M3.5 17.2a8.5 8.5 0 0 1 17 0Z" />
      <rect x="2" y="18.4" width="20" height="2.4" rx="1.2" />
    </svg>
  );
}

export function TrophyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 2.5h11v5.2a5.5 5.5 0 0 1-11 0Z" />
      <path
        d="M6.6 4.5H3.5v1.6a4 4 0 0 0 3.8 4M17.4 4.5h3.1v1.6a4 4 0 0 1-3.8 4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
      />
      <rect x="10.8" y="12.6" width="2.4" height="4.6" />
      <rect x="7.2" y="17.6" width="9.6" height="3.6" rx=".8" />
    </svg>
  );
}

export function BulbIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 1.8a7 7 0 0 0-4 12.8c.6.5 1 1.2 1 2V17h6v-.4c0-.8.4-1.5 1-2A7 7 0 0 0 12 1.8Z" />
      <rect x="9" y="18.2" width="6" height="1.7" rx=".8" />
      <path d="M9.6 20.9h4.8a2.4 2.4 0 0 1-4.8 0Z" />
    </svg>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10.2 3h8.3v4.4h-5.5v10.4a3.8 3.8 0 1 1-2.8-3.7Z" />
    </svg>
  );
}

/** The ornamental gold rule that sits under the tagline. */
export function Divider(props: IconProps) {
  const half = (
    <>
      <ellipse cx="12" cy="20" rx="10" ry="3.6" />
      <path d="M18 17.6 L214 19.3 L214 20.7 L18 22.4 Z" />
      <g fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
        <path d="M226 12.5c-7 .5-9 9-2 11.5 6 2 13-.5 19-3.5" />
        <path d="M226 12.5c3 0 4.5 2.5 2 4" />
        <path d="M240 20.5c11-8 23-9 32-4.5 6 3 10 3.5 14 2" />
        <path d="M240 19.5c11 8 23 9 32 4.5 6-3 10-3.5 14-2" />
        <path d="M232 27.5c12 3.5 24 3 36-.5" />
      </g>
    </>
  );
  return (
    <svg viewBox="0 0 600 40" fill="currentColor" aria-hidden focusable={false} {...props}>
      {half}
      <g transform="translate(600 0) scale(-1 1)">{half}</g>
      <path d="M300 1.5 Q302.6 16.5 313 20 Q302.6 23.5 300 38.5 Q297.4 23.5 287 20 Q297.4 16.5 300 1.5 Z" />
    </svg>
  );
}
