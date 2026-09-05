import { Image } from '@/components/ui/image';

const SHOT = 'https://media.base44.com/images/public/6a8b7896579934157a739c62';

const artworks = [
  { artist: 'Runkhali', title: 'Unruly / Bend You', img: `${SHOT}/84305f57c_Screenshot2026-09-05at44333AM.png` },
  { artist: 'Oritse Femi', title: 'Elewon', img: `${SHOT}/0767f1678_Screenshot2026-09-05at42225AM.png` },
  { artist: 'Rord Kelly', title: 'Native Drill', img: `${SHOT}/42f3c581d_Screenshot2026-09-05at43656AM.png` },
  { artist: 'Smur Lee & Zhus Ido', title: 'TRUMA', img: `${SHOT}/512cb3a8d_Screenshot2026-09-05at42614AM.png` },
  { artist: 'Jaywon, Otega, T-Dollar', title: 'Zelle', img: `${SHOT}/dc6e39588_Screenshot2026-09-05at43016AM.png` },
  { artist: 'Oritse Femi', title: 'MSN — Money Stops Nonsense', img: `${SHOT}/2659d36c3_Screenshot2026-09-05at42252AM.png` },
  { artist: 'JenZ x Smur Lee', title: 'Love Again', img: `${SHOT}/9bdbe9486_Screenshot2026-09-05at43956AM.png` },
  { artist: 'BIGKHALID', title: 'Lollipop Tha EP', img: `${SHOT}/3c5d74fdc_Screenshot2026-09-05at42641AM.png` },
  { artist: 'Oritse Femi & D\'Banj', title: 'Double Wahala Part 2', img: `${SHOT}/23e3dbedf_Screenshot2026-09-05at43447AM.png` },
  { artist: 'Smur Lee', title: 'Jujupiano La Presido', img: `${SHOT}/99f12ead7_Screenshot2026-09-05at42559AM.png` },
  { artist: 'Spyki', title: 'Believe', img: `${SHOT}/62b83d98b_Screenshot2026-09-05at43615AM.png` },
  { artist: 'Oritse Femi', title: 'Born to Win', img: `${SHOT}/47a880cd5_Screenshot2026-09-05at43457AM.png` },
  { artist: 'Benzy WGT', title: 'Dreams In Motion', img: `${SHOT}/b7e49cae7_Screenshot2026-09-05at42403AM.png` },
  { artist: 'Stuph Chain x TheFeyiii', title: 'Pablo', img: `${SHOT}/720911e7b_Screenshot2026-09-05at44536AM.png` },
  { artist: 'Smur Lee X BigKhalid', title: 'Management', img: `${SHOT}/c166a7266_Screenshot2026-09-05at42546AM.png` },
  { artist: 'Oritse Femi', title: 'The Musical Taliban', img: `${SHOT}/9c419209e_Screenshot2026-09-05at42339AM.png` },
  { artist: 'Pra & Smur Lee', title: 'Juju Pro', img: `${SHOT}/2e7ba58a3_Screenshot2026-09-05at44016AM.png` },
  { artist: 'Rord Kelly', title: 'The Paper Chasers (Deluxe)', img: `${SHOT}/fd99faa0c_Screenshot2026-09-05at42446AM.png` },
  { artist: 'Big Fearless x Biggie FX x Machealz', title: 'Cana', img: `${SHOT}/3191163ec_Screenshot2026-09-05at43752AM.png` },
  { artist: 'Rord Kelly', title: 'Leave Me', img: `${SHOT}/bc7b8ab5b_Screenshot2026-09-05at42526AM.png` },
];

export default function FloatingArtworks() {
  const loop = [...artworks, ...artworks, ...artworks];

  return (
    <div className="marquee-mask mt-10 flex overflow-hidden">
      <div className="flex min-w-max gap-5 animate-marquee">
        {loop.map((a, i) => (
          <div
            key={`${a.title}-${i}`}
            className="animate-float shrink-0"
            style={{ animationDelay: `${(i % 5) * 0.9}s`, animationDuration: `${5 + (i % 4)}s` }}
          >
            <div className="group relative h-44 w-44 overflow-hidden rounded-2xl border border-white/15 bg-white/[.04] backdrop-blur-md transition hover:border-[#FFD400] md:h-52 md:w-52">
              <Image src={a.img} alt={`${a.artist} — ${a.title} artwork`} className="h-full w-full" fittingType="fill" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-[9px] font-mono uppercase tracking-widest text-[#FFD400]">{a.artist}</p>
                <p className="text-xs font-black uppercase leading-tight tracking-tight text-white md:text-sm">{a.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}