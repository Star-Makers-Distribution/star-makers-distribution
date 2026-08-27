const CDNB = 'https://cdn.simpleicons.org';
const stores1 = [
{ name: 'Spotify', slug: 'spotify', color: '#1DB954' },
{ name: 'Apple Music', slug: 'applemusic', color: '#FA243C' },
{ name: 'Boomplay', slug: 'boomplay', color: '#FF6B00', img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/495178f17_Boomplay_Music_Logo.png' },
{ name: 'Audiomack', slug: 'audiomack', color: '#FFA200' },
{ name: 'YouTube Music', slug: 'youtubemusic', color: '#FF0000' },
{ name: 'VEVO', slug: 'vevo', color: '#FF1A1A', img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/e70a2e669_Vevo_2016_Logo.svg' },
{ name: 'Deezer', slug: 'deezer', color: '#FEAA2D' },
{ name: 'TIDAL', slug: 'tidal', color: '#000000' }];

const stores2 = [
{ name: 'Amazon Music', slug: 'amazonmusic', color: '#25D1DA', img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/bae76c6a4_channels4_profile.jpg' },
{ name: 'TikTok', slug: 'tiktok', color: '#FF0050' },
{ name: 'Instagram', slug: 'instagram', color: '#E4405F' },
{ name: 'Facebook', slug: 'facebook', color: '#0866FF' },
{ name: 'Triller', slug: 'triller', color: '#FF0089' },
{ name: 'SoundCloud', slug: 'soundcloud', color: '#FF5500' },
{ name: 'Pandora', slug: 'pandora', color: '#3A75C4' },
{ name: 'iHeartRadio', slug: 'iheartradio', color: '#C6002B' }];


const Row = ({ items, reverse = false }) =>
<div className="marquee-mask my-4 flex overflow-hidden">
    <div className={`flex min-w-max gap-4 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {[...items, ...items].map((p, i) =>
    <div
      title="Global delivery & reporting"
      key={`${p.name}-${i}`}
      className="platform-chip group flex h-24 min-w-[220px] items-center justify-center gap-4 rounded-full border border-white/15 bg-white/[.06] px-8 text-center backdrop-blur-md transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black">
      
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white/95 p-1 transition group-hover:bg-black">
            {p.img ? (
              <img src={p.img} alt={`${p.name} logo`} loading="lazy" className="h-full w-full object-contain" />
            ) : (
              <img src={`https://cdn.simpleicons.org/${p.slug}`} alt={`${p.name} logo`} loading="lazy" className="h-full w-full object-contain" />
            )}
          </span>
          <span className="text-lg font-black tracking-tight">{p.name}</span>
        </div>
    )}
    </div>
  </div>;


export default function PlatformOrbit() {
  return (
    <section id="platforms" className="relative py-28 md:py-40">
      <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[110px]" />
      <div className="relative mx-auto mb-16 max-w-6xl px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">The streaming nebula</span>
        <div className="mt-4 text-6xl font-black tracking-[-.08em] text-white md:text-[6.5rem]">450<span className="text-[#FFD400]">+</span></div>
        <h2 className="-mt-3 text-2xl font-black uppercase tracking-tight md:text-3xl">Stores & Platforms</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#A1A1A1]">One upload. A worldwide audience. Deliver audio and video across the platforms your fans already use. Fast Delivery Guaranteed!</p>
        <a href="/stores" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black">View all 450+ partners →</a>
      </div>
      <div className="rotate-[-2deg]">
        <Row items={stores1} />
        <Row items={stores2} reverse />
      </div>
    </section>);

}