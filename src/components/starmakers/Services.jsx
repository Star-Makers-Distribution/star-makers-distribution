import { Globe2, Megaphone, ListMusic, Library, BadgeDollarSign, Headphones } from 'lucide-react';
const items = [
['01', 'Unlimited Distribution', 'Audio and video delivery for artists and labels worldwide.', Globe2], ['02', 'Release Marketing', 'Bespoke digital strategies built to grow visibility, streams and revenue.', Megaphone], ['03', 'Playlist Pitching', 'Editorial pitching that drives discovery, engagement and meaningful streams.', ListMusic], ['04', 'Catalog Management', 'Move old catalogs and ingest new releases without losing existing streams.', Library], ['05', 'Publishing & Royalties', 'Collect mechanical and performance royalties from radio, TV and advertising.', BadgeDollarSign], ['06', 'Dedicated Support', 'Phone, WhatsApp, live chat and a dedicated account manager.', Headphones]];

export default function Services() {return <section id="services" className="bg-[#F5F2EA] px-5 py-28 text-black md:px-10 md:py-40"><div className="mx-auto max-w-7xl"><div className="mb-16 grid gap-8 md:grid-cols-2"><h2 className="text-6xl font-black uppercase leading-[.85] tracking-[-.06em] md:text-8xl">Built for<br /><span className="text-[#ffa200]">the climb.</span></h2><p className="max-w-lg self-end text-lg leading-relaxed text-black/65">
Star Makers combines music distribution, release strategy, publishing, transparent reporting, and hands-on artist support in one platform.

From your next release to long-term career growth, we give artists and labels the tools, expertise, and support they need to build sustainable music businesses.

One platform. One team. One place to grow your music career.

        </p></div><div className="grid border-t border-black/20 md:grid-cols-2">{items.map(([n, t, d, Icon]) => <article key={n} className="group grid grid-cols-[48px_1fr_auto] gap-3 border-b border-black/20 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"><span className="font-mono text-xs text-[#ffb005]">{n}</span><div><h3 className="text-xl font-black uppercase">{t}</h3><p className="mt-2 max-w-sm leading-relaxed text-black/60">{d}</p></div><Icon className="transition group-hover:rotate-12 group-hover:text-[#E60000]" /></article>)}</div></div></section>;}