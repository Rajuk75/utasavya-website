'use client';

export default function Story() {
  return (
    <footer
      id="profile"
      className="sticky bottom-0 z-0 w-full h-[85vh] sm:h-screen flex items-center overflow-hidden bg-[#070707] text-[#e0ccbb]"
    >
      {/* Top-Right Ambient Video / Visual */}
      <div className="pointer-events-none absolute top-0 right-0 h-1/2 w-2/3 sm:w-3/5 flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(224,204,187,0.18),transparent_65%)]" />
        <video
          className="w-full scale-125 opacity-80"
          autoPlay
          muted
          loop
          playsInline
          src="https://www.exoape.com/video/video-6.mp4"
        />
      </div>

      {/* Footer / Story Content revealed as the curtain lifts */}
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-7 sm:px-28">
        <div className="space-y-7 sm:space-y-10">
          <div>
            <h2 className="font-display text-6xl sm:text-[9.5rem] tracking-tighter leading-[0.95]">
              Sagar
            </h2>
            <h2 className="font-display text-6xl sm:text-[9.5rem] tracking-tighter leading-[0.95]">
              Story
            </h2>
          </div>

          <p className="text-lg sm:text-2xl font-light sm:w-1/2 leading-relaxed opacity-90">
            Certified Digital Marketing Manager turning ad spend into predictable revenue — मेरी कहानी का हर पन्ना, शिवा bhaiya के नाम।
          </p>

          <span className="inline-block w-full h-[1px] opacity-50 bg-[#e0ccbb]" />

          <div
            id="contact"
            className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8"
          >
            <div className="flex flex-wrap gap-14 sm:gap-28">
              <ul className="space-y-2 max-sm:hidden text-sm opacity-85">
                <li>Sagar Gupta</li>
                <li>Certified Digital Marketing Manager</li>
                <li>New Delhi, India</li>
                <li>
                  <a href="mailto:sagargupta@example.com" className="hover:opacity-100 underline">
                    sagargupta@example.com
                  </a>
                </li>
              </ul>

              <ul className="space-y-2 text-sm opacity-85">
                <li>
                  <a href="#work" className="hover:opacity-100">Work</a>
                </li>
                <li>
                  <a href="#performance" className="hover:opacity-100">Performance</a>
                </li>
                <li>
                  <a href="#profile" className="hover:opacity-100">Profile</a>
                </li>
                <li>
                  <a href="#contact" className="hover:opacity-100">Contact</a>
                </li>
              </ul>

              <ul className="space-y-2 text-sm opacity-85">
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:opacity-100"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:sagargupta@example.com" className="hover:opacity-100">
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <a
              href="#hero"
              className="border-b border-[#e0ccbb]/60 pb-1 text-sm hover:border-[#e0ccbb] transition-colors"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
