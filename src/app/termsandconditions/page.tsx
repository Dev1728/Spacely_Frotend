import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Spacely &ndash; Terms and Conditions</h1>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">1. Introduction</h2>
        <p>
          By using Spacely&rsquo;s services (the &ldquo;Platform&rdquo;), you agree to comply with and be bound by
          these Terms and Conditions. If you do not agree with any part of these terms, please do
          not use the Platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">2. Definitions</h2>
        <ul className="list-disc pl-6">
          <li><strong>User:</strong> Anyone who uses the Spacely platform to search, book, or list a venue.</li>
          <li><strong>Venue Partner:</strong> A business or individual listing a space on Spacely for rent.</li>
          <li><strong>Premium Listing:</strong> A paid feature offering increased visibility and a &quot;Verified&quot; badge.</li>
          <li><strong>Verified Badge:</strong> A mark of trust after basic verification by the Spacely team.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">3. Use of Platform</h2>
        <ul className="list-disc pl-6">
          <li>Venue owners must ensure all information provided is accurate, including photos, amenities, availability, and pricing.</li>
          <li>Spacely reserves the right to modify, suspend, or remove any listings that are misleading or violate our policies.</li>
          <li>Users must not use the platform for unlawful activities.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">4. Venue Onboarding</h2>
        <p>Spacely is offering free onboarding to all venues.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">5. Booking and Payments</h2>
        <ul className="list-disc pl-6">
          <li>All bookings are subject to venue availability and confirmation.</li>
          <li>Spacely may act as an intermediary to facilitate communication and payments between users and venue owners.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">6. Commission & Subscription</h2>
        <ul className="list-disc pl-6">
          <li>Spacely may charge a service fee or commission on confirmed bookings (if applicable, based on chosen model).</li>
          <li>Premium listings are based on monthly or annual subscription plans, which may vary over time.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">7. Termination</h2>
        <p>Spacely reserves the right to suspend or terminate any account that violates our terms or is involved in fraudulent activity.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">8. Liability Disclaimer</h2>
        <ul className="list-disc pl-6">
          <li>Spacely is a listing and discovery platform and does not own or manage any of the venues.</li>
          <li>We are not liable for any disputes, damages, or losses arising from bookings or services between venue partners and customers.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">9. Privacy</h2>
        <ul className="list-disc pl-6">
          <li>User data is collected and stored in accordance with our Privacy Policy.</li>
          <li>We do not share personal information without consent, except as required by law.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Refund & Cancellation Policy</h2>
        <p><strong>For Venue Partners:</strong></p>
        <ul className="list-disc pl-6">
          <li>Onboarding is free for all venue partners.</li>
          <li>If you purchase a Premium Listing or Verified Badge and later decide to cancel:
            <ul className="list-inside list-disc">
              <li>Full refund within 7 days of payment, provided services (badge, promotion, etc.) haven&rsquo;t been delivered.</li>
              <li>No refund after 7 days or once services have been activated or utilized.</li>
            </ul>
          </li>
        </ul>
        <p><strong>For Users (Bookers):</strong></p>
        <ul className="list-disc pl-6">
          <li>Refund policies for users booking venues depend on the cancellation terms set by the venue.</li>
          <li>Spacely encourages clear cancellation and refund terms to be mentioned on each venue listing.</li>
        </ul>
        <p><strong>General Notes:</strong></p>
        <ul className="list-disc pl-6">
          <li>Any refund approved will be processed within 7–10 business days.</li>
          <li>Spacely reserves the right to refuse a refund if misuse or fraudulent activity is suspected.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Policy Refund Terms Deadline</h2>
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border px-4 py-2">Policy</th>
              <th className="border px-4 py-2">Refund Terms</th>
              <th className="border px-4 py-2">Deadline</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">Super Flexible</td>
              <td className="border px-4 py-2">Full refund (including Fees)</td>
              <td className="border px-4 py-2">24 hours prior to booking start time</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Very Flexible</td>
              <td className="border px-4 py-2">50% refund</td>
              <td className="border px-4 py-2">Up to 24 hours prior to booking start time</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Flexible</td>
              <td className="border px-4 py-2">100% refund</td>
              <td className="border px-4 py-2">Up to 7 calendar days prior to booking start time</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Moderate</td>
              <td className="border px-4 py-2">50% refund</td>
              <td className="border px-4 py-2">Up to 7 calendar days prior to booking start time</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Strict</td>
              <td className="border px-4 py-2">Non-Refundable</td>
              <td className="border px-4 py-2">As stated on listing</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Custom Policy (Host Specific)</td>
              <td className="border px-4 py-2">As per Host&rsquo;s custom terms</td>
              <td className="border px-4 py-2">As stated on listing</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default TermsAndConditions;
