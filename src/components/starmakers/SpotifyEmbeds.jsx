import { Headphones } from 'lucide-react';

const artists = [
  { name: 'Smur Lee', id: '5jF4VfE2TZtAXWYQLe3F8A' },
  { name: 'Rord Kelly', id: '2yFOQnykNui2qOv0dENRyR' },
  { name: 'Oritse Femi', id: '01ukVEa5Q8UkHjqgiFZsIW' },
  { name: 'Jaywon', id: '5alyYFXdTtyHueFr7XQnGq' },
  { name: 'BIGKHALID', id: '5xnQJvSHeJkVvYjFhgUIFB' },
  { name: 'Benzy_wgt', id: '5lFlcQyXU392VrTOcJTulq' },
  { name: 'Richplug', id: '5ZHrCW1Tp6ZDZ5Avhjf1xw' },
];

export default function SpotifyEmbeds() {
  const loop = [...artists, ...artists, ...artists];

  return (
    <section id="artists-spotify" className="relative overflow-hidden bg-[#0A0A0A] py-24 text-white md:py-32">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[130px]" />
      <div className="absolute bottom-0 right-10 h-64 w-64 rounded-full bg-[#FFD400]/8 blur-[130px]" />

      <div className="relative mx-auto mb-14 max-w-6xl px-5 text-center">
        <div className="mb-5 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">
          <span className="h-px w-12 bg-[#FFD400]" />Now Playing<span className="h-px w-12 bg-[#FFD400]" />
        </div>
        <h2 className="text-4xl font-black uppercase leading-[.86] tracking-[-.04em] md:text-6xl">
          Our Artists on <span className="text-[#FFD400]">Spotify</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
          Stream the sounds of the talented artists we distribute. Tap any card to listen, follow, and explore their full catalog.
        </p>
      </div>

      <div className="marquee-mask relative flex overflow-hidden">
        <div className="flex min-w-max gap-6 animate-marquee-reverse px-5">
          {loop.map((a, i) => (
            <div
              key={`${a.id}-${i}`}
              className="group w-[300px] shrink-0 overflow-hidden rounded-3xl border border-white/12 bg-white/[.04] p-4 backdrop-blur-md transition hover:border-[#FFD400]/70 hover:bg-white/[.08]"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFD400] text-black">
                  <Headphones size={16} strokeWidth={2.5} />
                </span>
                <span className="truncate text-sm font-black uppercase tracking-tight">{a.name}</span>
              </div>
              <iframe
                src={`https://open.spotify.com/embed/artist/${a.id}?theme=0`}
                title={`${a.name} on Spotify`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-2xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}