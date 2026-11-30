/*
 * Translations.
 *   - Spanish is the source language and lives in index.html (data-i18n="key").
 *   - English lives here, keyed by the same data-i18n values.
 *   - `js` holds strings that only exist in JavaScript (form messages).
 * To change a text: edit the Spanish in index.html and its English counterpart here.
 */
window.PKCN_I18N = {
  en: {
    /* meta / a11y */
    'meta.title': 'Pupkin Cohn | Tax Law Firm',
    'meta.desc': 'Tax law firm in Chile. Tax and legal advisory for companies, investors and business families: planning, compliance and disputes.',
    'meta.locale': 'en_US',
    'skip': 'Skip to content',
    'brand.aria': 'Pupkin Cohn — Go to top',
    'brand.tagline': 'Tax Law Firm',
    'nav.aria': 'Main navigation',
    'menu.aria': 'Open menu',
    'lang.aria': 'Language',

    /* navigation */
    'nav.home': 'Home',
    'nav.firm': 'The firm',
    'nav.areas': 'Practice areas',
    'nav.approach': 'Approach',
    'nav.team': 'Team',
    'nav.contact': 'Contact',

    /* hero */
    'hero.title': 'Tax certainty for the decisions that <em>shape</em> your business.',
    'hero.lead': 'Tax and legal advisory for companies, investors and business families: planning, compliance and disputes — with the precision of a specialist firm and the perspective of a strategic partner.',
    'hero.cta1': 'Book a meeting',
    'hero.cta2': 'View practice areas',
    'hero.h1': 'Pupkin Cohn — Tax Law Firm',
    'hero.aria': 'Featured messages',
    'hero.dots': 'Messages',
    'hero.s2.t': 'Planning that <em>anticipates</em>. Defense that stands behind you.',
    'hero.s2.d': 'We design efficient structures and defend them before the authorities and the courts when needed.',
    'hero.s3.t': 'Local expertise, <em>international reach</em>.',
    'hero.s3.d': 'We advise on investments and cross-border transactions with deep knowledge of Chilean tax rules.',
    'tiles.aria': 'Quick access to practice areas',

    /* home overview */
    'home.kicker': 'Get to know the firm',
    'home.title': 'One firm, one method and one team <em>at your service</em>.',
    'home.intro': 'Explore how we work, what we specialize in and who will be handling your matter.',
    'home.c1.d': 'A firm specialized in tax law, with business judgment and absolute confidentiality.',
    'home.c2.d': 'Six practice areas, from preventive planning to defense before the authorities and the courts.',
    'home.c3.d': 'A clear four-stage method: diagnosis, strategy, implementation and follow-up.',
    'home.c4.d': 'Partners, directors and attorneys handling every matter, with direct and close collaboration.',
    'home.more': 'Learn more',

    /* the firm */
    'firma.kicker': 'The firm',
    'firma.statement': 'We are a law firm specialized in tax law. We turn regulatory complexity into <em>clear decisions</em> for those who lead companies, investments and family wealth.',
    'firma.body': 'We work alongside boards, finance teams and other advisors to anticipate risks, identify opportunities and defend every position before the authorities with technical strength. Every engagement is handled with rigor, business judgment and absolute confidentiality.',
    'firma.c1': 'Specialization in tax law',
    'firma.c2': 'We anticipate risks before they become liabilities',
    'firma.c3': 'Direct access to the professionals handling your matter',
    'firma.cta': 'Let’s discuss your matter',
    'p1.t': 'Technical rigor',
    'p1.d': 'In-depth analysis of the law, case law and administrative doctrine.',
    'p2.t': 'Business perspective',
    'p2.d': 'Solutions that understand the operation, not just the statute.',
    'p3.t': 'Close collaboration',
    'p3.d': 'Direct, clear and timely communication at every stage of the engagement.',
    'p4.t': 'Confidentiality',
    'p4.d': 'Discretion and sound judgment in handling our clients’ information.',

    /* practice areas */
    'areas.kicker': 'Practice areas',
    'areas.title': 'A focused practice, from <em>planning</em> to defense.',
    'areas.intro': 'We support every stage of our clients’ tax life: from the preventive design of a structure to its defense before the authorities and the courts.',

    'a1.t': 'Tax planning',
    'a1.d': 'Efficient, defensible structures for investments, operations and business groups.',
    'a1.i1': 'Structuring of investments, holding companies and investment vehicles',
    'a1.i2': 'Efficiency in cash flows and profit distributions',
    'a1.i3': 'Choice of tax regimes and analysis of alternatives',
    'a1.i4': 'Risk assessment under the general anti-avoidance rule',

    'a2.t': 'Reorganizations and transactions',
    'a2.d': 'Tax and legal effects of mergers, acquisitions and restructurings.',
    'a2.i1': 'Tax and legal due diligence',
    'a2.i2': 'Mergers, spin-offs, conversions and reorganizations',
    'a2.i3': 'Purchase and sale of shares, rights and assets',
    'a2.i4': 'Corporate and contractual structuring',

    'a3.t': 'International tax',
    'a3.d': 'Cross-border transactions, double tax treaties and transfer pricing.',
    'a3.i1': 'Foreign investment in Chile',
    'a3.i2': 'Chilean investment abroad',
    'a3.i3': 'Application of double tax treaties',
    'a3.i4': 'Transfer pricing and related-party transactions',

    'a4.t': 'Tax disputes and litigation',
    'a4.d': 'Defense before the IRS (SII), the Tax and Customs Courts and the higher courts.',
    'a4.i1': 'Audits and examinations by the SII',
    'a4.i2': 'Claims before the Tax and Customs Courts',
    'a4.i3': 'Appeals before the Courts of Appeals and the Supreme Court',
    'a4.i4': 'Defense strategy and negotiation with the authority',

    'a5.t': 'Compliance and rulings',
    'a5.d': 'Ongoing advice for finance teams and for the relationship with the tax authority.',
    'a5.i1': 'Inquiries and ruling requests before the SII',
    'a5.i2': 'VAT, income tax and indirect taxes',
    'a5.i3': 'Tax refunds and recovery',
    'a5.i4': 'Compliance review and tax risk map',

    'a6.t': 'Wealth and family office',
    'a6.d': 'Wealth and succession planning for business families and high-net-worth individuals.',
    'a6.i1': 'Succession planning, inheritances and gifts',
    'a6.i2': 'Family investment vehicles and asset holding',
    'a6.i3': 'Domicile, residence and personal tax effects',
    'a6.i4': 'Governance and wealth continuity',

    /* who we advise */
    'clients.label': 'Who we advise',
    'c1': 'Business groups',
    'c2': 'Foreign investors',
    'c3': 'Family offices and family wealth',
    'c4': 'Investment funds',
    'c5': 'Mid-sized companies and startups',
    'c6': 'Other firms and advisors',

    /* approach */
    'approach.kicker': 'Approach',
    'approach.title': 'A clear method, <em>tailored</em> to every engagement.',
    'approach.intro': 'We are transparent about scope, timing and criteria, so that every decision is made with complete information.',
    's1.t': 'Diagnosis',
    's1.d': 'We understand your operation, your goals and your context before we recommend anything.',
    's2.t': 'Strategy',
    's2.d': 'We design alternatives, assess risks and set priorities together with you.',
    's3.t': 'Implementation',
    's3.d': 'We document, execute and coordinate with your other advisors.',
    's4.t': 'Follow-up and defense',
    's4.d': 'We stand by you before the authorities and adjust the strategy as regulations change.',

    /* team */
    'team.kicker': 'Team',
    'team.title': 'The professionals behind <em>every matter</em>.',
    'team.intro': 'A team with strong training and experience in tax law, committed to direct and close collaboration.',
    'team.l1': 'Partners',
    'team.ldir': 'Directors',
    'team.l2': 'Attorneys',
    'role.partner': 'Partner',
    'role.director.tax': 'Tax Director',
    'role.director.ops': 'Director of Operations',
    'role.senior.corp': 'Senior Attorney, Corporate',
    'role.senior.labor': 'Senior Attorney, Labor',
    'role.junior.m': 'Junior Attorney',
    'role.junior.f': 'Junior Attorney',

    /* contact */
    'contact.kicker': 'Contact',
    'contact.title': 'Let’s talk.',
    'contact.lead': 'Tell us about your situation. We will reply with the speed and discretion your matter requires.',
    'contact.mail.k': 'Email',
    'contact.office.k': 'Presence',
    'contact.office.v': 'Chile',
    'contact.lang.k': 'Languages',
    'contact.lang.v': 'Service in Spanish and English',
    'form.name': 'Full name',
    'form.company': 'Company (optional)',
    'form.email': 'Email address',
    'form.phone': 'Phone (optional)',
    'form.area': 'Area of interest',
    'form.area.0': 'Select an area',
    'form.area.other': 'Other',
    'form.msg': 'How can we help you?',
    'form.consent': 'I agree that Pupkin Cohn may process my personal data to respond to this inquiry.',
    'form.submit': 'Send inquiry',
    'form.note': 'Submitting this form does not create an attorney-client relationship.',

    /* footer */
    'footer.firm': 'The firm',
    'footer.firm.aria': 'The firm',
    'footer.write': 'Write to us',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
    'footer.disclaimer': 'The information on this website is general and informational in nature and does not constitute legal advice or create an attorney-client relationship.'
  },

  js: {
    es: {
      'form.sending': 'Enviando…',
      'form.ok': 'Gracias. Hemos recibido su mensaje y le responderemos a la brevedad.',
      'form.mailto': 'Se abrirá su aplicación de correo para completar el envío.',
      'form.error': 'No pudimos enviar su mensaje. Por favor escríbanos a contacto@pupkincohn.com.',
      'form.invalid': 'Revise los campos marcados e inténtelo nuevamente.',
      'hero.pause': 'Pausar',
      'hero.play': 'Reanudar',
      'hero.goto': 'Ir al mensaje {n}',
      'mail.subject': 'Consulta desde pupkincohn.com',
      'mail.name': 'Nombre',
      'mail.company': 'Empresa',
      'mail.email': 'Correo',
      'mail.phone': 'Teléfono',
      'mail.area': 'Área de interés'
    },
    en: {
      'form.sending': 'Sending…',
      'form.ok': 'Thank you. We have received your message and will reply shortly.',
      'form.mailto': 'Your email application will open to complete the submission.',
      'form.error': 'We could not send your message. Please write to us at contacto@pupkincohn.com.',
      'form.invalid': 'Please review the highlighted fields and try again.',
      'hero.pause': 'Pause',
      'hero.play': 'Resume',
      'hero.goto': 'Go to message {n}',
      'mail.subject': 'Inquiry from pupkincohn.com',
      'mail.name': 'Name',
      'mail.company': 'Company',
      'mail.email': 'Email',
      'mail.phone': 'Phone',
      'mail.area': 'Area of interest'
    }
  }
};
