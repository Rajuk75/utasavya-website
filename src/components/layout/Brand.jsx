import Link from 'next/link';

export function Flower({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 45 + ' 32 32)'}>
          <path d="M32 27C24 23 23 15 32 4C41 15 40 23 32 27Z" />
          <path d="M32 23Q29 18 32 12Q35 18 32 23Z" strokeWidth="1.15" />
        </g>
      ))}
      <circle cx="32" cy="32" r="5.8" /><circle cx="32" cy="32" r="2" fill="currentColor" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Utsavya home">
      <svg className="brand-mark" viewBox="0 0 52 44" aria-hidden="true">
        <g fill="#e8843e">
          <path d="M26 39C21 26 11 11 14 6c5-7 15 9 12 33Z" />
          <path d="M30 39C31 25 35 9 42 11c9 4-4 15-12 28Z" />
          <path d="M20 39C11 33 0 34 2 28c3-8 15 2 18 11Z" />
          <path d="M35 40c5-8 13-15 16-10 3 5-10 7-16 10Z" />
        </g>
        <g fill="#eab438"><path d="M24 37C18 29 3 22 6 16c4-6 15 7 18 21Z" /><path d="M28 36c0-10-3-25 1-26 6-1 2 15-1 26Z" /><circle cx="11" cy="7" r="3"/><circle cx="35" cy="4" r="2.5"/><circle cx="46" cy="19" r="2.4"/></g>
      </svg>
      <span className="brand-type">UTSAVYA</span>
    </Link>
  );
}

export function Arrow({ direction = 'up-right', className = '' }) {
  const rotation = { 'up-right': -45, down: 90, up: -90, left: 180, right: 0 }[direction];
  return (
    <svg className={'arrow ' + className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m-7-7 7 7-7 7" transform={'rotate(' + rotation + ' 12 12)'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

