import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden bg-[#002966]">
      {/* Background images with full coverage */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top blue background */}
        <div className="absolute top-0 left-0 right-0 h-1/2">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover opacity-80"
            aria-hidden="true"
          />
        </div>

        {/* Bottom blue background with globe */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover opacity-80"
            aria-hidden="true"
          />

          {/* Globe animation on bottom background */}
          <div className="absolute inset-0 flex justify-center items-center opacity-45 overflow-hidden">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              className="max-h-full w-auto max-w-2xl object-contain"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Subtle gradient overlay for crisp text contrast */}
        <div className="absolute inset-0 bg-[#001f4d]/35" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm md:text-base text-blue-50">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:inline" /> Experience the difference
          SkillKwiz can make in your organization.
        </p>

        {/* Responsive card container - smooth hover animations, zero clipping */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 lg:gap-8 mb-16 relative py-4">
          {/* Skill Library Card - Tilted Left on Desktop */}
          <div className="bg-white rounded-xl p-6 text-black w-full md:w-1/3 max-w-sm mx-auto flex flex-col items-center md:-rotate-6 md:hover:rotate-0 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-2xl z-10">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1.5">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill Library animation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card - Center */}
          <div className="bg-white rounded-xl p-6 text-black w-full md:w-1/3 max-w-sm mx-auto flex flex-col items-center md:-mt-4 md:mb-4 hover:-translate-y-2 transition-all duration-300 shadow-xl hover:shadow-2xl z-20">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1.5">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure Testing animation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card - Tilted Right on Desktop */}
          <div className="bg-white rounded-xl p-6 text-black w-full md:w-1/3 max-w-sm mx-auto flex flex-col items-center md:rotate-6 md:hover:rotate-0 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-2xl z-10">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1.5">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible Pricing animation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center pt-4 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm md:text-base text-blue-50">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-[#002966] px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
