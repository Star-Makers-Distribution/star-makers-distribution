import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const policies = [
  {
    id: 'terms',
    title: 'Terms of Use',
    intro:
      'These Terms of Use govern your use of our website, Star Makers Distribution Limited (www.starmakersdistro.com, www.dashboard.starmakersdistro.com).',
    sections: [
      {
        heading: 'Acceptance of Terms',
        body: [
          'By accessing or using Star Makers Distribution Limited, you agree to be legally bound by our Terms of Use and all terms and conditions contained or referenced herein or any additional terms and conditions set forth on this website.',
          'Where you are entering into our Terms as an individual and not on behalf of a company or other legal entity, our Terms shall be a binding agreement between us on the one hand and you, personally, on the other hand. You acknowledge that our Terms are a contract between you and us, even though it is electronic and is not physically signed, and it governs your use of our service.',
          'You represent that you have read and understood our privacy policy. We may disclose information about you to third parties in good faith where we believe that such disclosure is reasonably necessary to (i) take action regarding suspected illegal activities; (ii) enforce or apply our Terms or any of our Policies; (iii) comply with legal process or other government inquiry, such as a search warrant, subpoena, statute, judicial proceeding or other legal process served on us; or (iv) protect our rights, reputation, and property or that of our users, affiliates or the public.',
          'If you do NOT agree to our Terms of Use, please refrain from using our services.',
        ],
      },
      {
        heading: 'Modification of Terms',
        body: [
          'We reserve the right to modify, update, or otherwise alter these Terms at any time without notice. It is your responsibility to review the Terms periodically for changes. Continued use of the service after modifications signifies your acceptance of the updated Terms.',
          'Star Makers reserves the right to discontinue or make changes or updates with respect to the website or the content of the website at any time without notice. Star Makers reserves the right to restrict, refuse or terminate access of any person to the website or any part thereof effective immediately, without notice, at any time and for any reason whatsoever at its sole discretion.',
        ],
      },
      {
        heading: 'Use of Our Service',
        body: [
          'You agree to use Star Makers Distribution Limited only for lawful purposes and in a way that does not infringe upon the rights of others or inhibit their use and enjoyment of the service. Prohibited activities include, but are not limited to, violating any applicable laws or regulations, distributing spam, or attempting to interfere with the proper functioning of the service.',
        ],
      },
      {
        heading: 'Eligibility',
        body: [
          'You represent and warrant that (i) You are at least 18 years of age and have full authority to enter and fully perform your obligations under these Terms, (ii) You have obtained all necessary third-party consents, licenses and permissions necessary to do so and (iii) You will comply with all applicable laws, rules and regulations.',
        ],
      },
      {
        heading: 'Account Creation',
        body: [
          'Some features of our service may require you to create an account. You are responsible for maintaining the confidentiality of your account information, and you agree to accept responsibility for all activities that occur under your account.',
        ],
      },
      {
        heading: 'Intellectual Property',
        body: [
          'Ownership: Users retain ownership of the music they upload. By using our services, users grant us an EXCLUSIVE license to distribute and promote their music. You grant us a worldwide, irrevocable, royalty-free license to use, reproduce, adapt, publish, translate and distribute your user content in any existing or future media. You also grant us the right to sub-license these rights, and the right to bring an action for infringement of these rights.',
          'Copyright Compliance: Users must ensure that the content they upload complies with copyright laws. We reserve the right to remove infringing content.',
        ],
      },
      {
        heading: 'Trademark',
        body: [
          'The use and registration of Star Makers Distribution Limited is exclusively reserved for our organization. You may not register nor use a company name, statutory name, tradename, domain name or other name, indication or description, of which Star Makers Distribution name or any name similar thereto or any name which consists of a part of the Star Makers Distribution name forms part, nor shall it include any other registered trademark owned by Star Makers Distribution.',
        ],
      },
      {
        heading: 'Privacy Policy and Cookies',
        body: [
          'Personal information provided or collected through or in connection with this website shall only be used in accordance with our Privacy Policy, and these Terms of Use are subject to the Privacy Policy as posted on this website.',
        ],
      },
      {
        heading: 'Content Guidelines',
        body: [
          'Acceptable Content: Users must comply with our content guidelines, prohibiting explicit content (if explicit, kindly indicate that it is explicit when creating your release), copyrighted material without proper authorization, or any content violating applicable laws.',
          'Monitoring and Removal: We reserve the right to monitor and remove content that violates our content guidelines.',
        ],
      },
      {
        heading: 'Limitations of Liability',
        body: [
          'Star Makers disclaim liability for any interruptions, data loss, or damages arising from your use of our services. Neither we, nor our affiliates, partners, licensors and suppliers shall have any liability for interruption or omissions in internet, network or hosting services and we do not warrant that the website or the services which make this website available or electronic communications sent by us are free from viruses or any other harmful elements.',
          'In no event shall Star Makers or any of its affiliates, partners, licensors or suppliers be liable for any direct, indirect, consequential, punitive, special or incidental or other damages resulting from, arising out of or in connection with the access, use of, or inability to access or use this website, the content, even if Star Makers has been advised of the possibility of such damages except to the extent such damages arise directly and solely from willful misconduct or gross negligence on our part.',
        ],
      },
      {
        heading: 'Indemnification',
        body: [
          'Users agree to indemnify and hold Star Makers Distribution harmless from any claims, losses, or damages resulting from their use of our services. You agree to defend, indemnify and hold Star Makers Distribution, and its affiliates, officers, directors, employees and agents harmless from any claim or demand, including reasonable attorneys fees, made by any third party due to or arising out of your use of the service, your violation of these Terms, or your violation of any rights of another.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookie Policy',
    intro:
      'To optimize your overall experience on our platform, we utilize technologies such as cookies to store and access device information. Your consent to these technologies empowers us to process data, including browsing behavior and unique identifiers, facilitating personalized features and functionalities tailored to your preferences.',
    sections: [
      {
        heading: 'Consent and Withdrawal',
        body: [
          'It is crucial to note that the withdrawal of consent may have a substantial impact, limiting access to personalized features, hindering seamless navigation, and compromising the full functionality of our platform. We respect your choices regarding data processing, and any information processed is done in accordance with our privacy policy.',
          'We encourage you to review our privacy policy for a comprehensive understanding of how your information contributes to a more personalized and efficient user experience. Your consent is integral to our commitment to providing a user-friendly and tailored platform.',
        ],
      },
      {
        heading: 'Types of Cookies',
        body: [
          'Functional (always active): The technical storage or access is strictly necessary for the legitimate purpose of enabling the use of a specific service explicitly requested by the subscriber or user, or for the sole purpose of carrying out the transmission of a communication over an electronic communications network.',
          'Preferences: The technical storage or access is necessary for the legitimate purpose of storing preferences that are not requested by the subscriber or user.',
          'Statistics: The technical storage or access that is used exclusively for statistical purposes. Without a subpoena, voluntary compliance on the part of your Internet Service Provider, or additional records from a third party, information stored or retrieved for this purpose alone cannot usually be used to identify you.',
          'Marketing: The technical storage or access is required to create user profiles to send advertising, or to track the user on a website or across several websites for similar marketing purposes.',
        ],
      },
    ],
  },
  {
    id: 'copyright',
    title: 'Copyright Policy',
    intro: 'Updated on 7th October, 2024. We take claims of copyright infringement seriously. We respect intellectual property rights and expect users to do the same. This policy, in conjunction with Star Makers Terms, outlines key aspects of copyright protection.',
    sections: [
      {
        heading: '1. Notice of Copyright Infringement',
        body: [
          'We adhere to DMCA procedures for copyright infringement claims. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we will respond expeditiously to claims of copyright infringement committed using our Platform if such claims are reported to our Designated Copyright Agent identified below.',
          'A DMCA Notice must include: identification of the copyrighted work claimed to have been infringed; identification of the material or link claimed to be infringing (including the URL); adequate contact information (name, company affiliation, mailing address, telephone, email); the good-faith belief statement; the accuracy and authorization statement under penalty of perjury; and your full legal name and electronic or physical signature.',
          'Report alleged infringements to our Designated Copyright Agent at legal@starmakersdistro.com. If you fail to comply with all of the requirements of Section 512(c)(3) of the DMCA, your DMCA Notice may not be effective.',
          'We strictly enforce a policy of terminating the accounts of, or banning, recurring infringers—defined as any user who has made two or more postings that we have removed or disabled access to pursuant to notices of infringement.',
        ],
      },
      {
        heading: '2. Counter Notification Procedure',
        body: [
          'If your account or material has been challenged, disabled, or terminated due to a copyright infringement claim, you may submit a counter notification to dispute the claim and request reinstatement.',
          'A Counter Notice must include: identification of the challenged material; your contact information; the good-faith belief statement that the material was removed due to mistake or misidentification; consent to the jurisdiction of the Federal District Court; and the statement under penalty of perjury. Provide your full legal name and electronic or physical signature.',
          'Submit the Counter Notice to legal@starmakersdistro.com. Upon receipt of a valid Counter Notice, we will provide a copy to the original complainant and inform them that the removed material may be reinstated after a specified waiting period, unless the complainant files legal action.',
        ],
      },
      {
        heading: '3. Audio and Audio-Visual Licensing and Usage',
        body: [
          'Users must obtain proper licensing for audio and audio-visual content. Unauthorized distribution of copyrighted materials is prohibited. Report unauthorized use following the procedures outlined in Section 1.',
        ],
      },
      {
        heading: '4. Reporting Unauthorized Material Use',
        body: [
          'Users should promptly report any unauthorized use of materials through our platform using the DMCA Notice of Alleged Infringement.',
        ],
      },
      {
        heading: '5. Obligations for Users',
        body: [
          'Users are responsible for ensuring that the materials they upload comply with copyright laws. Violations may result in content removal and account termination.',
        ],
      },
      {
        heading: '6. Fair Use and Creative Commons',
        body: [
          'Users are encouraged to respect fair use and Creative Commons licensing where applicable, and to ensure their use of third-party material falls within permitted boundaries.',
        ],
      },
    ],
  },
  {
    id: 'anti-fraud',
    title: 'Anti-Fraud Policy',
    intro:
      'Star Makers Distribution Ltd Anti-Fraud Policy. This policy sets a course of action for the Account Holders of our platform and services, and defines the actions taken and consequences of fraudulent behaviour.',
    sections: [
      {
        heading: 'Acknowledgement',
        body: [
          'By using our website, you acknowledge that you have read, understand and accept the legal provisions in these terms and conditions. All materials on this website are protected by copyright and other laws and are the property of Star Makers Distribution Limited. You may not copy, reproduce, distribute, publish, display, modify or share any content on this site to a third party.',
          'For the purpose of this Policy, the "User" is the person or legal entity that has entered into a contractual relationship with us, accepting the Terms of Use and providing content that will be made available on Digital Streaming Platforms (DSPs). "We" or "Us" are the providers of the service, Star Makers Distribution Limited.',
        ],
      },
      {
        heading: 'Definition of Terms',
        body: [
          'DSP: Digital Streaming Platform (such as Spotify, Apple Music, Tidal, QQ or Netease, etc.) or any other channel connected to us by a contractual relationship, including Content ID providers.',
          'Fraud: Any activity contrary to the Law, the DSP Policies and/or our own Policies, including: (1) unauthorized exploitation of material protected by Copyright; (2) infringement of any law that regulates the ownership of legal right holders; (3) use of misleading artist, band or label names or artwork creating confusion (Musical Spam and Misleading Content); (4) use of automated digital bots or other means to "click" on payment-generating links pretending to be consumers (Click Fraud); (5) upload of distorted music, silenced songs, or other deceptive features to generate revenues; (6) use of manual or automated resources, bots or other means to stream and monetize DSP content in violation of DSP terms; (7) unlawful monetization of content through MDFS.',
          'MDFS: Monetization through Digital Fingerprinting Systems (e.g., YouTube Content ID, Facebook Rights Manager).',
          'Royalties: Economic income/revenue that corresponds to the original rightsholder(s). "Legitimate royalties" result from actual and rightful exploitation; "illegitimate royalties" result from fraudulent exploitation or activity generating illicit income.',
        ],
      },
      {
        heading: 'Fraud Detection',
        body: [
          'Every release must pass our Quality Check process, designed to identify the use of fraudulent metadata. Release data is crosschecked against existing artist profiles, Account Holder information, social media and other internet footprints to detect possible irregular activity. All sound files and artwork are matched against several databases to avoid multiple uploads of the same content, uploads of "white noise", "empty songs", "copyrighted materials" and any unauthorized activity.',
        ],
      },
      {
        heading: 'Fraud Repercussions',
        body: [
          'Where a User is deemed to be breaching the Terms of Use, we reserve the right to disable such User account and/or terminate the contractual relationship.',
          'Any amount due to a User from any DSP derived from fraudulent or unauthorized use of the service may be recouped by withholding such amounts from future payments due to the User.',
          'To the extent that fraudulent and/or infringing activities are caused by a User actions, the User may be held responsible for any costs incurred by us or our providers (including legal fees and expenses). These costs may be deducted from future payments due to the User.',
        ],
      },
      {
        heading: 'Strike Policy',
        body: [
          'Once possible fraudulent content or Accounts are detected, a strike will be applied and the User Account may be blocked, divided into 4 severity tiers:',
          'Tier 1 — Critical issues related to a User Account: fake or deliberately incomplete profile information or unauthorized content; repeated, inconsistent IP activity versus declared country of origin; falsified or deceptive documents; signs of deliberately avoiding identity validation; or an account generating royalties without detailed profile information.',
          'Tier 2 — Click Fraud, Misleading, Musical Spam and/or Artificial Streams: accounts containing releases from unknown artists generating abnormal streams, or use of bots/manual means to artificially inflate streams or monetization.',
          'Tier 3 — Issues related to Copyright, Intellectual Property or Trademark.',
          'Tier 4 — Issues related to Abusive Usage of MDFS (Monetization through Digital Fingerprinting Systems).',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    intro:
      'Welcome to Star Makers Distribution (the "Site"). We understand that privacy online is important to users of our Site, especially when conducting business. This statement governs our privacy policies with respect to Visitors who visit without transacting business and Authorized Customers who register to transact business and make use of the various services offered.',
    sections: [
      {
        heading: 'Personally Identifiable Information',
        body: [
          'Personally Identifiable Information refers to any information that identifies or can be used to identify, contact, or locate the person to whom such information pertains, including name, address, phone number, fax number, email address, financial profiles, social security number, and credit card information. It does not include information collected anonymously or demographic information not connected to an identified individual.',
        ],
      },
      {
        heading: 'What Information Is Collected',
        body: [
          'We may collect basic user profile information from all of our Visitors. We collect additional information from Authorized Customers: the names, addresses, phone numbers and email addresses of Authorized Customers, the nature and size of the business, and the nature and size of the advertising inventory that the Authorized Customer intends to purchase or sell.',
        ],
      },
      {
        heading: 'Who Is Collecting the Information',
        body: [
          'In addition to our direct collection of information, our third party service vendors (such as credit card companies, clearinghouses and banks) who may provide such services as credit, insurance, and escrow services may collect this information from our Visitors and Authorized Customers. We do not control how these third parties use such information, but we do ask them to disclose how they use personal information provided to them.',
        ],
      },
      {
        heading: 'How the Site Uses the Information',
        body: [
          'We use Personally Identifiable Information to customize the Site, to make appropriate service offerings, and to fulfill buying and selling requests on the Site. We may email Visitors and Authorized Customers about research or purchase and selling opportunities or information related to the subject matter of the Site. We may also use the information to contact Visitors and Authorized Customers in response to specific inquiries, or to provide requested information.',
        ],
      },
      {
        heading: 'With Whom the Information May Be Shared',
        body: [
          'Personally Identifiable Information about Authorized Customers may be shared with other Authorized Customers who wish to evaluate potential transactions. We may share aggregated information about our Visitors, including demographics, with our affiliated agencies and third party vendors. We also offer the opportunity to opt out of receiving information or being contacted by us or by any agency acting on our behalf.',
        ],
      },
      {
        heading: 'How Information Is Stored',
        body: [
          'Personally Identifiable Information collected by the Site is securely stored and is not accessible to third parties or employees except for use as indicated above.',
        ],
      },
      {
        heading: 'Cookies and Login Information',
        body: [
          'Cookies are used for a variety of reasons. We use Cookies to obtain information about the preferences of our Visitors and the services they select, and for security purposes to protect our Authorized Customers. For example, if an Authorized Customer is logged on and the site is unused for more than 10 minutes, we will automatically log them off.',
          'We use login information, including IP addresses, ISPs, and browser types, to analyze trends, administer the Site, track a user movement and use, and gather broad demographic information.',
        ],
      },
      {
        heading: 'Partner and Service Provider Access',
        body: [
          'We enter into partnerships and affiliations with a number of vendors. Such vendors may have access to certain Personally Identifiable Information on a need-to-know basis for evaluating Authorized Customers for service eligibility. Our privacy policy does not cover their collection or use of this information.',
          'We will disclose Personally Identifiable Information in order to comply with a court order or subpoena or a request from a law enforcement agency. We will also disclose information when reasonably necessary to protect the safety of our Visitors and Authorized Customers.',
        ],
      },
      {
        heading: 'Security',
        body: [
          'All of our employees are familiar with our security policy and practices. Personally Identifiable Information is only accessible to a limited number of qualified employees who are given a password in order to gain access. We audit our security systems and processes on a regular basis. Sensitive information, such as credit card numbers or social security numbers, is protected by encryption protocols. While we take commercially reasonable measures to maintain a secure site, electronic communications and databases are subject to errors, tampering and break-ins, and we cannot guarantee that such events will not take place.',
        ],
      },
      {
        heading: 'Correcting and Deleting Information',
        body: [
          'Visitors and Authorized Customers may contact us to update Personally Identifiable Information about them or to correct any inaccuracies. We provide a mechanism to delete or deactivate Personally Identifiable Information from the Site database; however, because of backups and records of deletions, it may be impossible to delete a Visitor entry without retaining some residual information.',
        ],
      },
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

        <div className="mt-14 space-y-20">
          {policies.map((p) => (
            <section key={p.id} id={p.id} className="scroll-mt-24">
              <h2 className="text-3xl font-black uppercase tracking-tight md:text-5xl">
                <span className="text-[#FFD400]">— </span>{p.title}
              </h2>
              {p.intro && <p className="mt-5 text-lg leading-relaxed text-white/80">{p.intro}</p>}
              <div className="mt-8 space-y-9">
                {p.sections.map((s, i) => (
                  <div key={i}>
                    <h3 className="text-xl font-black uppercase tracking-tight text-[#FFD400]">{s.heading}</h3>
                    <div className="mt-3 space-y-3">
                      {s.body.map((para, j) => (
                        <p key={j} className="text-base leading-relaxed text-[#A1A1A1]">{para}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}