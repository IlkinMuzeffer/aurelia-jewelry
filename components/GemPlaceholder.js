export default function GemPlaceholder({ accent }) {
  return (
    <div
      className="gem-placeholder"
      style={{
        background: `radial-gradient(circle at 50% 40%, ${accent}55, var(--bg-card) 72%)`
      }}
    >
      <svg className="gem-icon" viewBox="0 0 100 100">
        <path d="M50 15 L78 42 L64 88 L36 88 L22 42 Z" fill="none" stroke="#d9bd8d" strokeWidth="1.6" />
        <path
          d="M50 15 L64 88 M50 15 L36 88 M22 42 L78 42"
          stroke="#d9bd8d"
          strokeWidth="0.8"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
