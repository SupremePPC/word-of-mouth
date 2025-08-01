import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsAndConditionsPage() {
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
            Terms & Conditions
          </h1>

          <div className="space-y-10 text-white/80 prose prose-invert prose-p:text-white/80 prose-h2:text-cyan-300 prose-h2:font-semibold prose-h3:text-white/90 prose-strong:text-white">
            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Promotional Offers
              </h2>
              <p>
                These terms and conditions (“Terms”) apply to all promotional
                offers provided by Word of Mouth (“the Company”). By
                participating in any promotional offer, you agree to be bound by
                these Terms. Please read them carefully before availing of any
                promotions.
              </p>

              <h3 className="font-semibold mt-6 mb-2">General Conditions:</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  All promotional offers are subject to availability and may be
                  withdrawn, suspended, or amended at the Company’s discretion.
                </li>
                <li>
                  Promotional offers cannot be exchanged for cash or any other
                  alternative.
                </li>
              </ul>

              <h3 className="font-semibold mt-6 mb-2">
                Exclusivity of Offers:
              </h3>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  Unless otherwise stated, promotional offers cannot be used in
                  conjunction with any other discounts, promotions, or special
                  offers.
                </li>
                <li>
                  Only one promotional offer can be applied per transaction.
                </li>
              </ul>

              <h3 className="font-semibold mt-6 mb-2">Eligibility:</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  Promotional offers are valid only for eligible participants as
                  specified in the offer details.
                </li>
                <li>
                  The Company reserves the right to verify the eligibility of
                  participants and may disqualify any individual found to be in
                  violation of these Terms.
                </li>
              </ul>

              <h3 className="font-semibold mt-6 mb-2">Duration:</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  Each promotional offer will have a specified validity period.
                  Offers must be availed of within this period to be considered
                  valid.
                </li>
                <li>
                  The Company reserves the right to end or extend any
                  promotional offer at any time without prior notice.
                </li>
              </ul>

              <h3 className="font-semibold mt-6 mb-2">Fraudulent Activity:</h3>
              <p>
                The Company reserves the right to withhold or void any
                promotional benefits in cases of suspected fraud,
                misrepresentation, or violation of these Terms. Any abuse of
                promotional offers may result in the disqualification of the
                participant from future promotions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Gift Voucher Redemption
              </h2>
              <p>
                Word of Mouth monetary gift vouchers are valid only for use at
                our Sliema location. These vouchers can be used to pay for food
                and beverages available at Word of Mouth. Vouchers are
                non-refundable and are valid for 6 months from the date of
                issue.
              </p>

              <h3 className="font-semibold mt-6 mb-2">
                Redemption Restrictions:
              </h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Gift vouchers may not be redeemed for cash.</li>
                <li>
                  Gift vouchers may not be used for catering services, online
                  orders, or delivery services.
                </li>
              </ul>

              <h3 className="font-semibold mt-6 mb-2">
                Lost or Stolen Vouchers:
              </h3>
              <p>
                Word of Mouth is not responsible for lost, stolen, damaged, or
                unauthorized use of gift vouchers. Keep your voucher safe as it
                is equivalent to cash.
              </p>

              <h3 className="font-semibold mt-6 mb-2">
                Use with Other Promotions:
              </h3>
              <p>
                Word of Mouth monetary gift vouchers may not be combined with
                other promotions or discounts unless explicitly stated.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">General Terms</h2>
              <p>
                <strong>Modification of Terms:</strong> The Company reserves the
                right to modify these Terms at any time. Any changes will be
                effective immediately upon posting on the Company’s website or
                other relevant platforms.
              </p>
              <p className="mt-4">
                By participating in any promotional offer or using a gift
                voucher, you acknowledge that you have read, understood, and
                agree to abide by these Terms and Conditions. If you do not
                agree with any part of these Terms, please refrain from
                participating. For any queries or concerns, please contact{' '}
                <a
                  href="mailto:info@wordofmouth.mt"
                  className="underline hover:text-cyan-300"
                >
                  info@wordofmouth.mt
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
