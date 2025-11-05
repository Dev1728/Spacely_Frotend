import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto p-6">
      {/* Privacy Policy Title */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-6">Privacy Policy</h1>
        <p className="text-lg leading-relaxed mb-6">
          Welcome to Spacely. Your privacy is important to us. This Privacy Policy explains how we collect, use,
          share, and protect your information when you use our website, mobile app, and services (collectively, the &quot;Platform&quot;).
        </p>
      </section>

      {/* Information We Collect Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">1. Information We Collect</h2>
        <p className="text-lg leading-relaxed mb-4">
          We collect the following types of information when you use Spacely:
        </p>
        <div className="ml-6">
          <h3 className="text-xl font-semibold">a. Personal Information</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Name, email address, phone number</li>
            <li>Payment details (processed via secure third-party processors)</li>
            <li>Profile information and photo (if provided)</li>
          </ul>

          <h3 className="text-xl font-semibold">b. Usage Data</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>IP address, browser type, device information</li>
            <li>Pages visited, clicks, time spent on site</li>
            <li>Location data (if you allow it)</li>
          </ul>

          <h3 className="text-xl font-semibold">c. Content You Provide</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Listings you create</li>
            <li>Photos and descriptions</li>
            <li>Messages sent through our platform</li>
          </ul>
        </div>
      </section>

      {/* How We Use Your Information Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">2. How We Use Your Information</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>Provide and improve our services</li>
          <li>Facilitate bookings and transactions</li>
          <li>Communicate with you (support, updates, promotions)</li>
          <li>Detect and prevent fraud or abuse</li>
          <li>Personalize your experience on Spacely</li>
        </ul>
      </section>

      {/* How We Protect Your Data Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">4. How We Protect Your Data</h2>
        <p className="text-lg leading-relaxed mb-6">
          We implement reasonable administrative, technical, and physical safeguards to protect your data.
          However, no system is 100% secure. You’re responsible for safeguarding your own login credentials.
        </p>
      </section>

      {/* Cookies & Tracking Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">5. Cookies & Tracking</h2>
        <p className="text-lg leading-relaxed mb-6">
          We use cookies and similar technologies to:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li>Keep you logged in</li>
          <li>Analyze website performance</li>
          <li>Personalize content</li>
        </ul>
        <p className="text-lg leading-relaxed mb-6">
          You can manage your cookie settings through your browser.
        </p>
      </section>

      {/* International Users Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">6. International Users</h2>
        <p className="text-lg leading-relaxed mb-6">
          If you are outside of the country where our servers are based, please note that your information may
          be transferred, processed, and stored in a different jurisdiction.
        </p>
      </section>

      {/* Children's Privacy Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">7. Children&apos;s Privacy</h2>
        <p className="text-lg leading-relaxed mb-6">
          Spacely is not intended for users under the age of 13 (or 16 in certain regions). We do not knowingly
          collect data from children.
        </p>
      </section>

      {/* Your Rights & Choices Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">8. Your Rights & Choices</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>Access or delete your personal information</li>
          <li>Correct inaccurate data</li>
          <li>Object to certain data uses</li>
          <li>Withdraw consent</li>
        </ul>
      </section>

      {/* Updates to This Policy Section */}
      <section>
        <h2 className="text-3xl font-semibold mb-4">9. Updates to This Policy</h2>
        <p className="text-lg leading-relaxed mb-6">
          We may update this Privacy Policy from time to time. Changes will be posted here, with the updated
          date. Continued use of Spacely means you accept the new terms.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
