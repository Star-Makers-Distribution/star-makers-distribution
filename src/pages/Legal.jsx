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
          'You represent that you have read and understood our privacy policy. We may disclose information about you to third parties in good faith where we believe that such disclosure is reasonably necessary to (i) take action regarding suspected illegal activities; (ii) enforce or apply our Terms or any of our Policies; (iii) comply with legal process or other government inquiry, such as a search warrant, subpoena, statute, judicial proceeding or other legal process served on us; or (iv) protect our rights, reputation, and property or that of our users, affiliates or the public to the extent applicable to your use of our service are incorporated by reference into our Terms.',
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
          'Star Makers Distribution Limited is a registered Trademark. The use and registration of Star Makers Distribution Limited is exclusively reserved for our organization. You may not register nor use a company name, statutory name, tradename, domain name or other name, indication or description, of which Star Makers Distribution name or any name similar thereto or any name which consists of a part of the Star Makers Distribution name forms part, nor shall it include any other registered trademark owned by Star Makers Distribution.',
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
          'Including without limitation damages due to: (i) the use of or the inability to use our website; (ii) statements or conduct of any third party on our website; (iii) unauthorized access to or alteration of transmissions or data, malicious or criminal behavior, or false or fraudulent transactions, content or information you may download, use, modify or distribute; and (iv) any other matter relating to the services offered through this site.',
        ],
      },
      {
        heading: 'Indemnification',
        body: [
          'Users agree to indemnify and hold Star Makers Distribution harmless from any claims, losses, or damages resulting from their use of our services. This includes but may not be limited to the following:',
          'You agree to defend, indemnify and hold Star Makers Distribution, and its affiliates, officers, directors, agents, employees, contractors and representatives harmless from any claim or demand, including reasonable attorneys fees, made by any third party due to or arising out of your access to or use of our website, or any claim or allegation that your works infringe the intellectual property or other rights of a third party. Upon receipt of a claim that any work infringes a third party rights, we reserve the right to suspend distribution of such work and forwarding of any sales data or payments received from retailers, pending resolution of the claim. We reserve the right to select counsel of our choice for the defense of any claim covered by this paragraph. You shall advance defense costs as necessary to fund the defense of any claims. You agree to cooperate in the defense of any such claim.',
          'You agree that any reasonable attorneys fees that Star Makers Distribution may incur communicating with you or your legal representation regarding notices sent by retailers for infringement, abusive or artificial streaming behavior of your works will be deducted from Revenue earned from your works.',
        ],
      },
      {
        heading: 'Restrictions on Use',
        body: [
          'You may not use this Website to publish, post, distribute or disseminate any information or content that: you do not have a legal right to publish or transmit (such as trade secret or other proprietary information, inside information, information subject to a confidentiality agreement or personal information about a third party); that infringes any copyright, trademark, patent, trade secret, or other proprietary right of a third party; is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, libelous, invasive of another privacy, hateful, or racially, ethnically or otherwise objectionable; contains software viruses or any other computer code, files or programs designed to interrupt, destroy or limit the functionality of any computer software, hardware or telecommunications equipment; or violates any applicable laws or regulations.',
          'You may not falsely identify yourself as any other person or entity to Star Makers Distribution or otherwise misrepresent your affiliation with a person or entity, impersonate another user, forge headers or otherwise manipulate identifiers (including URLs) or disguise the source or origin of any information. Upon our request, you will provide proof, such as a copy of a driver license, passport, state identification card or other document acceptable to us to verify your identity.',
          'You may not publish, post, distribute or disseminate any unsolicited or unauthorized advertising, promotional materials, spam, unwelcome e-mail, or any other form of solicitation.',
          'You may not collect or store personal data about other users of this Website.',
          'You shall not, and shall not authorize or encourage any third party to access your works through any automated, deceptive, fraudulent or other invalid means, including but not limited to purchasing "guaranteed plays" from any promotional service, using fake listener accounts, repeated manual clicks, the use of robots or other automated query tools and/or computer generated search requests, and/or the fraudulent use of other search engine optimization services and/or software. We reserve the right to investigate any activity that may violate these Terms and you shall cooperate with us in any investigation of suspected violative activities and reimburse Star Makers Distribution attorney fees incurred in such investigation.',
        ],
      },
      {
        heading: 'Representations and Warranties',
        body: [
          'You represent and warrant that you own or have the worldwide rights to enter into this Agreement in connection with the works, including that you have the necessary and full authority to act on behalf of all owners of any right, title or interest in and to the works.',
          'You represent and warrant that the licenses and authorizations that you are granting pursuant to this Agreement do not infringe or violate any third party intellectual property or other rights.',
          'You agree that you will obtain and pay for all clearances and licenses that may be required for the authorizations or licenses you grant in this Agreement, including, without limitation, royalties or other amounts due to third parties, such as other performers, authors or co-authors, owners or co-owners, artists or producers, license fees, wages and consulting fees.',
          'You agree to cooperate and provide Star Makers Distribution with documents such as clearances and licensing agreements or other requested information which shows your ownership or rights to the works, and Star Makers Distribution reserves the right to suspend, terminate or block the sale of the works and withhold royalties received from the sale of the works until such information is provided.',
        ],
      },
      {
        heading: 'Disclaimer',
        body: [
          'Star Makers Distribution provides this website on an "as is" basis. We make no representation or warranty that: (a) This website is appropriate or available for use in all locations; (b) Access to or use of this website will be uninterrupted, timely, secure, or error-free; (c) This website is free of all viruses and other items of a destructive nature; (d) This website is free from all errors or technical inaccuracies, or that any errors on the website will be corrected; (e) This website or its content is merchantable or fit for any intended purpose (Star Makers specifically excludes any warranty of merchantability or fitness for a particular purpose); (f) This website will remain unchanged, or it will always retain its current functionality.',
          'You assume all risk for any damage to your computer system or loss of data that results from your use or access of this website, including any damages resulting from viruses and other items of a destructive nature.',
        ],
      },
      {
        heading: 'Third Party',
        body: [
          'We make no representations whatsoever about any other internet site that you may access through ours. When you access a non-Star Makers Distribution web site, you acknowledge that it is independent from Star Makers Distribution and that we have no control over the content on that site. In addition, a link to a non-Star Makers Distribution site does not mean that we endorse or accept any responsibility for the content, or the use, of that site. You must take appropriate precautions to ensure that whatever you select for your use is free of items such as viruses, worms, Trojan horses and other items of a destructive nature.',
        ],
      },
      {
        heading: 'Miscellaneous',
        body: [
          'If any provision of these Terms of Use is held to be invalid or unenforceable, then the invalid or unenforceable provision will be replaced by a valid, enforceable provision that most closely matches the intent of the original provision and the remaining provisions shall be enforced.',
          'No failure on our part to enforce any part of these Terms of Use shall constitute a waiver of any of Star Makers rights under these Terms of Use, and only a specific, written waiver signed by an authorized representative of Star Makers shall have any legal effect whatsoever.',
        ],
      },
      {
        heading: 'Governing Law and Dispute Resolution',
        body: [
          'This Agreement shall be construed and performed in all respects in accordance with and shall be governed by the provisions of the World Intellectual Property Organization Copyright Treaty of 1996 and the Copyright Act of 2022; the parties irrevocably submit to the exclusive jurisdiction of the courts. In the event of a dispute between the Parties arising out of this deed, they undertake to attempt to settle the dispute by engaging in good faith with the other in a process of mediation before commencing arbitration or litigation.',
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
          'Functional (always active): The technical storage or access is strictly necessary for the legitimate purpose of enabling the use of a specific service explicitly requested by the subscriber or user, or for the sole purpose of carrying out the transmission of a communication via an electronic communications network.',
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
          'We adhere to DMCA procedures for copyright infringement claims. Procedures for receiving written notification of claimed copyright infringement and for processing such claims in accordance with applicable law have been implemented. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we will respond expeditiously to claims of copyright infringement committed using our Platform if such claims are reported to our Designated Copyright Agent identified below.',
          'Where you are a copyright owner, authorised to act on behalf of a copyright owner, or authorised to act under any exclusive right under copyright, please report any alleged copyright infringements taking place on or through our Platforms by completing the following DMCA Notice of Alleged Infringement and delivering the Notice to us.',
          'The written notice (the DMCA Notice) must include substantially the following: (i) Identify the copyrighted work that you claim has been infringed, or, if multiple copyrighted works are covered by this Notice, you may provide a representative list of the copyrighted works that you claim have been infringed; (ii) Identify the material or link you claim is infringing, including at minimum, if applicable, the URL or the link shown on our Platform or the location where such material may be found in sufficiently precise manner to allow us to locate that material; (iii) Provide adequate information by which we can contact you including your name, company affiliation (if applicable), mailing address, telephone number, and email address.',
          'Include both of the following statements in the body of the Notice: "I hereby state that I have a good faith belief that the disputed use of the copyrighted material is not authorised by the copyright owner, its agent, or the law (e.g., as a fair use)." and "I hereby state that the information in this Notice is accurate and, under penalty of perjury, that I am the owner, or authorised to act on behalf of the owner, of the copyright or of an exclusive right under the copyright that is allegedly infringed."',
          'Provide your full legal name and your electronic or physical signature. Report alleged infringements using the provided DMCA Notice of Alleged Infringement to our Designated Copyright Agent at legal@starmakersdistro.com. If you fail to comply with all of the requirements of Section 512(c)(3) of the DMCA, your DMCA Notice may not be effective.',
          'If, following receipt of a valid DMCA Notice of Alleged Infringement, we take actions to remove or disable access to the challenged material, we commit to taking reasonable steps to promptly notify the user who originally posted such challenged material on our platform about the removal or disabled access. According to Section 512(f) of the DMCA, knowingly materially misrepresenting that material or activity is infringing, or that the material or activity was removed or disabled by mistake, may result in liability.',
          'We strictly enforce a policy of terminating the accounts of, or banning, recurring infringers. A recurring infringer is defined as any user who has made two or more postings that we have removed or disabled access to pursuant to notices of infringement under these DMCA notice and takedown procedures.',
        ],
      },
      {
        heading: '2. Counter Notification Procedure',
        body: [
          'If your account or material has been challenged, disabled, or terminated due to a copyright infringement claim, you have the option to submit a counter notification. This process allows you to dispute the claim and request the reinstatement of your content or account.',
          'The counter notification, hereafter referred to as the Counter Notice, must include the following: (i) Identify the challenged material, specify the material or link that has been challenged or removed; (ii) Provide your contact information including your full legal name, company affiliation (if applicable), mailing address, telephone number, and email address.',
          'Include the following statements in the body of the Counter Notice: "I hereby state that I have a good faith belief that the challenged material was removed or disabled as a result of a mistake or misidentification." — "I hereby consent to the jurisdiction of the Federal District Court for the judicial district in which I reside (or if you reside outside the United States for any judicial district in which the platform may be found) and I will accept service of process from the person who provided the DMCA Notice or an agent of such person." — "I hereby state under penalty of perjury that I have a good faith belief that the material was removed or disabled as a result of a mistake or misidentification of the material to be removed or disabled." — "I understand that, pursuant to Section 512(f) of the DMCA, I may be liable for damages (including costs and attorneys fees) if I knowingly materially misrepresent that the challenged material was removed or disabled by mistake or misidentification."',
          'Provide your full legal name and your electronic or physical signature. Submit the Counter Notice via email to our Designated Copyright Agent at legal@starmakersdistro.com. Upon receipt of a valid Counter Notice, we will provide a copy to the original complainant and inform them that the removed material may be reinstated after a specified waiting period, unless the complainant files legal action against you.',
          'If you fail to comply with all the requirements of the DMCA, your Counter Notice may not be effective, and we reserve the right to keep the challenged material disabled.',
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
          'Users are encouraged to respect fair use and Creative Commons licenses when applicable, ensuring proper attribution and compliance with license terms.',
        ],
      },
      {
        heading: '7. Repeat Infringers',
        body: [
          'It is our policy, in appropriate circumstances, to disable and/or terminate the accounts of users who are repeat infringers. A repeat infringer includes any user who has been subject to multiple notices of copyright infringement and whose content has been removed or access disabled.',
          'We take this measure to ensure the integrity of our platform and to comply with copyright laws. If a user account is disabled or terminated due to repeated infringements, they will be notified accordingly. Users are urged to familiarize themselves with copyright laws and our policies to avoid becoming repeat infringers.',
        ],
      },
      {
        heading: '8. Disclaimer',
        body: [
          'We are not liable for user actions, and users are solely responsible for ensuring they have the proper rights to distribute uploaded materials.',
        ],
      },
    ],
  },
  {
    id: 'anti-fraud',
    title: 'Anti-Fraud Policy',
    intro: 'Star Makers Distribution Ltd Anti-Fraud Policy. This Anti-Fraud Policy sets a course of action for the Account Holders of our platform and services, and defines the actions taken and consequences of fraudulent behaviour.',
    sections: [
      {
        heading: 'Acknowledgement',
        body: [
          'By using our website, you acknowledge that you have read, understand and accept the legal provisions in these terms and conditions (Terms). All materials on this website are protected by copyright and other laws and are the property of Star Makers Distribution Limited. You may not copy, reproduce, distribute, publish, display, modify or share any content on this site to a third party.',
          'For the purpose of this Policy, the "User" will be the person or legal entity that has entered into a contractual relationship with us, accepting the Terms of Use and providing content that will be made available on Digital Streaming Platforms (DSPs). "We" or "Us" are the providers of the service, Star Makers Distribution Limited.',
        ],
      },
      {
        heading: 'Purpose of this Policy',
        body: [
          'Specifically, the purpose of this Policy is to provide: a clear definition of what we mean by "Fraud"; a definitive statement to take the distance of fraudulent activity in all its forms; a summary to the User responsibilities in avoiding fraudulent activities; guidance to all parties involved as to action which should be taken when we, the Distributor or any other third party suspect any fraudulent activity; clear guidance as to responsibilities for conducting investigations into fraud-related activities; and protection to right holders in circumstances where they may be victimized as a consequence of fraudulent activities.',
        ],
      },
      {
        heading: 'Definition of Terms',
        body: [
          'Account Holder: The person or legal entity that has entered into a contractual relationship with us for the use of the distribution platform, accepting the Terms of Use and providing content that will be made available to DSPs. The Account Holder is responsible for all content provided by any content creator that they represent and whose content is distributed under the respective account of the Account Holder.',
          'We / Us: The providers of the service of Music Distribution (Star Makers Distribution).',
          'DSP: Digital Streaming Platform (such as Spotify, Apple Music, Tidal, QQ or Netease, etc.) or any other channel connected to us by a contractual relationship, including also Content ID providers.',
          'Fraud: Any activity contrary to the Law, the DSP Policies and/or our own Policies. We categorize the following activities as fraud: (1) The unauthorized exploitation of material protected by Copyright (Copyright Infringement); (2) The infringement of any Law that regulates the ownership of legal right holders; (3) The use of (misleading) artist, band or label names or artwork which may create confusion or false expectations related to content which is served to consumers by DSP (i.e., Musical Spam and Misleading Content); (4) The use of automated digital bots or other means to "click" on payment-generating links pretending to be consumers (i.e., Click Fraud), producing unnatural and fraudulent incomes; (5) The upload of distorted music, silenced songs, or with any other deceptive features, also to generate revenues and other unauthorized activities which are in breach with the Terms of Use and/or the agreements we have with DSP; (6) The use of manual or automated resources, bots or any other means with the intention to stream and monetize DSP content in violation with DSP terms and conditions; (7) The use of manual or automated resources, bots or any other means to unlawfully monetise content through MDFS.',
          'MDFS: Monetization through Digital Fingerprinting Systems (i.e. YouTube Content ID, Facebook Rights Manager, among others).',
          'Royalties: Economic income/revenue that corresponds to the original(s) rightsholder(s). We differentiate between "legitimate royalties" which are the result of an actual and rightful exploitation of any content, and "illegitimate royalties" which are the result of any fraudulent exploitation or activity that generates illicit and unrightful income.',
        ],
      },
      {
        heading: 'Fraud Detection',
        body: [
          'Every release will need to pass our Quality Check process which is designed to identify the use of fraudulent metadata. Release data is crosschecked against existing artist profiles, Account Holder information, social media and other internet footprints to detect possible irregular activity. All sound files and artwork are matched against several databases to avoid multiple uploads of the same content, uploads of "white noise", "empty songs", "copyrighted materials" and, in general, any unauthorized activity.',
        ],
      },
      {
        heading: 'Fraud Repercussions',
        body: [
          'Where a User is deemed breaching the Terms of Use, we reserve the right to disable such User account and/or terminate the contractual relationship.',
          'Any amount due to a User from any DSP derived from any fraudulent or unauthorized use of the service may be recouped by withholding such amounts from future payments due to such User.',
          'To the extent that fraudulent and/or infringing activities are determined to be caused by a User actions, the User may be held responsible for any costs incurred by us or our providers (including legal fees and expenses) in connection therewith. These costs, in addition to other remedies, may be deducted by us from any future payments due to such User.',
        ],
      },
      {
        heading: 'Strike Policy — Severity Tiers',
        body: [
          'Once possible fraudulent contents or Accounts are detected, a strike will be applied and the User Account may be blocked in the following cases, divided into 4 severity tiers: Tier 1 — Critical issues related to a User Account; Tier 2 — Issues related to Click Fraud, Misleading, Musical Spam and/or Artificial Streams; Tier 3 — Issues related to Copyright, Intellectual Property or Trademark; and Tier 4 — Issues related to Abusive Usage of MDFS.',
          'Tier 1 — Critical issues related to a User Account: (1) A User Account profile contains fake or deliberately incomplete information or unauthorized content and/or information that belongs to a third party; (2) Repeated, inconsistent IP activity versus declared country or address of origin on any given user Account; (3) Users, when required to present documents of any kind, send falsifications and/or deceptive, suspicious documents; (4) Any other signs that any User is deliberately trying to avoid a correct identification or validation of identity or address; or (5) Any User account generating royalties without having any detailed profile information in the "My account" page.',
          'Tier 2 — Click Fraud, Misleading, Musical Spam and/or Artificial Streams: (1) An Account contains releases from unknown artists which are generating a considerable number of streams (Click Fraud) or views and subsequently revenues in a short period of time without a minimum, credible fanbase to support it; (2) Any sudden, suspicious uplift in sales without corresponding numbers in profile views or social media activity to support it; (3) Any signs of intention to take advantage of well known artists names, song titles or other copyrighted audiovisual content to attract consumers to click (Misleading); or (4) Hiring a Streaming/Followers Growth Service in order to generate artificial, unnatural revenue and popularity.',
          'Tier 3 — Copyright, Intellectual Property or Trademark: (1) Whenever an impersonation of any artiste, recording company, unauthorized use of trademarks, distinctive signs, song or album titles, etc., is confirmed; (2) A release contains copyrighted material from a Rightsholder who did not grant publishing permission to the User; (3) We received a content infringement notification from a DSP and/or any third party, with the intention of taking advantage of such content popularity, in order to generate higher income.',
          'Tier 4 — Abusive Usage of MDFS: (1) Artificial Streams/Plays applied to abusive usage of MDFS cases (i.e. the use of bots to generate false plays of a monetized content); or (2) Any sudden, suspicious uplift in sales related to MDFS, without proper historical consistency or plausible reason.',
        ],
      },
      {
        heading: 'Strike Consequences',
        body: [
          'Where a Tier 1, Tier 2, Tier 3 and/or Tier 4 issue is detected in a User Account, a strike is applied to the Account and additional actions from the User may be required, such as: completing the information details in their "My Account" page; sending us a copy of an identification document (passport or national ID); and in most cases we also request artiste profiles, website URLs, social media profiles, as well as any information from the artiste in order to contrast this with the sales data.',
          'Where a strike is applied and the User deliberately ignores our notice, refuses or cannot provide the requested information within 5 working days (counting from the day the notice is sent), the infringing or unauthorized activity is confirmed, and a Strike will be applied to the User Account with the following consequences:',
          'Strike 1: User is informed; takedown of questioned content; warning of royalty payment delay on 2nd strike and block on 3rd strike.',
          'Strike 2: User is informed; takedown of questioned content; royalty payment delay — any Royalty outpayment request will be processed with a delay of 3 months counting from the moment an outpayment is requested; warning that the account will be blocked and royalties will be kept in escrow if a 3rd strike is applied.',
          'Strike 3: User is informed; user account is blocked; the entire User catalog will be taken down; legitimate royalties will be kept in escrow for a minimum of 24 months, and up to 5 years, in accordance with DSPs policies and the Spanish Civil Law; illegitimate royalties will be returned to DSP.',
        ],
      },
      {
        heading: 'Blocked Account Policy',
        body: [
          'Where a User repeatedly violates our Terms of Use, this Anti-Fraud Policy and/or the agreements we have with DSP, we can proceed to disable or block the User Account. This will have the following implications: we may discontinue the contractual relationship with the User; the entire User catalog will be taken down; blocked Accounts will not be able to access the platform and, therefore, enjoy our services; and legitimate royalties are kept in escrow for a minimum of 24 months, and up to 5 years, in accordance with DSPs policies and the Spanish Civil Law, or until the dispute between claimant and claimed parties is solved.',
          'In the context of a dispute, the disputing parties shall inform us about the result of the dispute, so we can determine what amounts should be returned to them, including incurred expenses or economic claims, penalties or compensations determined by Law. Once this process is concluded, and the escrow period has passed, any remaining funds will be released to be transferred to the User (if claimed).',
        ],
      },
      {
        heading: 'Unblocking an Account',
        body: [
          'Where a User provides the requested information within 5 working days, and the information can be verified, the account can be unblocked. We may request Users to take the following steps in order to unblock the account: the User information must be fully completed; the User has to send us a copy of an identification document (passport or national ID); in most cases we also request artist profiles, website URLs, Twitter, Facebook, Instagram, etc. profile information from the artist in order to contrast this with the sales data. These profiles must have historical data to support the sales data.',
        ],
      },
      {
        heading: 'Resolving a Strike',
        body: [
          'Once a Strike has been applied, we may request the User to take the following steps in order to release the Strike and reduce the risk of blocking their Account and/or takedown of the uploaded tracks:',
          'Correcting the release metadata: where there is doubt about the ownership of the uploaded tracks, the User must provide proof of this, by sending us a license, contract or ownership certificate.',
          'Acquiring the applicable licenses: where the provided information suffices, the Strike will be resolved. Where the information requirements are not met, the Strike will remain applied and will be added to the existing ones.',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    intro:
      'Welcome to Star Makers Distribution (the "Site"). We understand that privacy online is important to users of our Site, especially when conducting business. This statement governs our privacy policies with respect to those users of the Site ("Visitors") who visit without transacting business and Visitors who register to transact business on the Site and make use of the various services offered by (collectively, "Services") ("Authorized Customers").',
    sections: [
      {
        heading: 'Personally Identifiable Information',
        body: [
          'Personally Identifiable Information refers to any information that identifies or can be used to identify, contact, or locate the person to whom such information pertains, including, but not limited to, name, address, phone number, fax number, email address, financial profiles, social security number, and credit card information. Personally Identifiable Information does not include information that is collected anonymously (that is, without identification of the individual user) or demographic information not connected to an identified individual.',
        ],
      },
      {
        heading: 'What Personally Identifiable Information Is Collected',
        body: [
          'We may collect basic user profile information from all of our Visitors. We collect the following additional information from our Authorized Customers: the names, addresses, phone numbers and email addresses of Authorized Customers, the nature and size of the business, and the nature and size of the advertising inventory that the Authorized Customer intends to purchase or sell.',
        ],
      },
      {
        heading: 'What Organizations Are Collecting the Information',
        body: [
          'In addition to our direct collection of information, our third party service vendors (such as credit card companies, clearinghouses and banks) who may provide such services as credit, insurance, and escrow services may collect this information from our Visitors and Authorized Customers. We do not control how these third parties use such information, but we do ask them to disclose how they use personal information provided to them from Visitors and Authorized Customers. Some of these third parties may be intermediaries that act solely as links in the distribution chain, and do not store, retain, or use the information given to them.',
        ],
      },
      {
        heading: 'How Does the Site Use Personally Identifiable Information',
        body: [
          'We use Personally Identifiable Information to customize the Site, to make appropriate service offerings, and to fulfill buying and selling requests on the Site. We may email Visitors and Authorized Customers about research or purchase and selling opportunities on the Site or information related to the subject matter of the Site. We may also use Personally Identifiable Information to contact Visitors and Authorized Customers in response to specific inquiries, or to provide requested information.',
        ],
      },
      {
        heading: 'With Whom May the Information Be Shared',
        body: [
          'Personally Identifiable Information about Authorized Customers may be shared with other Authorized Customers who wish to evaluate potential transactions with other Authorized Customers. We may share aggregated information about our Visitors, including the demographics of our Visitors and Authorized Customers, with our affiliated agencies and third party vendors. We also offer the opportunity to "opt out" of receiving information or being contacted by us or by any agency acting on our behalf.',
        ],
      },
      {
        heading: 'How Is Personally Identifiable Information Stored',
        body: [
          'Personally Identifiable Information collected by the Site is securely stored and is not accessible to third parties or employees of the Site except for use as indicated above.',
        ],
      },
      {
        heading: 'What Choices Are Available to Visitors',
        body: [
          'Visitors and Authorized Customers may opt out of receiving unsolicited information from or being contacted by us and/or our vendors and affiliated agencies by responding to emails as instructed, or by contacting us.',
        ],
      },
      {
        heading: 'Are Cookies Used on the Site',
        body: [
          'Cookies are used for a variety of reasons. We use Cookies to obtain information about the preferences of our Visitors and the services they select. We also use Cookies for security purposes to protect our Authorized Customers. For example, if an Authorized Customer is logged on and the site is unused for more than 10 minutes, we will automatically log the Authorized Customer off.',
        ],
      },
      {
        heading: 'How Does the Site Use Login Information',
        body: [
          'The Site uses login information, including, but not limited to, IP addresses, ISPs, and browser types, to analyze trends, administer the Site, track a user movement and use, and gather broad demographic information.',
        ],
      },
      {
        heading: 'Partner and Service Provider Access',
        body: [
          'The Site has entered into and will continue to enter into partnerships and other affiliations with a number of vendors. Such vendors may have access to certain Personally Identifiable Information on a need to know basis for evaluating Authorized Customers for service eligibility. Our privacy policy does not cover their collection or use of this information.',
          'Disclosure of Personally Identifiable Information to comply with law: We will disclose Personally Identifiable Information in order to comply with a court order or subpoena or a request from a law enforcement agency to release information. We will also disclose Personally Identifiable Information when reasonably necessary to protect the safety of our Visitors and Authorized Customers.',
        ],
      },
      {
        heading: 'How Does the Site Keep Personally Identifiable Information Secure',
        body: [
          'All of our employees are familiar with our security policy and practices. The Personally Identifiable Information of our Visitors and Authorized Customers is only accessible to a limited number of qualified employees who are given a password in order to gain access to the information. We audit our security systems and processes on a regular basis. Sensitive information, such as credit card numbers or social security numbers, is protected by encryption protocols, in place to protect information sent over the Internet. While we take commercially reasonable measures to maintain a secure site, electronic communications and databases are subject to errors, tampering and break-ins, and we cannot guarantee or warrant that such events will not take place and we will not be liable to Visitors or Authorized Customers for any such occurrences.',
        ],
      },
      {
        heading: 'How Can Visitors Correct Any Inaccuracies',
        body: [
          'Visitors and Authorized Customers may contact us to update Personally Identifiable Information about them or to correct any inaccuracies by emailing us.',
        ],
      },
      {
        heading: 'Can a Visitor Delete or Deactivate Information',
        body: [
          'We provide Visitors and Authorized Customers with a mechanism to delete/deactivate Personally Identifiable Information from the Site database by contacting us. However, because of backups and records of deletions, it may be impossible to delete a Visitor entry without retaining some residual information. An individual who requests to have Personally Identifiable Information deactivated will have this information functionally deleted, and we will not sell, transfer, or use Personally Identifiable Information relating to that individual in any way moving forward.',
        ],
      },
      {
        heading: 'What Happens If the Privacy Policy Changes',
        body: [
          'We will let our Visitors and Authorized Customers know about changes to our privacy policy by posting such changes on the Site. However, if we are changing our privacy policy in a manner that might cause disclosure of Personally Identifiable Information that a Visitor or Authorized Customer has previously requested not to be disclosed, we will contact such Visitor or Authorized Customer to allow them to prevent such disclosure.',
        ],
      },
      {
        heading: 'Links',
        body: [
          'The Site contains links to other web sites. Please note that when you click on one of these links, you are moving to another web site. We encourage you to read the privacy statements of these linked sites as their privacy policies may differ from ours.',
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
        <h1 className="mt-4 text-3xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-4xl">Policies &amp;<br />Legal</h1>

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
              <h2 className="text-2xl font-black uppercase tracking-tight md:text-3xl">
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