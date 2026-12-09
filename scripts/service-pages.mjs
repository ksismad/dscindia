/*
 * Service landing pages are generated from this file so the scope, limits and
 * contact route stay identical across the site. Each page is explicit about
 * what OFA Business Solutions does and what the authority, certification body
 * or software publisher decides.
 */

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const whatsappBase = "https://wa.me/917388288022?text=";

const nav = `      <nav class="main-nav" aria-label="Main navigation">
        <a href="./index.html#solutions">Choose by task</a>
        <a href="./dsc-price-in-india.html">DSC prices</a>
        <a href="./order.html">Build order</a>
        <a href="./services.html" aria-current="page">Services</a>
        <a href="./reseller-programme.html">Partners</a>
        <a href="./dsc-blog.html">Guides</a>
      </nav>
      <div class="header-actions">
        <a class="button button-small button-outline" href="./order.html">Build order</a>
      </div>
      <details class="mobile-menu">
        <summary><span class="mobile-menu-icon" aria-hidden="true"></span><span>Menu</span></summary>
        <nav aria-label="Mobile navigation">
          <a href="./index.html#solutions">Choose by task</a>
          <a href="./dsc-price-in-india.html">DSC prices</a>
          <a href="./order.html">Build order</a>
          <a href="./services.html" aria-current="page">Services</a>
          <a href="./reseller-programme.html">Partners</a>
          <a href="./dsc-blog.html">Guides</a>
        </nav>
      </details>`;

const footer = `    <footer class="site-footer">
      <div class="footer-main">
        <a class="brand brand-footer" href="./index.html"><span class="brand-mark" aria-hidden="true">DSC</span><span class="brand-name">DSC<span>India</span></span></a>
        <p>Authorised DSC dealer and reseller operated by OFA Business Solutions. Certificates are issued by the relevant licensed Certifying Authority. Other services are facilitated by OFA Business Solutions and decided by the named authority, certification body or publisher.</p>
        <a class="footer-whatsapp" href="${whatsappBase}${encodeURIComponent("Hello, I have a question about a business compliance service.")}" target="_blank" rel="noopener noreferrer">+91 73882 88022 <span aria-hidden="true">↗</span></a>
      </div>
      <div class="footer-bottom"><span>© <span id="year"></span> DSC India · OFA Business Solutions</span><a href="./about.html">About</a><a href="./contact.html">Contact</a><a href="./services.html">Services</a><a href="./privacy.html">Privacy notice</a></div>
    </footer>`;

export const services = [
  {
    slug: "iso-certification",
    name: "ISO certification support",
    title: "ISO certification support: scope, audit and documents | DSC India",
    description:
      "ISO 9001, 14001, 45001 and 27001 support from OFA Business Solutions: gap review, documentation, internal audit and certification-body coordination. The certification body decides certification.",
    eyebrow: "ISO management systems · documentation and audit support",
    h1: "ISO certification support: prepare the system, not just the certificate",
    lede:
      "An ISO certificate is issued after an accredited certification body audits your management system. OFA Business Solutions helps with the gap review, documentation, internal checks and audit coordination so the audit is about your working system, not a last-minute paper exercise.",
    note:
      "We are not a certification body and do not issue ISO certificates. The certification body decides the audit result, scope and certificate. Scope, price and timeline are confirmed in writing before work starts.",
    summary:
      "Support for ISO 9001 (quality), ISO 14001 (environment), ISO 45001 (occupational health and safety) and ISO 27001 (information security) management-system certification.",
    covers: [
      "Gap review against the standard you have chosen, including the clauses that usually need the most work.",
      "Documentation support: scope, context, process map, procedures, objectives, risk and opportunity registers, and internal audit records.",
      "Internal audit and management review preparation before the certification-body audit.",
      "Coordination with the certification body, including audit dates, corrective actions and surveillance cycles.",
    ],
    process: [
      "Confirm the standard, the site or processes in scope, the number of employees and any customer or tender requirement.",
      "Run a gap review and agree a practical documentation plan. We do not sell a fixed template pack without checking your operation.",
      "Implement the documents and records, train the responsible people and complete an internal audit and management review.",
      "Coordinate the certification-body audit, support corrective actions and plan the surveillance cycle.",
    ],
    documents: [
      "Legal entity and registration details, plus the site address and scope.",
      "Organisation chart, process list and key responsibilities.",
      "Existing quality, safety, environmental or security documents and records.",
      "Customer, tender or supply-chain requirement that asks for the certificate.",
    ],
    limits:
      "The certification body sets the audit duration, sampling, nonconformity decisions, certificate scope and validity. An ISO certificate is not a guarantee of any customer contract, tender award or product quality. We do not promise a first-attempt pass or a fixed number of days.",
    source: {
      href: "https://www.iso.org/iso-9001-quality-management.html",
      label: "ISO 9001 quality management overview",
    },
    faqs: [
      [
        "Do you issue the ISO certificate?",
        "No. An accredited certification body audits and issues the certificate. We help prepare the management system and coordinate the audit.",
      ],
      [
        "Which ISO standard should a small business choose?",
        "It depends on what the customer or tender asks for. ISO 9001 is the common quality baseline; 14001, 45001 and 27001 answer different risks. Confirm the exact standard before buying documentation.",
      ],
      [
        "Can you guarantee certification?",
        "No. The certification body decides after its audit. We can help find and fix gaps before that audit, but we do not control the result.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about ISO certification support. Standard, scope and city: ",
    related: [
      ["services.html", "All business services"],
      ["startup-india-registration.html", "Startup India recognition"],
      ["trademark-registration.html", "Trademark application"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "startup-india-registration",
    name: "Startup India recognition",
    title: "Startup India recognition: eligibility and application help | DSC India",
    description:
      "Startup India / DPIIT recognition support: eligibility check, entity documents, application preparation and follow-up. The Startup India portal decides recognition and benefits.",
    eyebrow: "DPIIT recognition · Startup India",
    h1: "Startup India recognition: check eligibility before you file",
    lede:
      "Startup India recognition is a DPIIT process, not a certificate you buy. OFA Business Solutions checks the entity and eligibility facts, prepares the application and follows up, while the portal decides recognition and the benefits that follow.",
    note:
      "Recognition and benefits are decided by the Startup India / DPIIT portal under its current rules. We do not promise approval, a tax benefit or a particular timeline. This page is general information, not legal or tax advice.",
    summary:
      "Application support for DPIIT recognition under the Startup India initiative, including eligibility review, entity documents and profile preparation.",
    covers: [
      "Entity eligibility check: incorporation age, turnover, business type and the innovation or scalability description.",
      "Application preparation on the Startup India portal, including the profile, documents and write-up.",
      "Follow-up on queries, resubmission and the recognition certificate.",
      "A clear handover of the recognised entity details for the benefit or scheme you apply for next.",
    ],
    process: [
      "Share the entity type, incorporation date, turnover and a short description of the product or service.",
      "We check the current eligibility conditions and tell you what is missing before an application is filed.",
      "Prepare and submit the application with the entity documents and the innovation or scalability description.",
      "Track queries, resubmit where needed and hand over the recognition outcome and next-step documents.",
    ],
    documents: [
      "Certificate of incorporation or registration.",
      "PAN, GST details where applicable and the authorised signatory details.",
      "A short note on the product, problem, solution and how the business is innovative or scalable.",
      "Any patent, trademark, funding or incubation document that supports the application.",
    ],
    limits:
      "The portal decides whether the entity qualifies. Recognition does not automatically grant every tax or scheme benefit; each benefit has its own eligibility and application. We do not invent innovation claims or turnover figures, and we do not guarantee recognition.",
    source: {
      href: "https://www.startupindia.gov.in/",
      label: "Startup India portal",
    },
    faqs: [
      [
        "Is Startup India recognition the same as a company registration?",
        "No. Company or LLP registration creates the legal entity. Startup India recognition is a separate DPIIT application about the entity's age, turnover and innovation or scalability.",
      ],
      [
        "Can a proprietorship apply?",
        "The current eligibility rules define the permitted entity forms. Check the portal's current conditions for your entity before applying; a proprietorship is generally not the same as a private limited company or LLP.",
      ],
      [
        "Do you guarantee tax benefits?",
        "No. Recognition and each tax or scheme benefit are separate decisions. We help with the recognition application and explain what to check next.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about Startup India recognition. Entity type, incorporation date and turnover: ",
    related: [
      ["services.html", "All business services"],
      ["dsc-for-company-incorporation.html", "DSC for company incorporation"],
      ["iso-certification.html", "ISO certification support"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "pf-esi-compliance",
    name: "PF and ESI compliance support",
    title: "PF and ESI compliance support for employers | DSC India",
    description:
      "PF and ESI registration and return support for employers, including UAN and IP setup, monthly returns and DSC coordination. The EPFO and ESIC portals decide registration and claims.",
    eyebrow: "Employer compliance · EPFO and ESIC",
    h1: "PF and ESI compliance: registration, returns and the signer setup",
    lede:
      "Provident fund and employees' state insurance work is a recurring employer process, not a one-time form. OFA Business Solutions helps with registration, employee setup, monthly returns and the DSC or signer coordination the portal needs.",
    note:
      "Registration, claims and enforcement are decided by EPFO and ESIC under their current rules. We facilitate the application and returns; we do not decide eligibility, waive contributions or guarantee a claim outcome.",
    summary:
      "Employer-side support for EPFO and ESIC registration, employee records, monthly returns and portal signer coordination.",
    covers: [
      "EPFO establishment registration and ESIC employer registration enquiries.",
      "UAN generation, employee joining and exit records, and KYC seeding support.",
      "Monthly ECR and ESIC contribution return preparation and filing support.",
      "DSC and authorised-signatory coordination where the portal requires a digital signature.",
    ],
    process: [
      "Confirm the establishment type, employee count, wage ceiling and the date from which coverage applies.",
      "Collect the employer and employee records needed for registration or the next return.",
      "Prepare and file the registration or return, then reconcile the challan and payment status.",
      "Keep a monthly checklist so joins, exits and wage changes are not discovered at the deadline.",
    ],
    documents: [
      "Business registration, PAN, address and bank details.",
      "Employee list with name, date of joining, wages, UAN or ESIC IP details where already issued.",
      "Authorised signatory details and the DSC or login the portal requires.",
      "Previous returns and challans where the establishment is already registered.",
    ],
    limits:
      "EPFO and ESIC decide coverage, registration, claims and any enforcement. Statutory due dates and contribution rates are set by the government and can change. We do not backdate records, suppress employees or promise that a claim will be approved.",
    source: {
      href: "https://www.epfindia.gov.in/",
      label: "EPFO official portal",
    },
    faqs: [
      [
        "Do I need a DSC for PF or ESI?",
        "Some employer actions and authorised-signatory changes use a digital signature, while others use a login and OTP. Confirm the exact portal step before buying a certificate for this purpose.",
      ],
      [
        "Can you file past pending returns?",
        "We can review the pending periods and file what the portal permits, including any late fee or damages the portal calculates. We do not remove statutory late fees.",
      ],
      [
        "Do you handle employee claims?",
        "Employer-side support is the focus. Employee claims and disputes are decided by EPFO or ESIC; we can explain the portal step but do not guarantee the outcome.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about PF or ESI compliance support. Employee count and pending period: ",
    related: [
      ["services.html", "All business services"],
      ["dsc-for-epfo.html", "DSC for EPFO filings"],
      ["tally-setup.html", "Tally payroll setup"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "trademark-registration",
    name: "Trademark application support",
    title: "Trademark registration: search, class and filing help | DSC India",
    description:
      "Trademark search, class selection and TM-A filing support from OFA Business Solutions. The Trademark Registry decides examination, opposition and registration; no approval is guaranteed.",
    eyebrow: "Intellectual property · trademark filing",
    h1: "Trademark registration: search the mark before you file, not after",
    lede:
      "A trademark application starts with a search and a class decision, not a form. OFA Business Solutions helps identify the right class, prepare the TM-A application and respond to the first examination stage, while the Registry decides registration.",
    note:
      "The Trademark Registry decides examination, objections, opposition and registration. We do not guarantee acceptance, a particular timeline or exclusive rights. This page is general information, not legal advice on infringement.",
    summary:
      "Search, class discussion and application support for a word mark, logo or device mark, plus coordination for examination responses.",
    covers: [
      "A preliminary search of existing marks and a discussion of the class or classes that match your goods or services.",
      "TM-A application preparation for a word mark, logo or composite mark.",
      "Coordination for examination reports, objection responses and hearing preparation with your advocate where needed.",
      "Renewal and assignment reminders after registration.",
    ],
    process: [
      "Share the exact mark, the goods or services and the date of first use if you claim one.",
      "Run a preliminary search and agree the class strategy; a search is not a guarantee that the Registry will accept the mark.",
      "Prepare and file TM-A with the applicant details, mark representation and class description.",
      "Track the application, hand over the examination report and coordinate the response within the deadline.",
    ],
    documents: [
      "Applicant name, address and entity type; PAN or incorporation details where applicable.",
      "Clear representation of the word mark, logo or device mark.",
      "List of goods or services and the class or classes.",
      "Proof of first use, if the application claims prior use.",
      "Form TM-48 or a signed authorisation where an agent files for the applicant.",
    ],
    limits:
      "The Registry decides whether the mark is registrable and whether an opposition succeeds. We do not promise registration, a specific examination timeline or that a search will find every conflicting mark. A trademark does not by itself stop a competitor or guarantee quality.",
    source: {
      href: "https://ipindia.gov.in/",
      label: "IP India official portal",
    },
    faqs: [
      [
        "Is a trademark search required before filing?",
        "It is not a legal requirement in every case, but it is a sensible check. The Registry's search and examination are the formal steps; our preliminary search helps you avoid an obvious conflict before you pay the filing fee.",
      ],
      [
        "Can I file one application for several classes?",
        "A multi-class application is possible with the applicable fees, but the class strategy should match your actual goods or services. More classes increase cost and do not automatically broaden protection for unrelated business.",
      ],
      [
        "Do you guarantee the trademark will be registered?",
        "No. The Registry examines the mark and third parties may oppose it. We help prepare and respond, but the decision belongs to the Registry.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about a trademark application. Mark, goods/services and class: ",
    related: [
      ["services.html", "All business services"],
      ["startup-india-registration.html", "Startup India recognition"],
      ["iso-certification.html", "ISO certification support"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "ngo-darpan-registration",
    name: "NGO Darpan registration",
    title: "NGO Darpan registration support for trusts and societies | DSC India",
    description:
      "NGO Darpan profile support for trusts, societies and Section 8 companies: entity documents, signer details and portal follow-up. NITI Aayog decides registration and the unique ID.",
    eyebrow: "NGO registration · NITI Aayog Darpan",
    h1: "NGO Darpan registration: the entity documents come first",
    lede:
      "NGO Darpan is the NITI Aayog portal that gives eligible non-profits a unique ID for many government schemes and grants. OFA Business Solutions helps assemble the entity and signer records and follows the portal process; the portal decides registration.",
    note:
      "NITI Aayog decides Darpan registration, the unique ID and any renewal. We do not guarantee approval or a grant. Entity registration, FCRA and income-tax exemptions are separate processes with their own authorities.",
    summary:
      "Profile and document support for NGO Darpan registration and renewal for trusts, societies and Section 8 companies.",
    covers: [
      "Entity document check for a trust, society or Section 8 company.",
      "Darpan profile preparation, signer details and portal submission support.",
      "Follow-up on queries and correction requests.",
      "Renewal reminders and coordination for the unique ID.",
    ],
    process: [
      "Confirm the entity type, registration number, address and the person authorised to sign.",
      "Collect the registration deed, PAN, bank and office documents the portal asks for.",
      "Prepare the profile and submit it with the correct signer and contact details.",
      "Track queries, correct the record where needed and hand over the unique ID or renewal status.",
    ],
    documents: [
      "Trust deed, society registration certificate or Section 8 incorporation documents.",
      "PAN, address proof and bank account details of the entity.",
      "Details of the office bearers and the authorised signer.",
      "Registration and renewal documents already issued by the portal, if any.",
    ],
    limits:
      "The portal decides registration, the unique ID and renewal. Darpan registration is not a grant, a tax exemption or FCRA approval. We do not create backdated documents or claim a scheme benefit that has not been sanctioned.",
    source: {
      href: "https://ngodarpan.gov.in/",
      label: "NGO Darpan official portal",
    },
    faqs: [
      [
        "Which entities can register on NGO Darpan?",
        "The portal lists the eligible entity types and documents. Commonly this includes registered trusts, societies and Section 8 companies. Check the current portal requirement for your entity.",
      ],
      [
        "Does Darpan registration get me a government grant?",
        "No. Darpan is a registry and unique ID. A grant or scheme has a separate application, eligibility and sanction process.",
      ],
      [
        "How long does Darpan registration take?",
        "It depends on the portal's verification and any queries. We do not promise a fixed timeline; we track the status and respond to correction requests.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about NGO Darpan registration. Entity type and registration number: ",
    related: [
      ["services.html", "All business services"],
      ["dsc-for-cooperative-society.html", "DSC for co-operative societies"],
      ["trademark-registration.html", "Trademark application"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "credit-score-improvement",
    name: "Credit score improvement and report review",
    title: "Credit score improvement: what can and cannot be fixed | DSC India",
    description:
      "Credit score improvement and credit report review: find inaccurate entries, dispute them with the lender or bureau, and understand why no one can guarantee a score increase. Accurate negative information is not removed.",
    eyebrow: "Credit information · report review and dispute",
    h1: "Credit score improvement: fix what is wrong, not what is accurate",
    lede:
      "A credit report can contain a genuinely wrong entry, or it can accurately record a missed payment. OFA Business Solutions helps you read the report, identify the correct dispute route and prepare the documents; the lender and credit bureau decide the correction, and no one can honestly guarantee a score increase.",
    note:
      "We do not promise a score increase, a loan approval or removal of accurate negative information. Correction is decided by the lender and the credit bureau under their process. This is general information, not financial advice.",
    summary:
      "Review of a personal or business credit report, identification of inaccurate entries and support for the lender or bureau dispute process. A score can improve when the underlying report and repayment behaviour improve; it is not a promised outcome of this service.",
    covers: [
      "Reading the report: accounts, enquiries, payment history, write-off and settlement entries.",
      "Identifying entries that look inaccurate, duplicated or outdated, and the documents that support the dispute.",
      "Preparing a dispute to the lender or credit bureau through the correct route.",
      "A follow-up checklist while the correction is reviewed.",
    ],
    process: [
      "Obtain your own full report from the bureau, not a screenshot from a lender or an agent.",
      "Review the account-level entries and mark the specific fact that is wrong, with the date and amount.",
      "Raise the dispute with the lender or bureau and keep the acknowledgement and reference number.",
      "Track the response; if the entry is confirmed accurate, understand the reason rather than paying for a repeat dispute.",
    ],
    documents: [
      "The full credit report with the report reference and date.",
      "Loan account statements, repayment proof or settlement letters that support the dispute.",
      "Identity and address details required by the bureau or lender.",
      "Any previous dispute acknowledgement or correction letter.",
    ],
    limits:
      "We cannot change a credit score directly, remove a genuine default, or force a lender to approve a loan. Accurate negative information remains until the bureau's retention rule or the lender's correction applies. Beware of anyone who promises a guaranteed score increase.",
    source: {
      href: "https://www.rbi.org.in/",
      label: "Reserve Bank of India",
    },
    faqs: [
      [
        "Can you increase my credit score?",
        "No one can honestly guarantee a score change. We can help you find and dispute inaccurate entries and understand what the report says. A score also depends on repayment behaviour and current debt.",
      ],
      [
        "How do I get my credit report?",
        "Obtain it directly from the credit bureau or the official portal. Do not share an OTP or portal password with an agent who offers to fetch it for you.",
      ],
      [
        "How long does a correction take?",
        "The lender or bureau sets the review period. We do not promise a fixed number of days; keep the acknowledgement and follow the official status.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about credit score improvement and a report review. The entry I am questioning: ",
    related: [
      ["services.html", "All business services"],
      ["pf-esi-compliance.html", "PF and ESI compliance"],
      ["contact.html", "Contact OFA Business Solutions"],
      ["privacy.html", "Privacy notice"],
    ],
  },
  {
    slug: "tally-setup",
    name: "Tally setup and support",
    title: "Tally setup, GST configuration and training | DSC India",
    description:
      "Tally installation, company setup, GST configuration, invoice formats, data migration checks and basic training from OFA Business Solutions. The Tally licence is supplied by Tally Solutions.",
    eyebrow: "Accounting software · Tally",
    h1: "Tally setup: configure the books for how the business actually works",
    lede:
      "A Tally installation is easy; a clean company setup is not. OFA Business Solutions helps with installation, company and GST configuration, invoice formats, opening balances and basic training, using a Tally licence you obtain from the publisher.",
    note:
      "Tally is a product of Tally Solutions. We provide setup and support services and are not the publisher. Licence, subscription and upgrade terms are set by Tally Solutions. We do not promise a tax outcome from the software.",
    summary:
      "Installation, company creation, GST-ready configuration, invoice and report setup, data migration checks and basic user training for Tally.",
    covers: [
      "Installation and licence activation support on the agreed computer or server.",
      "Company creation, financial year, groups, ledgers and opening balances.",
      "GST configuration, invoice numbering, e-invoice/e-way bill settings where applicable, and report formats.",
      "Data migration checks from an older file or another system, plus basic training for the person who will use it daily.",
    ],
    process: [
      "Confirm the Tally edition and licence, the number of companies, users and the GST registrations.",
      "Collect the chart of accounts, opening balances and sample invoices.",
      "Configure the company, GST, invoice and report formats, then test with a sample transaction.",
      "Hand over a short user guide and train the person responsible for daily entry and reconciliation.",
    ],
    documents: [
      "Tally licence or subscription details and the edition.",
      "PAN, GSTIN, business address and bank details for the company master.",
      "Opening trial balance, ledger list and sample purchase or sales invoices.",
      "Any older data file or export that needs to be migrated.",
    ],
    limits:
      "Tally Solutions sets the licence, edition, renewal and feature terms. We do not modify the software licence or provide a pirated copy. Accounting and tax positions remain the responsibility of the business and its tax professional.",
    source: {
      href: "https://tallysolutions.com/",
      label: "Tally Solutions official site",
    },
    faqs: [
      [
        "Do you sell the Tally licence?",
        "The licence is supplied by Tally Solutions or its authorised channel. We help with setup and support; the publisher sets the licence terms and price.",
      ],
      [
        "Can you migrate my old data?",
        "We can check and migrate supported data files, but not every customisation or corrupt file can be recovered. We test the opening balances after migration before handover.",
      ],
      [
        "Do you provide ongoing support?",
        "Support scope is agreed in writing. It can include setup, training, error checks and periodic review; it does not include an unlimited guarantee for every third-party update.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about Tally setup. Edition, company type and GST registrations: ",
    related: [
      ["services.html", "All business services"],
      ["busy-setup.html", "Busy setup"],
      ["vyapar-setup.html", "Vyapar setup"],
      ["whatsapp-automation.html", "WhatsApp automation"],
    ],
  },
  {
    slug: "busy-setup",
    name: "Busy setup and support",
    title: "Busy accounting software setup and support | DSC India",
    description:
      "Busy accounting software installation, company setup, GST configuration, invoice formats and training from OFA Business Solutions. The Busy licence is supplied by Busy Infotech.",
    eyebrow: "Accounting software · Busy",
    h1: "Busy setup: get the company, GST and invoice formats right first",
    lede:
      "Busy is a popular Indian accounting package for GST and inventory-heavy businesses. OFA Business Solutions helps with installation, company configuration, GST and invoice setup, opening balances and basic training, using a licence you obtain from Busy Infotech.",
    note:
      "Busy is a product of Busy Infotech. We provide setup and support services and are not the publisher. Licence and upgrade terms are set by Busy Infotech. We do not promise a tax outcome from the software.",
    summary:
      "Installation, company creation, GST and inventory configuration, invoice formats, migration checks and basic user training for Busy.",
    covers: [
      "Installation and licence activation support for the agreed edition.",
      "Company setup, groups, ledgers, opening balances and inventory masters where used.",
      "GST configuration, invoice numbering, e-way bill and report formats.",
      "Migration checks from an older Busy file or another system, plus basic training.",
    ],
    process: [
      "Confirm the Busy edition, licence, companies, users and GST or inventory requirements.",
      "Collect the chart of accounts, item masters, opening balances and sample invoices.",
      "Configure the company, GST, inventory and invoice formats, then test a sample transaction.",
      "Hand over a short user guide and train the person responsible for daily entry and reconciliation.",
    ],
    documents: [
      "Busy licence or subscription details and the edition.",
      "PAN, GSTIN, business address and bank details.",
      "Opening trial balance, ledger list and item master, if inventory is used.",
      "Any older data file or export that needs to be migrated.",
    ],
    limits:
      "Busy Infotech sets the licence, edition and upgrade terms. We do not provide a pirated copy or modify the licence. Accounting and tax positions remain the responsibility of the business and its tax professional.",
    source: {
      href: "https://busy.in/",
      label: "Busy Infotech official site",
    },
    faqs: [
      [
        "Do you sell the Busy licence?",
        "The licence is supplied by Busy Infotech or its authorised channel. We help with setup and support; the publisher sets the licence terms and price.",
      ],
      [
        "Can Busy handle inventory and GST together?",
        "Busy editions differ. Confirm the edition and the inventory or GST features you need before buying, then configure the masters and invoice formats around that edition.",
      ],
      [
        "Can you train my accountant?",
        "Basic training for daily entry and reports is part of a setup engagement when agreed in scope. Advanced accounting and tax positions should be confirmed with your tax professional.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about Busy setup. Edition, company type and GST/inventory needs: ",
    related: [
      ["services.html", "All business services"],
      ["tally-setup.html", "Tally setup"],
      ["vyapar-setup.html", "Vyapar setup"],
      ["whatsapp-automation.html", "WhatsApp automation"],
    ],
  },
  {
    slug: "vyapar-setup",
    name: "Vyapar setup and support",
    title: "Vyapar billing app setup and support | DSC India",
    description:
      "Vyapar billing app setup for small businesses: company profile, GST invoices, items, parties, opening balances, backup and basic training. The Vyapar subscription is supplied by Vyapar.",
    eyebrow: "Billing app · Vyapar",
    h1: "Vyapar setup: a clean billing app for a small business",
    lede:
      "Vyapar is a billing and accounting app used by small traders and service businesses. OFA Business Solutions helps set up the company profile, GST invoices, items, parties, opening balances, backup routine and basic training, using a subscription you obtain from Vyapar.",
    note:
      "Vyapar is a product of its publisher. We provide setup and support services and are not the publisher. Subscription and feature terms are set by Vyapar. We do not promise a tax outcome from the app.",
    summary:
      "Company profile, GST invoice, item and party setup, opening balances, backup routine and basic training for the Vyapar billing app.",
    covers: [
      "Company profile, financial year, GSTIN, address and bank details.",
      "Item and service masters, units, tax rates and invoice templates.",
      "Party masters, opening balances and a simple purchase and expense flow.",
      "Backup, restore and basic training for the owner or billing person.",
    ],
    process: [
      "Confirm the subscription, device, GST registration and the invoices the business issues.",
      "Collect the item list, party list, opening balances and sample invoices.",
      "Configure the profile, items, parties, tax rates and invoice template, then test one invoice.",
      "Set a backup routine and train the person who will bill and reconcile daily.",
    ],
    documents: [
      "Vyapar subscription details and the device or account used.",
      "PAN, GSTIN, business address and bank details.",
      "Item or service list with rates and tax rates.",
      "Opening balances and sample invoices.",
    ],
    limits:
      "The publisher sets subscription, feature and sync terms. We do not provide a modified or cracked app. Accounting and tax positions remain the responsibility of the business and its tax professional.",
    source: {
      href: "https://vyaparapp.in/",
      label: "Vyapar official site",
    },
    faqs: [
      [
        "Is Vyapar enough for GST filing?",
        "Vyapar helps create GST invoices and reports, but filing and tax positions are separate. Confirm the reports your tax professional needs before relying on the app.",
      ],
      [
        "Can I use Vyapar on more than one device?",
        "The subscription and sync terms decide that. Check the current plan before sharing login details or assuming multi-device access.",
      ],
      [
        "Do you provide the Vyapar subscription?",
        "The subscription is supplied by Vyapar. We help with setup and basic training; the publisher sets the plan and price.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about Vyapar setup. Business type, GSTIN and invoice needs: ",
    related: [
      ["services.html", "All business services"],
      ["tally-setup.html", "Tally setup"],
      ["busy-setup.html", "Busy setup"],
      ["whatsapp-automation.html", "WhatsApp automation"],
    ],
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp automation setup",
    title: "WhatsApp automation setup for business enquiries | DSC India",
    description:
      "WhatsApp Business enquiry setup: catalogues, quick replies, forms, template messages and human handoff. Meta and the WhatsApp Business API provider set the messaging rules and pricing.",
    eyebrow: "Messaging workflow · WhatsApp Business",
    h1: "WhatsApp automation: answer the common question, hand over the real one",
    lede:
      "Automation works when it removes repeat typing without trapping the customer. OFA Business Solutions helps set up catalogues, quick replies, enquiry forms, approved templates and a human handoff, within the rules set by WhatsApp and its API providers.",
    note:
      "WhatsApp is a Meta product. Messaging rules, template approval, opt-in requirements and API pricing are set by Meta and the chosen provider. We do not sell bulk unsolicited messaging or guarantee delivery or response rates.",
    summary:
      "Design and setup support for WhatsApp Business enquiries, catalogues, quick replies, approved templates and handoff to a person.",
    covers: [
      "Enquiry flow design: what the customer sees first, what the business needs to know and when a person takes over.",
      "WhatsApp Business profile, catalogue, quick replies and saved answers.",
      "Template message drafting for the approved use cases, with opt-in and policy checks.",
      "Handoff rules, labels and a simple response-time routine for the team.",
    ],
    process: [
      "Map the top five enquiries and the information the team needs before it can quote.",
      "Choose the appropriate WhatsApp product and provider for the volume and use case.",
      "Set up the profile, catalogue, replies, templates and handoff, then test with real staff devices.",
      "Review the first weeks of conversations and remove steps that confuse customers.",
    ],
    documents: [
      "Business name, address, website and the phone number to use.",
      "Product or service list, prices or quote rules, and the common questions.",
      "The person or team who will handle handoffs and their response hours.",
      "Any existing WhatsApp Business account or API provider details.",
    ],
    limits:
      "Meta decides template approval, messaging policy and account status; the API provider sets pricing and technical limits. We do not send unsolicited bulk messages, scrape numbers or promise a response rate. A chat automation does not replace a human for a complaint or a regulated advice question.",
    source: {
      href: "https://business.whatsapp.com/",
      label: "WhatsApp Business official site",
    },
    faqs: [
      [
        "Can you send bulk messages to a purchased list?",
        "No. We do not set up unsolicited bulk messaging or purchased lists. WhatsApp requires opt-in and approved templates for business-initiated messages.",
      ],
      [
        "Do I need the WhatsApp Business API?",
        "It depends on the volume, number of users and automation you need. A small business may start with the WhatsApp Business app; a larger operation may need an API provider. We help compare the options.",
      ],
      [
        "Can the automation answer price questions?",
        "It can share published prices and ask the qualifying questions, but a final quote or a regulated answer should go to a person. We do not let a bot invent a price or promise.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about WhatsApp automation setup. Business type and monthly enquiry volume: ",
    related: [
      ["services.html", "All business services"],
      ["reseller-programme.html", "Reseller programme"],
      ["tally-setup.html", "Tally setup"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "msme-udyam-registration",
    name: "MSME / Udyam registration",
    title: "MSME Udyam registration support and benefits | DSC India",
    description:
      "Udyam (MSME) registration support: eligibility, investment and turnover details, NIC codes and the certificate. The Udyam portal decides registration and the benefits a business can claim.",
    eyebrow: "MSME · Udyam registration",
    h1: "MSME Udyam registration: get the classification right the first time",
    lede:
      "Udyam registration is the current MSME registration route. OFA Business Solutions helps assemble the entity, investment, turnover and activity details and file the application; the Udyam portal decides registration and the benefits that follow.",
    note:
      "The Udyam portal decides registration and classification under the current MSME rules. We do not guarantee a loan, subsidy, tender exemption or any other benefit. Each scheme has its own eligibility and application.",
    summary:
      "Application support for Udyam (MSME) registration for proprietorships, partnerships, LLPs, companies and other eligible entities.",
    covers: [
      "Eligibility and entity check before an application is filed.",
      "Micro, small or medium classification using the current investment and turnover criteria.",
      "NIC activity codes, business details and the authorised signer information.",
      "Udyam certificate download and updates when the business details change.",
    ],
    process: [
      "Confirm the entity type, PAN, GSTIN, bank details and the main business activity.",
      "Collect the investment and turnover figures that the current classification uses.",
      "File the Udyam application with the correct NIC codes and entity details.",
      "Hand over the certificate and explain which benefit or tender exemption needs a separate application.",
    ],
    documents: [
      "Aadhaar and PAN of the proprietor, partner, director or authorised signatory as applicable.",
      "Business PAN, GSTIN and bank account details.",
      "Investment and turnover figures for the classification.",
      "Main activity and NIC code, plus the registered business address.",
    ],
    limits:
      "The Udyam portal decides registration, classification and any update. Registration does not automatically approve a loan, subsidy or tender exemption; those have separate rules. We do not inflate or understate investment and turnover to fit a category.",
    source: {
      href: "https://udyamregistration.gov.in/",
      label: "Udyam registration portal",
    },
    faqs: [
      [
        "Is Udyam registration the same as an MSME certificate?",
        "Udyam is the current registration route for MSMEs. After registration the portal issues a Udyam certificate; older MSME certificates may still be handled under the transition rules. Check the current portal guidance.",
      ],
      [
        "Does Udyam registration guarantee a loan or subsidy?",
        "No. It establishes the registration and classification. A loan, subsidy or tender benefit has its own eligibility and application with the bank, department or portal.",
      ],
      [
        "Can a proprietorship apply for Udyam?",
        "Eligible proprietorships can apply using the proprietor's Aadhaar and PAN, along with the business details the portal asks for. Confirm the current document requirement before filing.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about MSME Udyam registration. Entity type and main activity: ",
    related: [
      ["services.html", "All business services"],
      ["startup-india-registration.html", "Startup India recognition"],
      ["iso-certification.html", "ISO certification support"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
  {
    slug: "automation-development",
    name: "Business automation development",
    title: "Business automation development for small teams | DSC India",
    description:
      "Business automation development: enquiry forms, lead routing, quotations, document generation, reminders and dashboards that connect the tools a small business already uses.",
    eyebrow: "Workflow automation · forms, routing and documents",
    h1: "Automation development: remove the repeat work, keep the human decision",
    lede:
      "Automation is useful when it removes copy-paste, missed follow-ups and repeated document creation. OFA Business Solutions maps the workflow, builds the smallest useful automation and tests it with the people who do the work; the business keeps control of the decision.",
    note:
      "We build around the tools and accounts the business already uses. Third-party platforms set their own pricing, limits and policies. We do not promise a fixed time saving, a fully autonomous process or a replacement for professional judgement.",
    summary:
      "Design and build support for small-business workflows: enquiry capture, lead routing, quotation and document generation, reminders, reporting and integrations.",
    covers: [
      "Enquiry capture from a website form, WhatsApp, email or a marketplace, with the fields the team actually needs.",
      "Lead routing, ownership, follow-up reminders and a simple status pipeline.",
      "Quotation, invoice or document generation from a template and a structured data source.",
      "Dashboards and scheduled reports that answer a specific question, not a wall of metrics.",
      "Integrations between the tools already in use, with error alerts and a manual fallback.",
    ],
    process: [
      "Map the current workflow, the volume, the people involved and the step that fails most often.",
      "Agree the smallest useful automation and the data it needs. Do not start with a full platform replacement.",
      "Build, test with real examples and add a manual fallback for failures.",
      "Train the team, monitor the first weeks and remove steps that add work instead of removing it.",
    ],
    documents: [
      "A written description of the current steps and who does each one.",
      "Sample enquiries, quotations, invoices or reports.",
      "The tools and accounts already in use, including any API or admin access the build needs.",
      "The privacy and retention rule for customer data.",
    ],
    limits:
      "Third-party platforms set pricing, API limits and policy. Automation can fail when a platform changes or a credential expires, so every workflow needs an owner and a fallback. We do not build spam, scraped-list messaging, unauthorised data collection or a process that hides a decision from the customer.",
    source: {
      href: "https://business.whatsapp.com/",
      label: "WhatsApp Business policy for messaging workflows",
    },
    faqs: [
      [
        "What can a small business automate first?",
        "The repeat step with a clear input and output: enquiry capture, a follow-up reminder, a quotation from a template, or a weekly report. Start there rather than replacing every tool at once.",
      ],
      [
        "Do you build on a particular platform?",
        "We choose the simplest option that fits the existing tools. That may be a form, a spreadsheet, a CRM, a messaging platform or a small custom script. The platform's limits and pricing are confirmed before the build.",
      ],
      [
        "Can automation replace staff?",
        "It can remove repetitive work, not judgement, relationship or regulated advice. A human should own exceptions, complaints and any final price or approval.",
      ],
    ],
    whatsapp: "Hello, I want to enquire about business automation development. The repeat task and tools we use: ",
    related: [
      ["services.html", "All business services"],
      ["whatsapp-automation.html", "WhatsApp automation setup"],
      ["tally-setup.html", "Tally setup"],
      ["contact.html", "Contact OFA Business Solutions"],
    ],
  },
];

export function servicePage(service, origin) {
  const name = `${service.slug}.html`;
  const route = `/${name}`;
  const url = `${origin}${route}`;
  const serviceRecord = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "OFA Business Solutions",
      url: origin,
      telephone: "+91-73882-88022",
    },
    areaServed: { "@type": "Country", name: "India" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: "+91-73882-88022",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
  };
  const faqRecord = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const covers = service.covers.map((item) => `<li>${item}</li>`).join("");
  const process = service.process.map((item) => `<li>${item}</li>`).join("");
  const documents = service.documents.map((item) => `<li>${item}</li>`).join("");
  const faqs = service.faqs
    .map(
      ([question, answer]) =>
        `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`,
    )
    .join("\n            ");
  const related = service.related
    .map(([href, label]) => `<li><a href="./${href}">${label}</a></li>`)
    .join("\n              ");
  const contents = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#10233f">
    <meta name="description" content="${escapeHtml(service.description)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escapeHtml(service.title)}">
    <meta property="og:description" content="${escapeHtml(service.description)}">
    <!-- SEO:PAGE -->
    <title>${escapeHtml(service.title)}</title>
    <link rel="icon" href="./favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="./styles.css">
    <script src="./app.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <a class="brand" href="./index.html" aria-label="DSC India home">
        <span class="brand-mark" aria-hidden="true">DSC</span>
        <span class="brand-name">DSC<span>India</span></span>
      </a>
${nav}
    </header>
    <main class="article-main" id="main">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./index.html">Home</a><span aria-hidden="true">/</span><a href="./services.html">Services</a><span aria-hidden="true">/</span><span>${escapeHtml(service.name)}</span></nav>
      <article>
        <header class="article-header">
          <p class="eyebrow"><span class="eyebrow-dot"></span><span>${escapeHtml(service.eyebrow)}</span></p>
          <h1>${escapeHtml(service.h1)}</h1>
          <p class="article-lede">${escapeHtml(service.lede)}</p>
          <p class="article-note">${escapeHtml(service.note)}</p>
        </header>
        <div class="article-content">
          <section>
            <h2>What this service covers</h2>
            <p>${escapeHtml(service.summary)}</p>
            <ul>${covers}</ul>
          </section>
          <section>
            <h2>How the work runs</h2>
            <ol>${process}</ol>
          </section>
          <section>
            <h2>Documents to keep ready</h2>
            <ul>${documents}</ul>
          </section>
          <section>
            <h2>What the authority or publisher decides</h2>
            <p>${escapeHtml(service.limits)}</p>
            <p><a class="inline-link" href="${service.source.href}" target="_blank" rel="noopener noreferrer">Open the official source: ${escapeHtml(service.source.label)} ↗</a></p>
          </section>
          <aside class="article-callout">
            <h2>Tell us what you are trying to finish</h2>
            <p>Send the task, the entity type, the city and any deadline. We will reply with the scope, the documents needed and a written price. Nothing is charged through this page.</p>
            <a class="button button-primary" href="${whatsappBase}${encodeURIComponent(service.whatsapp)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp <span aria-hidden="true">↗</span></a>
          </aside>
          <section class="faq-section">
            <h2>${escapeHtml(service.name)} questions</h2>
            ${faqs}
          </section>
          <nav class="related-guides" aria-label="Related pages">
            <h2>Related pages</h2>
            <ul>
              ${related}
            </ul>
          </nav>
        </div>
      </article>
    </main>
${footer}
  </body>
</html>`;
  return {
    name,
    route,
    title: service.title,
    description: service.description,
    contents,
    sourceName: "scripts/service-pages.mjs",
    schemaType: "WebPage",
    extraRecords: [serviceRecord, faqRecord],
  };
}
