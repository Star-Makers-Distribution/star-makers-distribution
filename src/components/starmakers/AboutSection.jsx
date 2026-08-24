import { Globe2, Rocket, HeartHandshake, Infinity as InfinityIcon, ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0A0A0A] px-5 py-28 text-white md:px-10 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FFD400]/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[#E60000]/12 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Who we are</span>
          <h2 className="mt-5 text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">
            About Star Makers<br />Distribution
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-[#A1A1A1]">
            Star Makers Distribution is an Africa-based global music distribution and technology company built to
            empower independent artists, labels, and music businesses to turn their creativity into sustainable careers.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-white/80">
            We provide the technology, distribution infrastructure, marketing solutions, and industry support artists
            need to take their music beyond borders. From releasing music across 450+ platforms to release strategy,
            playlist pitching, publishing, rights management, royalty reporting, and artist support, we bring the
            essential tools of the modern music business together in one platform.
          </p>
        </div>

        {/* Mission & Vision cards */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[.04] p-8 backdrop-blur-xl md:p-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FFD400]/10 blur-3xl transition group-hover:bg-[#FFD400]/20" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFD400] text-black">
                  <Rocket size={22} />
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight md:text-3xl">Our Mission</h3>
              </div>
              <p className="text-lg leading-relaxed text-white/85">
                Our mission is to empower artists, strengthen independent music businesses, and create sustainable
                opportunities through music.
              </p>
              <p className="mt-5 leading-relaxed text-[#A1A1A1]">
                We combine innovative technology with hands-on industry support to help artists unlock the full value of
                their work, reach global audiences, grow their fanbase, and build financially sustainable music careers.
              </p>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[.04] p-8 backdrop-blur-xl md:p-10">
            <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-[#E60000]/12 blur-3xl transition group-hover:bg-[#E60000]/25" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl text-white bg-[#ff990a]">
                  <Globe2 size={22} />
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight md:text-3xl">Our Vision</h3>
              </div>
              <p className="text-lg leading-relaxed text-white/85">
                We envision a music industry where talent—not access—is the biggest barrier to success.
              </p>
              <p className="mt-5 leading-relaxed text-[#A1A1A1]">
                Star Makers aims to set new standards for how independent music is distributed, marketed, discovered,
                managed, and monetized. By combining technology, creativity, data, strategic partnerships, and
                artist-first services, we are building the infrastructure that connects Africa's music talent with
                audiences and opportunities around the world.
              </p>
            </div>
          </article>
        </div>

        {/* More Than Distribution banner */}
        <div className="relative mt-6 overflow-hidden rounded-[2rem] border border-[#FFD400]/30 bg-gradient-to-r from-[#FFD400]/10 via-[#E60000]/10 to-[#FFD400]/10 p-8 md:p-12">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-black">
                  <HeartHandshake size={20} />
                </span>
                <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">More than distribution</span>
              </div>
              <h3 className="text-3xl font-black uppercase leading-[.95] tracking-tight md:text-5xl">
                We don't just distribute your music.<br />We become part of your team.
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                From your first release to your next major milestone, Star Makers is built to help you create, release,
                grow, manage, and monetize your music business—all in one place.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <InfinityIcon size={44} className="hidden shrink-0 text-[#FFD400] md:block" />
              <a
                href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#FFD400] px-8 py-4 font-bold text-black transition hover:bg-white">
                
                Join Star Makers <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}