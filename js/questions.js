window.EB_QUESTIONS = [
  {
    id: "scope",
    text: "We have identified whether we process digital personal data in India (collected in digital form, or collected offline and later digitised), or process it outside India in connection with offering goods or services to people in India.",
    cite: "DPDP Act, 2023, s. 3(a)–(b). The Act does not apply to personal or domestic use, or to personal data made publicly available by the Data Principal or under a legal obligation: s. 3(c).",
    gap: "Map where you process digital personal data and whether you offer goods or services to people in India. Section 3 is the starting point for whether the Act applies.",
    na: false
  },
  {
    id: "inventory",
    text: "We have a written list of the personal data we process and the purpose of each use, so we can describe them item by item in a notice.",
    cite: "Needed in practice to give the notice required by s. 5(1) and Rule 3(b) (an itemised description of the personal data, and the specified purpose or purposes). The Act does not use the word “inventory”; this is a readiness step, not a separately named statutory document.",
    gap: "List the personal data you process and the purpose of each use. You will need that list to draft a Rule 3 notice.",
    na: false
  },
  {
    id: "ground",
    text: "For each purpose, we have identified whether we rely on the person’s consent, or on a legitimate use set out in section 7 (for example, data voluntarily provided for a specified purpose, or certain employment-related uses).",
    cite: "DPDP Act, ss. 4, 6 and 7. Processing is permitted only for a lawful purpose (one not expressly forbidden by law) and only with consent or for a legitimate use in s. 7.",
    gap: "For every purpose, record whether you will rely on consent or on a specific clause of section 7. If neither applies, the processing is not permitted under section 4.",
    na: false
  },
  {
    id: "notice",
    text: "When we request consent, we give a stand-alone notice, in clear and plain language, that itemises the personal data and the purposes, and explains how to withdraw consent, exercise rights, and complain to the Data Protection Board.",
    cite: "DPDP Act, s. 5(1); DPDP Rules, 2025, r. 3 (the notice must be understandable independently of other information).",
    gap: "Prepare a stand-alone notice that meets section 5(1) and Rule 3 before you request consent. An existing privacy policy is not enough if it is not presented independently and does not include the itemised contents Rule 3 requires.",
    na: false
  },
  {
    id: "consent",
    text: "Where we rely on consent, it is free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the personal data necessary for the stated purpose (we do not bundle unnecessary permissions into the same consent).",
    cite: "DPDP Act, s. 6(1)–(2). The Act’s own illustration: consent to a telemedicine app does not extend to accessing a phone contact list that is not necessary for that service.",
    gap: "Review consent requests. Remove pre-ticked boxes, bundled permissions that are not necessary for the stated purpose, and any term that waives rights (such a part of consent is invalid under s. 6(2)).",
    na: false
  },
  {
    id: "withdraw",
    text: "A person can withdraw consent as easily as they gave it, and we then cease that processing — and cause our processors to cease it — within a reasonable time, unless another lawful basis applies.",
    cite: "DPDP Act, s. 6(4) and (6); also Rule 3(c)(i). Withdrawal does not make earlier processing unlawful: s. 6(5).",
    gap: "Build a withdrawal path that is as easy as giving consent (for example, the same channel and a comparable number of steps), and a process to stop in-house and processor use within a reasonable time.",
    na: false
  },
  {
    id: "processors",
    text: "If vendors process personal data for us, each engagement is under a valid contract, and that contract provides for reasonable security safeguards.",
    cite: "DPDP Act, s. 8(1)–(2) (you remain responsible for processing done on your behalf; a processor may be used only under a valid contract). Rule 6(1)(f) requires an appropriate contractual provision on security safeguards.",
    gap: "Put a written contract in place with every vendor that processes personal data for you, including a security-safeguards clause. You stay responsible under s. 8(1) even if the contract is silent.",
    na: true,
    naLabel: "Not applicable — we do not use any vendor to process personal data"
  },
  {
    id: "security",
    text: "We take reasonable security safeguards to prevent a personal data breach, including measures such as encryption or similar protection, access control, monitoring or logs, and backups.",
    cite: "DPDP Act, s. 8(5); DPDP Rules, 2025, r. 6(1)(a)–(d) and (g). Rule 6(1)(e) also requires, unless another law says otherwise, that relevant logs and personal data be retained for one year to detect, investigate and remediate unauthorised access. A breach of s. 8(5) may attract a penalty extending to ₹250 crore: the Schedule to the Act, item 1.",
    gap: "Review technical and organisational security against the minimum list in Rule 6(1), including how long you keep access logs.",
    na: false
  },
  {
    id: "breach",
    text: "We have a process, if a personal data breach occurs, to intimate the Board without delay and to give the detailed follow-up within 72 hours, and to intimate each affected person without delay with the information Rule 7 requires.",
    cite: "DPDP Act, s. 8(6); DPDP Rules, 2025, r. 7. The detailed Board intimation is due within 72 hours of becoming aware, or a longer period the Board allows on a written request: r. 7(2)(b). A breach of s. 8(6) may attract a penalty extending to ₹200 crore: the Schedule, item 2.",
    gap: "Write a breach-intimation playbook that covers the Board (immediate description, then the 72-hour detail) and each affected person (the five contents in Rule 7(1)).",
    na: false
  },
  {
    id: "erasure",
    text: "We erase personal data when consent is withdrawn or as soon as it is reasonable to assume the specified purpose is no longer being served (unless a law requires us to keep it), and we cause our processors to erase it too.",
    cite: "DPDP Act, s. 8(7). A further deemed-purpose rule in s. 8(8) and Rule 8(1) (including a three-year period) applies only to the classes of Data Fiduciary set out in the Third Schedule, not automatically to every business. Do not treat that three-year period as a universal SMB duty.",
    gap: "Set retention periods tied to each purpose, and an erasure step for consent withdrawal and for when a purpose ends, unless a law requires retention. Check whether you fall within the Third Schedule before applying Rule 8(1).",
    na: false
  },
  {
    id: "contact",
    text: "We prominently publish on our website or app the business contact details of a Data Protection Officer (if we have one) or of a person who can answer questions about our processing.",
    cite: "DPDP Act, s. 8(9); DPDP Rules, 2025, r. 9 (publish this on the website or app, and repeat it in every response to a rights request). A Data Protection Officer is required for a Significant Data Fiduciary under s. 10(2)(a); other organisations publish a contact person.",
    gap: "Publish a named business contact (email is typical) on your website or app for questions about processing.",
    na: false
  },
  {
    id: "rights",
    text: "We can handle requests for a summary of the personal data we are processing and with whom it has been shared, for correction, completion, updating and erasure, and for nomination, and we publish how to make those requests.",
    cite: "DPDP Act, ss. 11, 12 and 14; DPDP Rules, 2025, r. 14(1)–(2) and (4). The access and correction/erasure rights in ss. 11–12 apply where the person has previously given consent, including consent as referred to in s. 7(a).",
    gap: "Publish how to make a request, and prepare a simple process to issue a summary, correct or erase data (unless retention is required), and record a nominee.",
    na: false
  },
  {
    id: "grievance",
    text: "We have an effective grievance-redressal mechanism, we have published a period of not more than 90 days for responding, and people can use it before they approach the Board.",
    cite: "DPDP Act, s. 8(10) and s. 13; DPDP Rules, 2025, r. 14(3) (publish on the website or app a period, not exceeding ninety days, for responding to grievances).",
    gap: "Set up a published grievance channel and a response deadline of 90 days or less. Under s. 13(3), a person must exhaust this route before approaching the Board.",
    na: false
  },
  {
    id: "children",
    text: "If we process personal data of children (anyone who has not completed 18 years), we obtain verifiable consent of the parent or lawful guardian before processing, we do not process in a way likely to have a detrimental effect on a child’s well-being, and we do not track, behaviourally monitor, or direct targeted advertising at children, unless a prescribed exemption applies.",
    cite: "DPDP Act, s. 2(f) (definition of child) and s. 9; DPDP Rules, 2025, r. 10 (verifiable consent). Section 9(4) and Rule 12 provide limited exemptions for certain classes and purposes. A breach of s. 9 may attract a penalty extending to ₹200 crore: the Schedule, item 3.",
    gap: "If you process children’s data, put verifiable parental or guardian consent in place and switch off tracking, behavioural monitoring and targeted advertising directed at children, unless a prescribed exemption clearly applies.",
    na: true,
    naLabel: "Not applicable — we do not process personal data of children"
  }
];
