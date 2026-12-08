'use client';

const col1 = [
  {
    initials: 'SR',
    name: 'Shruti & Raghav Mishra',
    text: 'Utsavya handled every ritual, flower, and guest arrival in Gomti Nagar with such calm warmth that our entire family could actually enjoy the wedding.',
    bg: 'bg-[#DFCCFF]',
  },
  {
    initials: 'AK',
    name: 'Ananya & Kabir Verma',
    text: 'The courtyard haldi setup with fresh genda garlands and brass urlis felt straight out of a dream. Every guest asked who planned it.',
    bg: 'bg-[#FFE6CC]',
  },
  {
    initials: 'PM',
    name: 'Priya Malhotra',
    text: 'They coordinated seamlessly with our venue and caterers in Lucknow. Zero stress on the main day and super warm hospitality.',
    bg: 'bg-[#C6F8E5]',
  },
];

const col2 = [
  {
    initials: 'NS',
    name: 'Neha & Siddharth Kapoor',
    text: 'From our engagement to the sangeet night, the lighting, stage decor, and family performance timings were managed effortlessly.',
    bg: 'bg-[#C6F8E5]',
  },
  {
    initials: 'RG',
    name: 'Rohan & Garima Tandon',
    text: 'Special thanks to Aarav and Ananya for taking care of our grandparents and out-of-town guests at every step.',
    bg: 'bg-[#DFCCFF]',
  },
  {
    initials: 'VT',
    name: 'Vikram Tiwari',
    text: 'Booked their Gold package for my sister’s sangeet and mehendi — worth every rupee. Clean execution and zero last-minute chaos.',
    bg: 'bg-[#FFE6CC]',
  },
];

const col3 = [
  {
    initials: 'DS',
    name: 'Divya & Sahil Mehra',
    text: 'We wanted an intimate open-sky mirror aisle celebration in Lucknow, and Utsavya delivered beyond what we imagined.',
    bg: 'bg-[#C6F8E5]',
  },
  {
    initials: 'MK',
    name: 'Meenakshi Kulkarni',
    text: 'Booked Utsavya for my father’s 60th birthday dinner in our lawn. Warm fairy lights, thoughtful seating, and gracious hosts.',
    bg: 'bg-[#DFCCFF]',
  },
  {
    initials: 'AS',
    name: 'Aditi & Shubham Singh',
    text: 'Transparent pricing, genuine advice, and a team that stays calm even when schedules shift. Highly recommended in Lucknow!',
    bg: 'bg-[#FFE6CC]',
  },
];

function ReviewCard({ item }) {
  return (
    <div className={`rounded-2xl p-6 ${item.bg} text-[#141E16] space-y-5`}>
      <div className="flex items-center gap-1 text-[#FF5A36] text-sm">
        <span>★</span>
        <span>★</span>
        <span>★</span>
        <span>★</span>
        <span>★</span>
      </div>
      <p className="text-xs sm:text-sm leading-relaxed text-[#241A24]/90">
        &ldquo;{item.text}&rdquo;
      </p>
      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="w-8 h-8 rounded-full bg-white text-[#141E16] text-[11px] font-bold flex items-center justify-center shrink-0">
          {item.initials}
        </span>
        <span className="text-xs font-bold text-[#141E16] text-right">
          {item.name}
        </span>
      </div>
    </div>
  );
}

export default function ReviewsWall() {
  return (
    <div className="mt-14 sm:mt-20 px-5 sm:px-8 max-w-[1280px] mx-auto">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
          Kind Words
        </span>
        <p className="text-sm sm:text-base text-[#665B63] leading-relaxed">
          Hear from Lucknow families and couples who celebrated with Utsavaya, where thoughtful planning meets unforgettable memories.
        </p>
      </div>

      {/* 3-Column Vertical Marquee Wall with Cream Fade Masks */}
      <div className="relative h-[520px] sm:h-[580px] overflow-hidden">
        {/* Top & Bottom Fade Masks matching #FDF8EC */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 z-10 bg-gradient-to-b from-[#FDF8EC] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10 bg-gradient-to-t from-[#FDF8EC] to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 h-full">
          {[col1, col2, col3].map((col, colIdx) => (
            <div
              key={colIdx}
              className={`overflow-hidden ${colIdx > 0 ? 'hidden md:block' : ''}`}
            >
              <div
                className="flex flex-col gap-5 animate-reviews-scroll"
                style={{
                  animationDuration: `${26 + colIdx * 5}s`,
                  animationDirection: colIdx === 1 ? 'reverse' : 'normal',
                }}
              >
                {[...col, ...col].map((item, i) => (
                  <ReviewCard key={`${item.initials}-${i}`} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
