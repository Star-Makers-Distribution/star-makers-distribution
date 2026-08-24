import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const policies = [
  {
    id: 'terms',
    title: 'Terms of Use',
    body: [
      'These Terms of Use govern your access to and use of the Star Makers Distribution website and platform (the "Service"). By using the Service, you agree to these Terms.',
      'You may only use the Service if you are at least 18 years old, or the age of majority in your jurisdiction, and you have the legal capacity to enter into binding agreements. You are responsible for maintaining the accuracy of your account information and for keeping your credentials secure.',
      'You represent that all content you upload, distribute, or otherwise submit through the Service is owned by you or properly licensed, and that it does not infringe the rights of any third party. Star Makers reserves the right to remove content that it believes, in good faith, violates these Terms or applicable law.',
      'Star Makers may modify, suspend, or discontinue any part of the Service at any time. These Terms may be updated periodically; continued use of the Service after changes constitutes acceptance of the revised Terms.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies Policy',
    body: [
      'Star Makers Distribution uses cookies and similar technologies to operate our website, remember your preferences, analyze traffic, and improve your experience.',
      'Cookies are small text files stored on your device. We use essential cookies that are necessary for the website to function, as well as analytics and functional cookies that help us understand usage and personalize content.',
      'You can control or disable cookies through your browser settings. Disabling certain cookies may affect the functionality of parts of the website.',
    ],
  },
  {
    id: 'copyright',
    title: 'Copyright Policy',
    body: [
      'Star Makers Distribution respects intellectual property rights and expects users of our platform to do the same. We distribute only music and content for which you hold the necessary rights or licenses.',
      'We respond to notices of alleged copyright infringement in accordance with applicable law. If you believe that content distributed through Star Makers infringes your copyright, you may submit a takedown notice with the required information, including identification of the copyrighted work and the allegedly infringing material.',
      'Users who repeatedly infringe the rights of others may have their accounts terminated. We reserve the right to remove content and withhold royalties associated with infringing material in appropriate circumstances.',
    ],
  },
  {
    id: 'anti-fraud',
    title: 'Anti-Fraud Policy',
    body: [
      'Star Makers Distribution maintains a zero-tolerance policy toward fraud, artificial streaming, royalty manipulation, and any activity intended to game distribution or reporting systems.',
      'Prohibited conduct includes, but is not limited to, artificial stream inflation, use of bots or paid placement services, fraudulent royalty claims, identity misrepresentation, and manipulation of metadata or rights information.',
      'We actively monitor for suspicious activity across our distribution network. Accounts found to engage in fraudulent behavior may have content removed, royalties withheld, payments reversed, and accounts permanently terminated. Where applicable, matters may be referred to the relevant authorities or partners.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    body: [
      'This Privacy Policy explains how Star Makers Distribution collects, uses, and protects your personal information when you use our website and platform.',
      'We collect information you provide directly—such as your name, email, and account details—as well as usage data generated as you interact with the Service. We use this information to provide and improve the Service, process payments and royalties, communicate with you, and comply with legal obligations.',
      'We do not sell your personal information. We may share information with service providers and partners who help us operate the Service, and where required by law. You may request access to, correction of, or deletion of your personal information by contacting us.',
      'We take reasonable measures to protect your information, but no system is perfectly secure. If you have questions about this policy or your data, please contact Star Makers support.',
    ],
  },
];

export default function Legal() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/12 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-5 py-20 md:py-28">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.3em] text-[#FFD400] hover:text-white">
          <ArrowLeft size={14} /> Back to home
        </Link>
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Legal & policies</span>
        <h1 className="mt-4 text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">Policies &<br />Legal</h1>

        <nav className="mt-10 flex flex-wrap gap-3">
          {policies.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="rounded-full border border-white/15 px-5 py-2 text-sm font-bold transition hover:border-[#FFD400] hover:text-[#FFD400]">
              {p.title}
            </a>
          ))}
        </nav>

        <div className="mt-14 space-y-16">
          {policies.map((p) => (
            <section key={p.id} id={p.id} className="scroll-mt-24">
              <h2 className="text-3xl font-black uppercase tracking-tight md:text-4xl">
                <span className="text-[#FFD400]">— </span>{p.title}
              </h2>
              <div className="mt-5 space-y-4">
                {p.body.map((para, i) => (
                  <p key={i} className="text-lg leading-relaxed text-[#A1A1A1]">{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}