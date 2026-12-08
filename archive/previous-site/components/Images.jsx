'use client';

const companies = [
  {
    num: '01',
    name: 'Company 1',
    role: 'Digital Marketing Executive',
    period: '2022 – 2023',
    summary:
      'Managed search, social, and lead generation campaigns while building foundational reporting dashboards and audience funnels.',
    highlights: ['Meta & Google Ads', 'Lead Generation', 'GA4 Reporting'],
    cardClass: 'bg-[#CFFAE6] text-[#0d0e13]',
    mutedClass: 'text-[#0d0e13]/70',
    pillClass: 'bg-white/85 text-[#0d0e13]',
  },
  {
    num: '02',
    name: 'Company 2',
    role: 'Performance Marketing Specialist',
    period: '2023 – 2025',
    summary:
      'Scaled paid acquisition budgets across D2C and app verticals with continuous creative testing, landing page CRO, and ROAS optimization.',
    highlights: ['Paid Media Scaling', 'App UA & CPI', 'Creative Testing'],
    cardClass: 'bg-[#E7D8FF] text-[#0d0e13]',
    mutedClass: 'text-[#0d0e13]/70',
    pillClass: 'bg-white/85 text-[#0d0e13]',
  },
  {
    num: '03',
    name: 'Company 3',
    role: 'Certified Digital Marketing Manager',
    period: '2025 – Present',
    summary:
      'Leading full-funnel growth strategy, multi-channel attribution, and profitable revenue scaling across high-growth digital brands.',
    highlights: ['Full-Funnel Strategy', '4.4x Avg ROAS', 'Team & Budget Ownership'],
    cardClass: 'bg-[#FFE5CE] text-[#0d0e13]',
    mutedClass: 'text-[#0d0e13]/70',
    pillClass: 'bg-white/85 text-[#0d0e13]',
  },
];

export default function Images() {
  return (
    <section
      id="experience"
      className="w-full bg-white text-[#0d0e13] px-6 sm:px-16 lg:px-32 py-20 sm:py-28"
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* Eyebrow + Heading */}
        <div className="flex items-center gap-3 mb-4">
          <svg
            className="size-3.5 sm:size-5"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z"
              fill="currentColor"
            />
          </svg>
          <span className="capitalize text-sm sm:text-xl">Work Experience</span>
        </div>

        <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-12 sm:mb-16">
          Career Timeline
        </h2>

        {/* Sticky Stacking Torn-Edge Experience Cards */}
        <div className="flex flex-col gap-8 sm:gap-10 pb-8">
          {companies.map((item, idx) => (
            <article
              key={item.name}
              style={{
                top: `calc(88px + ${idx * 18}px)`,
                zIndex: idx + 1,
              }}
              className={`sticky torn-card p-8 sm:p-12 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between drop-shadow-[0_-8px_20px_rgba(0,0,0,0.08)] ${item.cardClass}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className={`text-xs font-bold uppercase tracking-widest ${item.mutedClass}`}>
                    {item.num} • {item.period}
                  </span>
                  <span className={`text-xs sm:text-sm font-semibold ${item.mutedClass}`}>
                    {item.role}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                  {item.name}
                </h3>

                <p className={`text-sm sm:text-lg max-w-3xl leading-relaxed ${item.mutedClass}`}>
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-6">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold ${item.pillClass}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
