import { Image } from '@/components/ui/image';
import { logoFor } from '@/data/stores';

// Brand-tinted gradient palette for initial-letter fallbacks (literal strings
// so Tailwind's purge keeps them).
const COLORS = [
  'from-[#E60000] to-[#FF4D00]',
  'from-[#FFD400] to-[#FF9900]',
  'from-[#1DB954] to-[#0d7a35]',
  'from-[#FF5500] to-[#E60000]',
  'from-[#FF0050] to-[#B00040]',
  'from-[#25D1DA] to-[#0E8B8E]',
  'from-[#E4405F] to-[#9B2540]',
  'from-[#FA243C] to-[#A8121F]',
  'from-[#FFA200] to-[#E07000]',
  'from-[#3A75C4] to-[#1E4D8C]',
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export default function StoreAvatar({ name, className = 'h-9 w-9' }) {
  const logo = logoFor(name);

  if (!logo) {
    const c = COLORS[hash(name) % COLORS.length];
    return (
      <span className={`grid ${className} shrink-0 place-items-center rounded-full bg-gradient-to-br ${c} text-white`}>
        <span className="text-xs font-black uppercase">{name.charAt(0)}</span>
      </span>
    );
  }

  if (logo.kind === 'img') {
    return (
      <span className={`grid ${className} shrink-0 place-items-center overflow-hidden rounded-xl bg-white`}>
        <Image src={logo.url} alt={name} className="h-full w-full object-contain" fittingType="fit" />
      </span>
    );
  }

  if (logo.kind === 'favicon') {
    return (
      <span className={`grid ${className} shrink-0 place-items-center rounded-full bg-white p-1`}>
        <img
          src={`https://www.google.com/s2/favicons?domain=${logo.domain}&sz=128`}
          alt={name}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  // Simple Icons black SVG, shown on a white chip.
  return (
    <span className={`grid ${className} shrink-0 place-items-center rounded-full bg-white p-1.5`}>
      <img
        src={`https://cdn.simpleicons.org/${logo.slug}`}
        alt={name}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </span>
  );
}