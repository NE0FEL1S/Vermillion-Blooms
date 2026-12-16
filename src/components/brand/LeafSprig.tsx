/** Decorative line-art sprig for dark bands. Purely ornamental. */
export function LeafSprig({ className = "" }: { className?: string }) {
  const leaves = [
    { x: 60, y: 210, r: -35 },
    { x: 78, y: 170, r: 30 },
    { x: 82, y: 128, r: -30 },
    { x: 104, y: 92, r: 35 },
    { x: 112, y: 54, r: -25 },
  ];
  return (
    <svg viewBox="0 0 200 260" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M30 258C55 200 70 140 125 20" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
          <path d="M0 0C14-14 38-14 52 0 38 14 14 14 0 0Z" />
          <path d="M2 0H48" opacity="0.6" />
        </g>
      ))}
      <circle cx="128" cy="16" r="6" />
      <circle cx="128" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
