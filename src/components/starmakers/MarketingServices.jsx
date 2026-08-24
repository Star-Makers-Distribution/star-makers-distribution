import { ListMusic, ShoppingBag, Store, TrendingUp, Instagram, Users, Clapperboard, Target, ArrowUpRight, Mail } from 'lucide-react';
import StoreAvatar from '@/components/starmakers/StoreAvatar';

const services = [
{ icon: ListMusic, title: 'Editorial Playlist Pitching', desc: 'Strategic pitching to editorial and curated playlists across major streaming platforms.' },
{ icon: ShoppingBag, title: 'Exclusive Store Promotions', desc: 'Promotional opportunities and campaigns across leading digital music stores.' },
{ icon: Store, title: 'In-Store Advertising', desc: 'Increased visibility through promotional placements within music platforms and stores.' },
{ icon: TrendingUp, title: 'TikTok Advertising', desc: 'Targeted campaigns designed to increase awareness, streams, engagement, and sound usage.' },
{ icon: Instagram, title: 'Meta Advertising', desc: 'Performance-driven advertising across Instagram and Facebook.' },
{ icon: Users, title: 'TikTok Influencer Marketing', desc: 'From micro-influencers to large creators, we connect your music with creators who can turn your sound into content and trends.' },
{ icon: Clapperboard, title: 'Instagram Reels Promotion', desc: 'Strategic promotion through creators and music-focused pages to increase discovery and engagement.' },
{ icon: Target, title: 'Custom Campaign Strategy', desc: 'A campaign designed around your budget, target audience, release objectives, and desired results.' }];


const provenPlatforms = ['Spotify', 'Apple Music', 'Boomplay', 'YouTube Music', 'Deezer', 'Audiomack'];
const featuredArtists = ['Rord Kelly', 'Oritse Femi', 'Smur Lee', 'Jaywon', 'BIGKHALID'];

export default function MarketingServices() {
  return (
    <section id="marketing" className="relative overflow-hidden bg-[#0A0A0A] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#E60000]/12 blur-[130px]" />
      <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-[#FFD400]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-4xl">
          <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[.25em] text-[#FFD400]">
            <span className="h-px w-12 bg-[#FFD400]" />Marketing Services
          </div>
          <h2 className="text-4xl font-black uppercase leading-[.86] tracking-[-.04em] md:text-7xl">
            Marketing built around your goals.<br />
            <span className="text-[#FFD400]">Campaigns built around your budget.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            Our bespoke music marketing services are tailored to each artist, release, and campaign objective — from lean promotional campaigns to chart-breaking global campaigns.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            We combine strategic promotion, digital advertising, playlist pitching, influencer marketing, and platform-specific campaigns to put your music in front of the right audience and create meaningful momentum.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E60000] text-[#ffffff]">
              <TrendingUp size={20} strokeWidth={2.5} />
            </span>
            <h3 className="text-2xl font-black uppercase tracking-tight md:text-3xl">Our Marketing Services</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, desc }) =>
            <div
              key={title}
              className="group flex flex-col rounded-2xl border border-white/12 bg-white/[.03] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#FFD400]/60 hover:bg-white/[.06]">
              
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#E60000] to-[#FFD400] text-black transition group-hover:scale-110">
                  <Icon size={22} strokeWidth={2.4} />
                </span>
                <h4 className="text-base font-black uppercase leading-tight tracking-tight">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{desc}</p>
              </div>
            )}
          </div>
        </div>

        {/* Budget band */}
        <div className="mt-16 grid grid-cols-1 gap-8 rounded-[2rem] border border-white/12 bg-gradient-to-br from-white/[.05] via-white/[.02] to-transparent p-8 md:grid-cols-2 md:p-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-[.25em] text-[#FFD400]">From emerging artists to chart campaigns</span>
            <h3 className="mt-5 text-3xl font-black uppercase leading-[.92] tracking-[-.03em] md:text-5xl">
              Your budget sets the scale.<br />
              <span className="text-[#FFD400]">Our strategy maximizes the opportunity.</span>
            </h3>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-relaxed text-white/75 md:text-xl">
              Whether you're working with a modest promotional budget or launching a major release with ambitions of breaking charts, we build a strategy around what you can invest and what you want to achieve.
            </p>
          </div>
        </div>

        {/* Proven results */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-[.25em] text-[#FFD400]">Proven Marketing. Real Results.</span>
            <h3 className="mt-5 text-3xl font-black uppercase leading-[.92] tracking-[-.03em] md:text-5xl">
              The go-to marketing team<br />for artists and labels
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              From {featuredArtists.map((a, i) =>
              <span key={a}>
                  <span className="font-bold text-white">{a}</span>{i < featuredArtists.length - 1 ? i === featuredArtists.length - 2 ? ' and ' : ', ' : ''}
                </span>
              )}, and hundreds of other artist and label campaigns, our marketing team has helped drive releases to chart-topping positions and major editorial playlist placements across the world's leading music platforms.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              We combine strategic playlist pitching, digital advertising, influencer campaigns, platform promotions, and release strategy to turn great music into measurable momentum.
            </p>
            <p className="mt-6 text-base leading-relaxed text-white/55">
              Whether you're launching a single, EP, album, or major campaign, Star Makers Distribution gives your music the strategy, exposure, and push it needs to compete globally.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-8 rounded-[2rem] border border-white/12 bg-white/[.03] p-8 backdrop-blur-md md:p-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[.25em] text-white/50">Visibility generated across</span>
              <div className="mt-5 flex flex-wrap gap-4">
                {provenPlatforms.map((name) =>
                <div key={name} className="flex items-center gap-3 rounded-2xl border border-white/12 bg-black/30 px-4 py-3 transition hover:border-[#FFD400]/60">
                    <StoreAvatar name={name} className="h-9 w-9" />
                    <span className="text-sm font-black uppercase tracking-tight">{name}</span>
                  </div>
                )}
                <span className="grid place-items-center rounded-2xl border border-dashed border-white/15 px-4 py-3 font-mono text-xs uppercase tracking-widest text-white/45">+ many more</span>
              </div>
            </div>
            <div className="h-px w-full bg-white/10" />
            <a
              href="https://app.starmakersdistro.com/register"
              target="_blank"
              rel="noreferrer"
              className="pulse-button inline-flex w-fit items-center gap-3 rounded-full bg-[#FFD400] px-8 py-4 font-bold text-black transition hover:bg-white">
              
              Start your campaign <ArrowUpRight size={18} />
            </a>
            <a
              href="mailto:marketing@starmakersdistro.com"
              className="inline-flex w-fit items-center gap-2 font-mono text-sm tracking-widest text-white/70 transition hover:text-[#FFD400] lowercase no-underline not-italic">
              
              <Mail size={16} /> marketing@starmakersdistro.com
            </a>
          </div>
        </div>
      </div>
    </section>);

}