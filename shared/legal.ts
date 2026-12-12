/**
 * The legal consent contract.
 *
 * Consent is versioned, not a boolean. A user who accepted an older version of
 * the Terms or the Privacy Policy is asked again when either version changes,
 * and every acceptance is kept as its own record.
 *
 * The versions live here so the browser, the server and the database migration
 * all agree on the values they compare. Changing a version is a deliberate
 * release decision: it invalidates every current acceptance and re-gates the
 * platform until the user accepts the new text.
 */

import { BUSINESS_EMAIL, businessLocation } from './contact.ts';

/**
 * The current consent versions.
 *
 * The Terms & Conditions published at `TERMS_PATH` were supplied and approved
 * by the operator on 2026-11-04, and the version below identifies that
 * document. Changing it is a deliberate release decision: it invalidates every
 * current acceptance and re-gates the platform until the user accepts the new
 * text.
 */
export const TERMS_VERSION = '2026-11-04';

/**
 * The approved Terms & Conditions.
 *
 * This is the operator-supplied document, reproduced as the published
 * structure of sections. `approved` is the operational switch that opens the
 * consent gate and publishes the page; it stays false until the real document
 * is populated, so the platform can never be opened by a placeholder.
 */
export const TERMS_DOCUMENT: {
  approved: boolean;
  sections: ReadonlyArray<{ heading: string; body: string }>;
} = {
  approved: true,
  sections: [
    {
      heading: 'Aionvia — Terms of Service',
      body: `Last Updated: November 4, 2026
Effective Date: November 4, 2026`,
    },
    {
      heading: '1. Acceptance of Terms',
      body: `Welcome to Aionvia.

These Terms of Service govern your access to and use of the Aionvia platform, website, applications, and related services.

By creating an account, accessing the platform, or using its services, you acknowledge that you have read and understood these Terms.

If you do not agree with these Terms, you must discontinue using the platform.`,
    },
    {
      heading: '2. About Aionvia',
      body: `Aionvia is an AI-powered career development platform designed to help users improve their professional profiles, prepare for employment opportunities, and develop career-related skills.

Our services may include:

• AI-powered CV analysis and optimization.
• Job description analysis and job matching.
• Tailored CV generation.
• Cover letter generation and management.
• Career roadmaps and learning recommendations.
• Skills assessment and development recommendations.
• Interview preparation and evaluation.
• Career guidance and professional development tools.

Features may change, improve, or become unavailable as the platform evolves.`,
    },
    {
      heading: '3. Account Registration and Security',
      body: `To access certain features, you may need to create an account.

You agree to:

• Provide accurate and up-to-date registration information.
• Maintain the confidentiality of your login credentials.
• Keep your account information updated.
• Notify us if you suspect unauthorized access to your account.
• Avoid sharing your account with unauthorized individuals.

You are responsible for activities conducted through your account, subject to applicable law.

We reserve the right to restrict or suspend accounts involved in abuse, fraud, security violations, or breaches of these Terms.`,
    },
    {
      heading: '4. Acceptable Use',
      body: `You agree to use Aionvia only for lawful and legitimate purposes.

You must not:

• Use the platform for fraudulent or deceptive activities.
• Upload malicious files, malware, or harmful content.
• Attempt to access other users' accounts or private information.
• Exploit vulnerabilities or interfere with platform security.
• Reverse engineer or attempt to extract protected platform source code, except where applicable law permits.
• Abuse, overload, or disrupt platform infrastructure.
• Use the platform to violate third-party intellectual property rights.
• Misrepresent AI-generated documents or qualifications as verified credentials.

We may investigate violations and take appropriate action.`,
    },
    {
      heading: '5. AI-Generated Content and Limitations',
      body: `Aionvia uses artificial intelligence to generate analyses, recommendations, documents, and other career-related outputs.

You acknowledge that:

• AI-generated results may contain inaccuracies or incomplete information.
• Recommendations are informational and are not guarantees of employment.
• AI-generated CVs and cover letters must be reviewed before submission.
• You are responsible for verifying the accuracy of all submitted information.
• AI-generated career recommendations do not replace professional advice.
• AI systems may occasionally become unavailable or produce unexpected results.

You must not rely on AI-generated content as the sole basis for important employment or professional decisions.`,
    },
    {
      heading: '6. User Content and Uploaded Documents',
      body: `You retain ownership of the documents and information you upload to Aionvia, subject to any third-party rights.

By uploading content, you grant Aionvia the limited permission necessary to:

• Store and process your submitted information.
• Analyze your CV and job descriptions.
• Generate customized career documents.
• Provide the features you request.
• Maintain and secure your account and associated services.

You confirm that you have the necessary rights and permissions to upload the content.

We do not claim ownership of your original CV, personal documents, or independently created content.

You are responsible for maintaining copies of important documents.`,
    },
    {
      heading: '7. Intellectual Property',
      body: `The Aionvia platform, including its branding, logos, design, software, interface, and original platform materials, is protected by applicable intellectual property laws.

You may not copy, reproduce, distribute, or commercially exploit protected platform materials without prior authorization.

Your uploaded documents remain yours, subject to any applicable third-party rights.

Ownership and permitted use of AI-generated outputs are subject to applicable law and any relevant third-party service terms.`,
    },
    {
      heading: '8. Third-Party Services',
      body: `Aionvia may rely on third-party services and providers to operate certain features.

These may include:

• AI model providers.
• Cloud hosting and infrastructure providers.
• Authentication and database services.
• File storage services.
• External learning resources and integrations.

Third-party services may have their own terms and privacy policies.

We are not responsible for independent third-party services beyond our control.`,
    },
    {
      heading: '9. Service Availability',
      body: `We aim to provide reliable and secure access to Aionvia.

However, we do not guarantee uninterrupted or error-free availability.

Services may be temporarily unavailable due to:

• Maintenance and upgrades.
• Infrastructure failures.
• Third-party provider interruptions.
• Security incidents.
• Circumstances beyond our reasonable control.

We may modify, suspend, or discontinue features when necessary.`,
    },
    {
      heading: '10. Privacy and Personal Data',
      body: `Your privacy matters to us.

Personal information and uploaded documents are handled according to our Privacy Policy.

We may process information necessary to:

• Operate your account.
• Provide requested AI-powered services.
• Store your documents and application packages.
• Maintain platform security.
• Improve service reliability.

We aim to apply appropriate technical and organizational safeguards to protect personal information.

Please review our Privacy Policy for further details about data collection, processing, retention, and your rights.`,
    },
    {
      heading: '11. Account Suspension and Termination',
      body: `You may stop using Aionvia at any time.

We may suspend or restrict access when reasonably necessary to:

• Address security threats.
• Investigate suspected fraud or abuse.
• Enforce these Terms.
• Comply with legal obligations.

Where appropriate and legally permitted, we will provide notice of significant restrictions.

Account deletion and associated data handling are governed by our Privacy Policy and applicable legal requirements.`,
    },
    {
      heading: '12. Limitation of Liability',
      body: `To the maximum extent permitted by applicable law, Aionvia shall not be liable for indirect, incidental, special, or consequential damages arising from your use of the platform.

We do not guarantee:

• Employment or job offers.
• Interview invitations.
• Recruitment success.
• Accuracy of every AI-generated recommendation.
• Acceptance of generated CVs or cover letters by employers.

Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.`,
    },
    {
      heading: '13. Changes to These Terms',
      body: `We may update these Terms when necessary to reflect changes in our services, technology, or legal obligations.

When material changes occur, we will take reasonable steps to notify users.

Where required, users will be asked to review and accept the updated Terms before continuing to use affected services.

Each version will have an identifiable version number and effective date.`,
    },
    {
      heading: '14. Governing Law',
      body: `These Terms shall be interpreted in accordance with applicable laws.

The applicable governing law and dispute resolution arrangements must be specified in the final legally approved version before publication.`,
    },
    {
      heading: '15. Contact Information',
      body: `For questions, complaints, or requests concerning these Terms, please contact the Aionvia platform administration through the official contact channels published on our website.

By using Aionvia, you acknowledge that you have read and understood these Terms of Service.`,
    },
  ],
};

export function hasApprovedTerms(): boolean {
  return TERMS_DOCUMENT.approved && TERMS_DOCUMENT.sections.length > 0 &&
    TERMS_DOCUMENT.sections.every((section) => section.heading.trim() && section.body.trim());
}

/**
 * The Refund Policy published at `/refund-policy`.
 *
 * This is a business policy, not a rewrite of the Terms. It describes how a
 * refund request is reviewed, how an approved refund is paid, and which
 * statutory rights are unaffected.
 *
 * The platform stopped selling on 9 December 2026: subscriptions and AI credit
 * packs were withdrawn and everything is free. The policy therefore describes
 * a free service rather than a way of selling, keeps a route for anyone who
 * paid before that date, and does not promise a refund it cannot pay.
 *
 * The contact address and the business location are interpolated from
 * `shared/contact.ts`, so the policy can never name an address the business
 * does not publish.
 */
export const REFUND_POLICY_VERSION = '2026-12-12';

export const REFUND_POLICY: {
  approved: boolean;
  updated: string;
  sections: ReadonlyArray<{ heading: string; body: string }>;
  sectionsAr: ReadonlyArray<{ heading: string; body: string }>;
} = {
  approved: true,
  updated: 'December 12, 2026',
  sections: [
    {
      heading: 'Scope',
      body: `Aionvia is free to use. There is no paid plan, no credit pack and no checkout, so there is nothing on the platform to pay for and nothing to refund.

This page exists because paid subscriptions and AI credit packs were sold until 9 December 2026. It says what that means for anyone who paid before then, and how to reach us about a charge you do not recognise.

It does not replace your statutory rights under the applicable consumer-protection law. Where those rights give you a stronger remedy than this page describes, those rights apply.`,
    },
    {
      heading: 'What Aionvia costs today',
      body: `Everything on Aionvia is included at no charge: the roadmap, the skills and evidence tracking, the CV studio, the interview practice, the learning and opportunity catalogues and the AI guidance.

• There is no subscription to buy and none to cancel.
• There are no AI credit packs. AI features are part of the free service.
• No card details are collected, and no payment method is stored for you.
• Nothing renews, because there is no charge to renew.

A charge cannot arise from using the platform.`,
    },
    {
      heading: 'If you paid before 9 December 2026',
      body: `Paid subscriptions and AI credit packs were sold through XPay until 9 December 2026. Records of those purchases are kept, so we can identify a payment you made.

If you bought a subscription or a credit pack before that date and you want the matter looked at, write to ${BUSINESS_EMAIL} from the email address on your Aionvia account and tell us the date and the amount. If you have the XPay payment or order reference, include it: it makes the payment easier to find. We will look at the purchase and answer you.

Do not send a full card number or a password. We do not ask for new card details in order to look at a past payment.

Your statutory rights are unaffected by anything on this page, and they do not expire because the paid option has been withdrawn.`,
    },
    {
      heading: 'A charge you do not recognise',
      body: `If a charge appears that names Aionvia or XPay and you do not recognise it, write to ${BUSINESS_EMAIL} with the date and the amount so we can identify it and tell you what it is.

Raising a dispute with your bank or card issuer does not prevent you from contacting us, and contacting us does not limit your right to dispute a charge.

No new charge can come from Aionvia after 9 December 2026: the platform has no payment step left.`,
    },
    {
      heading: 'Contact',
      body: `The business behind Aionvia is located in ${businessLocation()}.

The business email address is ${BUSINESS_EMAIL}, and it handles questions about past payments, billing disputes and privacy requests.

The Business Information page, the Terms & Conditions and this page are public and can be read without creating an account.`,
    },
  ],
  sectionsAr: [
    {
      heading: 'نطاق هذه الصفحة',
      body: `استخدام Aionvia مجاني. لا توجد باقة مدفوعة ولا حزمة رصيد ولا صفحة دفع، فلا شيء يُدفع مقابله على المنصة ولا شيء يُرد.

هذه الصفحة موجودة لأن الاشتراكات المدفوعة وحزم رصيد الذكاء الاصطناعي كانت تُباع حتى 9 ديسمبر 2026. وهي توضح ما يعنيه ذلك لمن دفع قبل هذا التاريخ، وكيف يصل إلينا بشأن خصم لا يتعرف عليه.

ولا تحل هذه الصفحة محل حقوقك القانونية بموجب قانون حماية المستهلك المعمول به. وإذا منحتك تلك الحقوق علاجًا أقوى مما هو مذكور هنا، فإن تلك الحقوق هي التي تُطبق.`,
    },
    {
      heading: 'ما تكلفته Aionvia اليوم',
      body: `كل ما في Aionvia متاح دون مقابل: خارطة الطريق، ومتابعة المهارات والأدلة، واستوديو السيرة الذاتية، والتدريب على المقابلات، وكتالوجا التعلّم والفرص، والإرشاد بالذكاء الاصطناعي.

• لا يوجد اشتراك تشتريه ولا اشتراك تلغيه.
• لا توجد حزم رصيد للذكاء الاصطناعي. ميزات الذكاء الاصطناعي جزء من الخدمة المجانية.
• لا نطلب بيانات بطاقة، ولا نحفظ لك وسيلة دفع.
• لا شيء يتجدد، لأنه لا توجد دفعة تُجدد.

ولا يمكن أن ينشأ أي خصم من استخدام المنصة.`,
    },
    {
      heading: 'إذا دفعت قبل 9 ديسمبر 2026',
      body: `كانت الاشتراكات المدفوعة وحزم رصيد الذكاء الاصطناعي تُباع عبر XPay حتى 9 ديسمبر 2026. وسجلات تلك المشتريات محفوظة، ويمكننا بها تحديد الدفعة التي دفعتها.

إذا اشتريت اشتراكًا أو حزمة رصيد قبل هذا التاريخ وتريد النظر في الأمر، راسلنا على ${BUSINESS_EMAIL} من البريد الإلكتروني المسجل في حساب Aionvia، واذكر التاريخ والمبلغ. وإذا كان لديك مرجع الدفع أو الطلب لدى XPay فأرفقه، فهو يسهّل العثور على الدفعة. وسننظر في المشترى ونرد عليك.

لا ترسل رقم بطاقة كاملًا ولا كلمة مرور. ولا نطلب بيانات بطاقة جديدة للنظر في دفعة سابقة.

وحقوقك القانونية لا تتأثر بما في هذه الصفحة، ولا تسقط بسبب إيقاف الخيار المدفوع.`,
    },
    {
      heading: 'خصم لا تتعرف عليه',
      body: `إذا ظهر خصم باسم Aionvia أو XPay ولا تتعرف عليه، راسلنا على ${BUSINESS_EMAIL} بالتاريخ والمبلغ حتى نتمكن من تحديده وإخبارك بما هو.

ورفع اعتراض لدى البنك أو جهة إصدار البطاقة لا يمنعك من التواصل معنا، والتواصل معنا لا يحد من حقك في الاعتراض على الخصم.

ولا يمكن أن يصدر خصم جديد من Aionvia بعد 9 ديسمبر 2026، فلم تبقَ على المنصة أي خطوة دفع.`,
    },
    {
      heading: 'التواصل',
      body: `النشاط التجاري خلف Aionvia يقع في ${businessLocation()}.

البريد الإلكتروني الرسمي هو ${BUSINESS_EMAIL}، وهو الذي يتولى الأسئلة عن المدفوعات السابقة ونزاعات الفوترة وطلبات الخصوصية.

صفحة المعلومات التجارية والشروط والأحكام وهذه الصفحة متاحة للعامة ويمكن قراءتها دون إنشاء حساب.`,
    },
  ],
};

export function hasApprovedRefundPolicy(): boolean {
  return REFUND_POLICY.approved && REFUND_POLICY.sections.length > 0 &&
    REFUND_POLICY.sections.every((section) => section.heading.trim() && section.body.trim());
}

/** The current version identifier for the existing Privacy Policy. */
export const PRIVACY_VERSION = '2026-11-03';

/** The canonical public path of the Terms & Conditions. */
export const TERMS_PATH = '/terms';

/** The canonical public path of the Privacy Policy. */
export const PRIVACY_PATH = '/privacy';

/** The canonical public path of the Refund Policy. */
export const REFUND_PATH = '/refund-policy';

/** The canonical public path of the Business Information page. */
export const BUSINESS_INFORMATION_PATH = '/business-information';

/** The consent vocabulary stored in public.user_consents.status. */
export type ConsentRecordStatus = 'accepted' | 'withdrawn';

/** How the acceptance happened. */
export type ConsentSource = 'registration' | 'reconsent' | 'settings';

/** One consent acceptance, as stored. */
export interface ConsentRecord {
  id: string;
  userId: string;
  termsVersion: string;
  privacyVersion: string;
  status: ConsentRecordStatus;
  source: ConsentSource | string;
  acceptedAt: string;
  createdAt: string;
}

/** Everything the client needs to decide whether to show the consent gate. */
export interface ConsentState {
  /** The version the user must accept right now. */
  termsVersion: string;
  /** The version the user must accept right now. */
  privacyVersion: string;
  /** True only after the operator supplies and approves Terms content. */
  termsAvailable: boolean;
  /** True when the user's newest acceptance covers both current versions. */
  accepted: boolean;
  /** The newest acceptance, if there is one. */
  current: ConsentRecord | null;
  /** The full history, newest first. */
  history: ConsentRecord[];
  /** The public paths the UI must link to. */
  termsPath: string;
  privacyPath: string;
}

/**
 * True when an acceptance covers the versions that are current now.
 *
 * A withdrawn record is never current, even when its versions match.
 */
export function isCurrentConsent(
  record: Pick<ConsentRecord, 'termsVersion' | 'privacyVersion' | 'status'> | null | undefined,
  termsVersion: string = TERMS_VERSION,
  privacyVersion: string = PRIVACY_VERSION
): boolean {
  if (!record) return false;
  return (
    record.status === 'accepted' &&
    record.termsVersion === termsVersion &&
    record.privacyVersion === privacyVersion
  );
}

/** The empty state used before a request resolves. */
export function emptyConsentState(): ConsentState {
  return {
    termsVersion: TERMS_VERSION,
    privacyVersion: PRIVACY_VERSION,
    termsAvailable: hasApprovedTerms(),
    accepted: false,
    current: null,
    history: [],
    termsPath: TERMS_PATH,
    privacyPath: PRIVACY_PATH,
  };
}
