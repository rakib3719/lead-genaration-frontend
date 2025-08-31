'use client'
import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="privacy-policy-container">
      <header className="privacy-header">
        <h1>Privacy Policy</h1>
     
      </header>

      <div className="privacy-content">
        <section className="intro-section">
          <p>
            FlameQuencher.com ("we," "us," or "our") operates a lead generation website at www.flamequencher.com (the "Website"). 
            We are committed to protecting the privacy of our visitors, users, and clients. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard personal information when you visit our Website or use our services to request plumbing quotes 
            or receive leads as a client. By using the Website, you consent to this Privacy Policy and our Terms of Service.
          </p>
        </section>

        <div className="policy-sections">
          <Section title="1. Information We Collect">
            <p>We collect the following types of personal information:</p>
            <SubSection title="Personal Data from Visitors:">
              <ul>
                <li><strong>Contact Information:</strong> Name, email address, phone number, zip code, and service type (e.g., plumbing repair) when you submit a quote request form.</li>
                <li><strong>Usage Data:</strong> IP address, browser type, device information, pages visited, and time spent on the Website, collected via cookies and analytics tools (e.g., Google Analytics).</li>
              </ul>
            </SubSection>
            <SubSection title="Personal Data from Clients:">
              <ul>
                <li><strong>Business Information:</strong> Company name, contact details, service area (e.g., zip codes), and payment information when you sign up to receive leads.</li>
              </ul>
            </SubSection>
            <SubSection title="Non-Personal Data:">
              <ul>
                <li>Aggregated data (e.g., website traffic statistics) that does not identify individuals.</li>
              </ul>
            </SubSection>
          </Section>

          <Section title="2. How We Collect Information">
            <ul>
              <li><strong>Directly from You:</strong> When you complete our lead generation form (e.g., requesting a plumbing quote) or sign up as a client to receive leads.</li>
              <li><strong>Automatically:</strong> Through cookies, web beacons, and analytics tools when you interact with the Website.</li>
              <li><strong>Third Parties:</strong> From advertising platforms (e.g., Google Ads, Facebook Ads) or CRM tools (e.g., HubSpot) used to generate and manage leads.</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use personal information for the following purposes:</p>
            <ul>
              <li><strong>Lead Generation:</strong> To connect visitors with plumbers by sharing lead details (name, phone, email, zip code, service type) with our paying clients.</li>
              <li><strong>Service Delivery:</strong> To distribute leads to clients based on agreed criteria (e.g., zip code, service type) and manage client accounts.</li>
              <li><strong>Marketing:</strong> To send promotional emails or newsletters (with your consent) about plumbing services or our offerings. You may opt out at any time.</li>
              <li><strong>Website Improvement:</strong> To analyze usage data and improve the Website's functionality and user experience.</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws (e.g., GDPR, CCPA) and respond to legal requests.</li>
            </ul>
          </Section>

          <Section title="4. How We Share Your Information">
            <ul>
              <li><strong>With Clients (Plumbers):</strong> We share visitor lead data (name, phone, email, zip code, service type) with paying clients (plumbers) to fulfill quote requests. Leads may be exclusive (one client) or shared (multiple clients), as agreed.</li>
              <li><strong>Third-Party Service Providers:</strong> We share data with trusted providers for:
                <ul>
                  <li>Website hosting (e.g., SiteGround)</li>
                  <li>Analytics (e.g., Google Analytics)</li>
                  <li>CRM and lead management (e.g., HubSpot, Zapier)</li>
                  <li>Payment processing (e.g., Stripe, PayPal)</li>
                  <li>Advertising (e.g., Google Ads, Facebook Ads)</li>
                </ul>
              </li>
              <li><strong>Legal Requirements:</strong> We may disclose data to comply with legal obligations, such as court orders or data protection laws.</li>
            </ul>
          </Section>

          <Section title="5. Your Data Protection Rights">
            <p>Depending on your location, you may have the following rights:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of your personal data.</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data.</li>
              <li><strong>Deletion:</strong> Request deletion of your data (subject to legal obligations).</li>
              <li><strong>Opt-Out:</strong> Opt out of marketing communications or data sharing (e.g., CCPA's "Do Not Sell My Personal Information" right).</li>
              <li><strong>Restriction:</strong> Restrict processing of your data under certain conditions (e.g., GDPR).</li>
            </ul>
            <p>To exercise these rights, contact us at support@flamequencher.com. We will respond within 30 days (or as required by law, e.g., one month for CCPA).</p>
          </Section>

          <Section title="6. Cookies and Tracking Technologies">
            <ul>
              <li>We use cookies to enhance user experience, analyze traffic, and serve targeted ads.</li>
              <li>You can manage cookie preferences via your browser settings or our cookie consent banner (for EU visitors, per GDPR and ePrivacy Directive).</li>
              <li>Third-party services like Google Analytics may place cookies to track usage. See their privacy policies for details.</li>
            </ul>
          </Section>

          <Section title="7. Data Security">
            <ul>
              <li>We use industry-standard security measures (e.g., SSL encryption, secure hosting) to protect your data.</li>
              <li>However, no online system is 100% secure. We are not liable for unauthorized access beyond our control.</li>
            </ul>
          </Section>

          <Section title="8. Data Retention">
            <ul>
              <li>Visitor lead data is retained for 6 months or as needed to fulfill services, unless deletion is requested.</li>
              <li>Client data is retained for the duration of our agreement and up to 1 year after termination, unless otherwise required by law.</li>
              <li>Usage data is retained for 12 months for analytics purposes.</li>
            </ul>
          </Section>

          <Section title="9. Third-Party Links">
            <p>The Website may contain links to third-party sites (e.g., plumber websites). We are not responsible for their privacy practices. Review their policies before sharing data.</p>
          </Section>

          <Section title="10. Children's Privacy">
            <p>Our services are not directed to individuals under 16. We do not knowingly collect data from minors. If you believe we have such data, contact us to request deletion.</p>
          </Section>

          <Section title="11. Compliance with Privacy Laws">
            <p>We comply with:</p>
            <ul>
              <li><strong>GDPR (EU):</strong> Includes consent for data processing and rights to access, correct, or delete data.</li>
              <li><strong>CCPA/CPRA (California):</strong> Includes "Do Not Sell My Personal Information" rights and annual policy updates.</li>
              <li><strong>CalOPPA (California):</strong> Requires a clear privacy policy for websites collecting personal data.</li>
              <li><strong>CAN-SPAM:</strong> Allows users to opt out of marketing emails.</li>
              <li><strong>PIPEDA (Canada):</strong> Ensures transparency in data handling.</li>
            </ul>
          </Section>

          <Section title="12. Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy to reflect changes in our practices or legal requirements. 
              Updates will be posted on this page with a revised "Last Updated" date. We will notify you of 
              significant changes via email or a Website notice.
            </p>
          </Section>

          <Section title="13. Contact Us">
            <p>For questions or to exercise your data rights, contact us at:</p>
            <div className="contact-details">
              <p><strong>Email:</strong> support@flamequencher.com</p>
              <p><strong>Address:</strong> PO Box 719, Templeton, CA 93465</p>
            </div>
          </Section>
        </div>
      </div>

      <style jsx>{`
        .privacy-policy-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
        }
        
        .privacy-header {
          text-align: center;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 2px solid #eaeaea;
        }
        
        .privacy-header h1 {
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }
        
        .effective-date, .last-updated {
          color: #7f8c8d;
          margin: 0.25rem 0;
          font-size: 0.9rem;
        }
        
        .intro-section {
          margin-bottom: 2rem;
          padding: 1rem;
          background-color: #f8f9fa;
          border-radius: 5px;
        }
        
        .policy-sections {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        
        .section {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          padding: 1.5rem;
        }
        
        .section h2 {
          color: #2c3e50;
          margin-top: 0;
          margin-bottom: 1rem;
          font-size: 1.4rem;
        }
        
        .subsection {
          margin: 1rem 0;
        }
        
        .subsection h3 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          color: #34495e;
        }
        
        ul {
          padding-left: 1.5rem;
        }
        
        li {
          margin-bottom: 0.5rem;
        }
        
        .contact-details {
          background-color: #f8f9fa;
          padding: 1rem;
          border-radius: 5px;
        }
        
        @media (max-width: 768px) {
          .privacy-policy-container {
            padding: 1rem;
          }
          
          .section {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

// Helper components for better organization
function Section({ title, children }) {
  return (
    <div className="section">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function SubSection({ title, children }) {
  return (
    <div className="subsection">
      <h3>{title}</h3>
      {children}
    </div>
  );
}