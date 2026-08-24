import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';

const links = [['Platforms', '#platforms'], ['Services', '#services'], ['Artists', '#artists'], ['Royalties', '#royalties']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-white/10 bg-[#FFD400]/90 px-5 backdrop-blur-xl md:px-10">
      <a href="#top" aria-label="Star Makers home"><Image src="https://media.base44.com/images/public/user_6a8b788e6597efd0af2291b7/cc353b339_a51f10eb8__.PNG" alt="Star Makers Distribution" className="h-14 w-28 object-contain" fittingType="fit" /></a>
      <div className="flex items-center gap-3"><a className="hidden rounded-full border border-black/40 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-black hover:text-[#FFD400] sm:block" href="https://dashboard.starmakersdistro.com/" target="_blank" rel="noreferrer">Sign in</a><button aria-label="Open menu" onClick={() => setOpen(true)} className="pulse-button grid h-11 w-11 place-items-center rounded-full bg-black text-[#FFD400]"><Menu size={19} /></button></div>
    </header>
    <div className={`fixed inset-0 z-[60] bg-[#FFD400] transition-all duration-500 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <button aria-label="Close menu" onClick={() => setOpen(false)} className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-black text-[#FFD400]"><X /></button>
      <nav className="flex h-full flex-col justify-center px-7 md:px-20 bg-[#FFD400]">{links.map(([label, href], i) => <a key={label} onClick={() => setOpen(false)} href={href} className="group flex items-center justify-between border-b border-black/20 py-4 text-4xl font-black uppercase tracking-tighter text-black transition hover:pl-4 md:text-7xl"><span><sup className="mr-4 font-mono text-xs">0{i + 1}</sup>{label}</span><ArrowUpRight className="transition group-hover:rotate-45" /></a>)}</nav>
    </div>
  </>;
}