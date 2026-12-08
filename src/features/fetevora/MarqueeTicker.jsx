'use client';

const items = [
  'Personal over predictable',
  'Thoughtful over excessive',
  'Calm, clear planning',
  'Present in every moment',
  'Celebrations with meaning',
  'Now booking 2026 & 2027',
];

export default function MarqueeTicker() {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="w-full bg-[#B8D982] text-[#141E16] py-3.5 overflow-hidden select-none my-4">
      <div className="animate-fetevora-marquee flex items-center gap-8">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase">
              {text}
            </span>
            <span className="w-5 h-5 rounded bg-white flex items-center justify-center text-[#162219] text-[10px] font-black">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
