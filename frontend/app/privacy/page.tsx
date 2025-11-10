'use client';

import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen bg-black text-white">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center brightness-50"
        style={{ backgroundImage: "url('/rift-bg.jpg')" }}
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-emerald-500/30 bg-black/40 backdrop-blur-md">
          <div className="max-w-4xl mx-auto px-6 py-6">
            <Link href="/" className="text-emerald-400 hover:text-emerald-300 text-sm mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-emerald-400">Privacy Policy</h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="space-y-8">
            {/* Introduction */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">Introduction</h2>
              <p className="text-gray-300 leading-relaxed">
                League Analysis AI ("we", "us", "our", or "Company") operates the League Analysis AI website. 
                This page informs you of our policies regarding the collection, use, and disclosure of personal 
                data when you use our Service and the choices you have associated with that data.
              </p>
            </section>

            {/* Data Collection */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">1. Information We Collect</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-emerald-300 mb-2">Riot Account Information</h3>
                  <p className="text-gray-300 leading-relaxed">
                    When you log in with your Riot Games account, we collect:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                    <li>Summoner name and tag</li>
                    <li>PUUID (Player Universally Unique Identifier)</li>
                    <li>Match history data</li>
                    <li>Ranked statistics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-300 mb-2">Usage Data</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We automatically collect information about your interaction with our Service:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent</li>
                    <li>IP address</li>
                    <li>Referring URL</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-300 mb-2">Cookies</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We use cookies for authentication and session management. These help us remember your login 
                    status and provide personalized experiences.
                  </p>
                </div>
              </div>
            </section>

            {/* Data Usage */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">2. How We Use Your Data</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>To provide and maintain our Service</li>
                <li>To analyze your League of Legends gameplay and generate AI-powered insights</li>
                <li>To create personalized recommendations and coaching tips</li>
                <li>To improve and optimize our Service</li>
                <li>To communicate with you about updates and changes</li>
                <li>To troubleshoot and prevent technical issues</li>
              </ul>
            </section>

            {/* Data Security */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">3. Data Security</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We take the security of your data seriously and implement industry-standard security measures, including:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>HTTPS encryption for all data transmission</li>
                <li>Secure authentication protocols</li>
                <li>Regular security audits</li>
                <li>Limited access to personal data</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                However, no method of transmission over the Internet or electronic storage is 100% secure. 
                While we strive to use commercially acceptable means to protect your data, we cannot guarantee 
                absolute security.
              </p>
            </section>

            {/* Third Party Services */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">4. Third-Party Services</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use Riot Games' API to access your League of Legends data. By using our Service, you acknowledge 
                that you are subject to Riot Games' Terms of Service and Privacy Policy.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Visit Riot Games' privacy policy at:{' '}
                <a 
                  href="https://www.riotgames.com/en/privacy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 underline"
                >
                  https://www.riotgames.com/en/privacy
                </a>
              </p>
            </section>

            {/* Data Retention */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">5. Data Retention</h2>
              <p className="text-gray-300 leading-relaxed">
                We retain your data while you have an active account with us. You may request deletion of your 
                account and associated data at any time by contacting us. We will comply with deletion requests 
                within 30 days, except where retention is required by law.
              </p>
            </section>

            {/* User Rights */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">6. Your Rights</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li><strong>Right to Access:</strong> You can request a copy of your data</li>
                <li><strong>Right to Correction:</strong> You can request correction of inaccurate data</li>
                <li><strong>Right to Deletion:</strong> You can request deletion of your data</li>
                <li><strong>Right to Restrict Processing:</strong> You can limit how we use your data</li>
                <li><strong>Right to Data Portability:</strong> You can request your data in a portable format</li>
              </ul>
            </section>

            {/* Children's Privacy */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">7. Children's Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Our Service is not intended for children under the age of 13. We do not knowingly collect 
                personally identifiable information from children under 13. If we become aware that a child 
                under 13 has provided us with personal data, we will take steps to delete such information 
                and terminate the child's account.
              </p>
            </section>

            {/* Policy Changes */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">8. Changes to This Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by 
                posting the new Privacy Policy on this page and updating the "Last Updated" date at the bottom of this page.
              </p>
            </section>

            {/* Contact */}
            <section className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">9. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-black/30 rounded-lg p-4 space-y-2 text-gray-300">
                <p><strong>Email:</strong> privacy@leagueanalysisai.com</p>
                <p><strong>Website:</strong> www.leagueanalysisai.com</p>
              </div>
            </section>

            {/* Last Updated */}
            <div className="text-center text-gray-400 text-sm">
              <p>Last Updated: November 10, 2025</p>
            </div>

            {/* Navigation */}
            <div className="flex gap-4 justify-center pt-8">
              <Link
                href="/"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
