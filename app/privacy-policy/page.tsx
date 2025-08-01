import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#1E1E1E] text-[#F5F3E9] min-h-screen">
      <header className="w-full p-4 sticky top-0 z-20 bg-[#1E1E1E]/80 backdrop-blur-sm">
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold hover:underline text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline tracking-wider mb-8">
            Privacy Policy
          </h1>

          <div className="space-y-10 text-white/80 prose prose-invert prose-p:text-white/80 prose-h2:text-cyan-300 prose-h2:font-semibold prose-h3:text-white/90 prose-strong:text-white">
            <section>
              <p>
                Word of Mouth (“Word of Mouth”, “us” or “we”) are committed to
                protecting and respecting your privacy, which includes any
                personal information that you may choose to provide us
                (“Personal Information”).
              </p>
              <p>
                This privacy statement, together with our Cookie Policy, sets
                out the basis on which any personal data we collect from you, or
                that you provide to us, will be processed by us. Please read the
                following carefully to understand our views and practices
                regarding your personal data and how we will treat it.
              </p>
              <p>
                Word of Mouth of Tower Road, Sliema SLM 1604, Malta is the data
                controller in accordance with General Data Protection Regulation
                (GDPR). We will process all Personal Information in accordance
                with GDPR.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                What Happens When You Visit Our Website?
              </h2>
              <p>
                Every time you connect to the internet, you are automatically
                assigned a unique identifying number known as an Internet
                Protocol Address (“IP Address”). This IP Address is
                automatically logged by our website. When you visit, your web
                browser may also download a copy of the webpages and a small
                text file called a “Cookie”. We also collect information from
                you when you fill out a form or where you are asked to provide
                details.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Why and How We Use Your Data
              </h2>
              <h3 className="font-semibold mt-6 mb-2">IP Addresses</h3>
              <p>
                When we log your IP Address, the data is grouped to provide us
                with statistics on visitors to the site, such as geographic
                location, how long they stay, and which pages are most viewed.
                Collecting this information allows us to administer our site,
                diagnose potential server problems, analyse visitor trends and
                statistics, and generally helps us provide you with a better
                experience.
              </p>

              <h3 className="font-semibold mt-6 mb-2">Cookies & AdWords</h3>
              <p>
                “Cookies” are small text files that are sent by websites so that
                the website can remember who you are. This website also uses the
                Google AdWords remarketing service to advertise on third-party
                websites (including Google) to previous visitors to our site.
                Any data collected will be used in accordance with our own
                privacy policy and Google’s privacy policy.
              </p>

              <h3 className="font-semibold mt-6 mb-2">
                Personal Information You Provide
              </h3>
              <p>
                Where contact details are submitted through the website, these
                are stored in our contacts database primarily to administer your
                request and provide you with the information required. This can
                include:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  General account management and processing of your
                  transactions.
                </li>
                <li>
                  To help identify you in case we need to interact with you.
                </li>
                <li>
                  To serve appropriate and tailored marketing material, in
                  accordance with your preferences.
                </li>
                <li>
                  To monitor and improve our services and carry out customer
                  research.
                </li>
                <li>
                  To enable us to comply with any legal or regulatory
                  requirements.
                </li>
              </ul>
              <p>
                You may unsubscribe from marketing communications at any time by
                sending an email to{' '}
                <a
                  href="mailto:info@wordofmouth.mt"
                  className="underline hover:text-cyan-300"
                >
                  info@wordofmouth.mt
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Data Security and Disclosure
              </h2>
              <p>
                <strong>Is your Personal Information Secure?</strong> We strive
                to protect the security of any data which you provide to us and
                will update our measures from time to time to ensure they are
                up-to-date.
              </p>
              <p className="mt-4">
                <strong>To whom may personal information be disclosed?</strong>{' '}
                Your Personal Information may be transferred or disclosed to
                trusted third parties for the processing of that information on
                our behalf, governed by a contract in the form required by law.
                Where required by law, your Personal Information may also be
                disclosed to an applicable governmental or regulatory authority.
              </p>
              <p className="mt-4">
                <strong>Retention & Disposal:</strong> We keep your information
                for as long as is necessary for the purpose for which it was
                originally obtained. We will take all necessary steps to ensure
                that the privacy of information is maintained upon disposal.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
              <p>
                You have the right to request a copy of the personal data that
                Word of Mouth holds about you and to have any inaccuracies
                corrected. Further, you may, where applicable, also have the
                right to have certain personal data rectified, blocked, or
                erased. Please address any such requests in writing to{' '}
                <a
                  href="mailto:info@wordofmouth.mt"
                  className="underline hover:text-cyan-300"
                >
                  info@wordofmouth.mt
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Third-Party Websites
              </h2>
              <p>
                This website may contain hypertext links to third-party
                websites. Word of Mouth has no control whatsoever over such
                websites. If you use a link to leave our website, we cannot be
                responsible for the protection and privacy of any information
                which you might provide. Use caution and carefully examine any
                third-party privacy policy.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
