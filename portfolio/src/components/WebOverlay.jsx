export default function WebOverlay() {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.06]"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
    >
      <g stroke="white" strokeWidth="1" fill="none">
        {[...Array(12)].map((_, i) => {
          const angle = (i * Math.PI) / 6;
          const x = 1000 * Math.cos(angle);
          const y = 1000 * Math.sin(angle);
          return <line key={i} x1="0" y1="0" x2={x} y2={y} />;
        })}
        {[100, 200, 300, 400, 500, 600].map((r, i) => (
          <circle key={i} cx="0" cy="0" r={r} />
        ))}
      </g>
    </svg>
  );
}