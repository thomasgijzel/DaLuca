/** Decorative animated equaliser — pure CSS, paused under reduced motion. */
export function Waveform({ bars = 64 }: { bars?: number }) {
  return (
    <div aria-hidden className="flex h-full items-end gap-[3px]">
      {Array.from({ length: bars }, (_, i) => {
        const h = 18 + Math.round(Math.abs(Math.sin(i * 0.55) * 52 + Math.sin(i * 1.7) * 22));
        return (
          <span
            key={i}
            className="w-full origin-bottom rounded-full bg-gradient-to-t from-gold-600/10 via-gold-400/50 to-gold-200/90"
            style={{
              height: `${h}%`,
              animation: `eq ${1.1 + (i % 7) * 0.17}s ease-in-out ${-(i % 11) * 0.13}s infinite alternate`,
            }}
          />
        );
      })}
      <style>{`@keyframes eq{from{transform:scaleY(.35)}to{transform:scaleY(1)}}`}</style>
    </div>
  );
}
