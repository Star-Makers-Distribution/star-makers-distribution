import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';


const links = [
  ['Home', '#top'],
  ['Platforms', '#platforms'],
  ['Artists', '#artists-marquee'],
  ['Labels', '#labels'],
  ['Services', '#services'],
  ['Marketing', '#marketing'],
  ['Features', '#features'],
  ['Royalties', '#royalties'],
  ['Pricing', '#pricing'],
  ['Dashboard', '#dashboard'],
  ['Publishing', '#publishing'],
  ['About', '#about'],
  ['Blog', '/blog'],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-white/10 bg-black/60 px-5 backdrop-blur-xl md:px-10">
<<<<<<< HEAD
      <a href="#top" aria-label="Star Makers home"><Image src="https://media.base44.com/images/public/user_6a8b788e6597efd0af2291b7/cc353b339_a51f10eb8__.PNG" alt="Star Makers Distribution" className="h-14 w-28 object-contain" fittingType="fit" /></a>
      <div className="flex items-center gap-3"><a className="rounded-full border border-[#FFD400]/50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#FFD400] transition hover:bg-[#FFD400] hover:text-black sm:px-5 sm:py-2.5 sm:text-xs" href="https://dashboard.starmakersdistro.com/" target="_blank" rel="noreferrer">Login</a><a className="rounded-full bg-[#FFD400] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-white sm:px-5 sm:py-2.5 sm:text-xs" href="https://app.starmakersdistro.com/register" target="_blank" rel="noreferrer">Sign up</a><button aria-label="Open menu" onClick={() => setOpen(true)} className="pulse-button grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FFD400] text-black sm:h-11 sm:w-11"><Menu size={18} /></button></div>
=======
      <a href="#top" aria-label="Star Makers home"><Image src="/assets/star-makers-logo.png" alt="Star Makers Distribution" className="h-14 w-28 object-contain" fittingType="fit" /></a>
      <div className="flex items-center gap-3"><a className="rounded-full border border-[#FFD400]/50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#FFD400] transition hover:bg-[#FFD400] hover:text-black sm:px-5 sm:py-2.5 sm:text-xs" href="/login">Login</a><a className="rounded-full bg-[#FFD400] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-white sm:px-5 sm:py-2.5 sm:text-xs" href="/register">Sign up</a><button aria-label="Open menu" onClick={() => setOpen(true)} className="pulse-button grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FFD400] text-black sm:h-11 sm:w-11"><Menu size={18} /></button></div>
>>>>>>> 658d0a3 (Migrate to standalone Amplify app)
    </header>
    <div className={`fixed inset-0 z-[60] bg-[#0A0A0A] transition-all duration-500 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <button aria-label="Close menu" onClick={() => setOpen(false)} className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-[#FFD400] text-black"><X /></button>
      <nav className="flex h-full flex-col justify-center overflow-y-auto px-6 py-20 md:justify-center md:px-20">
        {links.map(([label, href], i) => <a key={label} onClick={() => setOpen(false)} href={href} className="group flex items-center justify-between border-b border-white/15 py-2 text-base font-black uppercase tracking-tighter text-white transition hover:pl-3 hover:text-[#FFD400] sm:text-xl md:text-4xl lg:text-5xl"><span><sup className="mr-2 font-mono text-[9px] text-[#FFD400] sm:text-[10px]">{String(i + 1).padStart(2, '0')}</sup>{label}</span><ArrowUpRight className="transition group-hover:rotate-45" /></a>)}
        <div className="mt-8 flex flex-wrap gap-3">
<<<<<<< HEAD
          <a onClick={() => setOpen(false)} href="https://dashboard.starmakersdistro.com/" target="_blank" rel="noreferrer" className="flex-1 rounded-full border-2 border-white/30 px-6 py-3 text-center text-lg font-black uppercase tracking-tight text-white transition hover:bg-white hover:text-black">Login</a>
          <a onClick={() => setOpen(false)} href="https://app.starmakersdistro.com/register" target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-[#FFD400] px-6 py-3 text-center text-lg font-black uppercase tracking-tight text-black transition hover:bg-white">Sign up</a>
=======
          <a onClick={() => setOpen(false)} href="/login" className="flex-1 rounded-full border-2 border-white/30 px-6 py-3 text-center text-lg font-black uppercase tracking-tight text-white transition hover:bg-white hover:text-black">Login</a>
          <a onClick={() => setOpen(false)} href="/register" className="flex-1 rounded-full bg-[#FFD400] px-6 py-3 text-center text-lg font-black uppercase tracking-tight text-black transition hover:bg-white">Sign up</a>
>>>>>>> 658d0a3 (Migrate to standalone Amplify app)
        </div>
      </nav>
    </div>
  </>;
}
