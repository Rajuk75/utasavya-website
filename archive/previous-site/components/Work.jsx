'use client';

import { motion } from 'framer-motion';

const cases = [
  {
    heading: 'D2C ROAS Scale',
    subHeading: '4.6x Return on Ad Spend • Meta & Google',
    image: '/assets/images/work_img1.webp',
  },
  {
    heading: 'Consumer App UA',
    subHeading: '120K+ Quality Installs • CPI & Retention',
    image: '/assets/images/workimg2.webp',
  },
  {
    heading: 'B2B Lead Funnel',
    subHeading: '52% Lower Cost Per Lead • Search & LinkedIn',
    image: '/assets/images/workimg3.webp',
  },
  {
    heading: 'Brand Launch Sprint',
    subHeading: '3.2M+ Reach • Omnichannel Growth',
    image: '/assets/images/workimg4.webp',
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="w-full bg-white text-[#0d0e13] px-6 sm:px-16 lg:px-32 py-20 sm:py-28"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-3">
          <svg
            className="size-3.5 sm:size-6"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z"
              fill="currentColor"
            />
          </svg>
          <h2 className="capitalize font-normal text-sm sm:text-2xl">
            featured projects
          </h2>
        </div>

        <h2 className="font-display text-7xl sm:text-[11rem] lg:text-[13rem] tracking-tight my-4 sm:my-6 leading-[0.95] overflow-hidden">
          <motion.span
            initial={{ y: '90%', rotate: 24 }}
            whileInView={{ y: '0%', rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 1.4 }}
            className="inline-block origin-left"
          >
            Work
          </motion.span>
        </h2>

        <p className="text-base sm:text-xl leading-relaxed sm:w-2/3 text-black/55">
          Highlights of performance campaigns, paid media systems, and full-funnel growth stories built for ambitious brands.
        </p>

        <div className="w-full mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14">
          {cases.map((item, idx) => (
            <motion.div
              key={item.heading}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group ${idx % 2 === 1 ? 'md:mt-20' : ''}`}
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-zinc-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.heading}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-base sm:text-lg text-[#0d0e13]">
                  {item.heading}
                </h3>
                <p className="text-sm text-black/50 mt-0.5">{item.subHeading}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
