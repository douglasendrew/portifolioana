export function Logo({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="ao-grad-main"
          x1="2"
          y1="2"
          x2="42"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF2E93" />
          <stop offset="55%" stopColor="#C026D3" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>

        <linearGradient
          id="ao-grad-light"
          x1="10"
          y1="10"
          x2="34"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5D0FE" />
        </linearGradient>

        <radialGradient
          id="ao-glow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(22 22) rotate(90) scale(20)"
        >
          <stop offset="0%" stopColor="#FF2E93" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#09040E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer squircle */}
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="12"
        fill="#09040E"
        stroke="url(#ao-grad-main)"
        strokeWidth="2"
      />

      {/* Subtle inner ambient glow */}
      <rect x="3" y="3" width="38" height="38" rx="11" fill="url(#ao-glow)" />

      {/* Geometric "A" */}
      <path
        d="M11.5 30L17.2 14.5C17.5 13.7 18.5 13.7 18.8 14.5L24.5 30"
        stroke="url(#ao-grad-light)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 24.5H22"
        stroke="url(#ao-grad-main)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Intertwined orbital "O" */}
      <circle
        cx="28.5"
        cy="22"
        r="6.2"
        stroke="url(#ao-grad-main)"
        strokeWidth="2.5"
      />

      {/* Sparkle accent */}
      <circle cx="33.5" cy="10.5" r="2" fill="#FF2E93" />
    </svg>
  );
}
