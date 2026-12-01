import React, { useState } from 'react';
import '../Styles/E2bDictionaryPrivacyTerms.css';

const mail = <a href="mailto:mnhmasum@gmail.com">mnhmasum@gmail.com</a>;

function E2bDictionaryPrivacyTerms() {
   const [tab, setTab] = useState('privacy');

   return (
      <main className="e2b-legal">
         <div className="e2b-legal-container">
            <header className="e2b-legal-header">
               <h1>English to Bangla Dictionary</h1>
               <p>Application ID: <strong>com.artifactslab.dictionary</strong> | Developer: <strong>ArtifactsLab</strong></p>
               <p>Last Updated: May 2024</p>
               <div className="e2b-legal-tabs" role="tablist" aria-label="Legal information">
                  <button type="button" role="tab" id="privacy-tab" aria-controls="privacy-panel" aria-selected={tab === 'privacy'} className={tab === 'privacy' ? 'active' : ''} onClick={() => setTab('privacy')}>Privacy Policy</button>
                  <button type="button" role="tab" id="terms-tab" aria-controls="terms-panel" aria-selected={tab === 'terms'} className={tab === 'terms' ? 'active' : ''} onClick={() => setTab('terms')}>Terms &amp; Conditions</button>
               </div>
            </header>

            <section id="privacy-panel" role="tabpanel" aria-labelledby="privacy-tab" hidden={tab !== 'privacy'}>
               <h2>Privacy Policy</h2>
               <p>This Privacy Policy applies to the <strong>English to Bangla Dictionary</strong> mobile application (hereinafter referred to as the &quot;Application&quot;, &quot;App&quot;, or &quot;Service&quot;), developed and operated by <strong>ArtifactsLab / Nazmul Hasan Masum</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). This policy explains how we collect, use, disclose, and protect your information when you use our Application available on the Google Play Store.</p>
               <div className="e2b-highlight"><strong>Google Play Compliance Summary:</strong> We respect your privacy. This Application collects minimal personal data required for user authentication, analytics, notifications, and ad personalization. We do not sell your personal data to third parties.</div>
               <h3>1. Information We Collect</h3>
               <p>We collect several types of information from and about users of our Application:</p>
               <ul>
                  <li><strong>Account Information:</strong> When you register or log into an account via Email/Password or Google Sign-In, we collect your name, email address, and authentication credentials through Firebase Authentication.</li>
                  <li><strong>User Content &amp; Preferences:</strong> Your saved favorite words, search history, custom notes, and theme preferences (e.g., Dark Mode) are stored locally on your device to enable core offline dictionary features.</li>
                  <li><strong>Device &amp; Usage Data:</strong> We automatically collect information about how you interact with our App (e.g., screens viewed, buttons clicked) and standard device information via Firebase Analytics.</li>
                  <li><strong>Push Notification Identifiers:</strong> We collect Firebase Cloud Messaging (FCM) registration tokens to deliver push notifications, daily word updates, and service alerts.</li>
                  <li><strong>Ad Identifiers &amp; Advertising Data:</strong> Third-party advertising networks (Google AdMob) may process non-sensitive device identifiers, IP addresses, and interaction metrics to serve relevant advertisements.</li>
               </ul>
               <h3>2. How We Use Your Information</h3>
               <p>We use the collected information for the following legitimate business purposes:</p>
               <ul>
                  <li>To provide, maintain, and improve dictionary lookup, word pronunciation, favorite lists, and history features.</li>
                  <li>To authenticate users and manage secure user accounts.</li>
                  <li>To generate English learning stories and translations using AI features (on-device ML Kit / Gemini API).</li>
                  <li>To monitor, analyze, and optimize application performance, user experience, and stability.</li>
                  <li>To deliver push notifications regarding updates, word of the day, or important announcements.</li>
                  <li>To display banner and interstitial advertisements supporting free access to the app.</li>
               </ul>
               <h3>3. Third-Party Services &amp; SDK Disclosures</h3>
               <p>Our Application integrates trusted third-party SDKs that may collect or process information in accordance with their respective privacy policies:</p>
               <ul>
                  <li><strong>Firebase (Authentication, Analytics, Messaging):</strong> Provided by Google LLC for user sign-in, anonymized analytics, and push notifications. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
                  <li><strong>Google Mobile Ads (AdMob):</strong> Provided by Google LLC to display ads. AdMob may collect device info and ad metrics. <a href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer">AdMob Privacy &amp; Security</a></li>
                  <li><strong>Google ML Kit &amp; Gemini AI API:</strong> Used for on-device and cloud-assisted AI story generation. Prompts submitted for story generation are processed solely to return text results and are not used to build user profiles.</li>
               </ul>
               <h3>4. Data Storage, Security &amp; Retention</h3>
               <p>We prioritize the security of your data. All network communication between the App and our backend services uses secure, encrypted protocols (HTTPS/TLS). User account details managed by Firebase are encrypted at rest and in transit. Local data (search history, favorites) resides securely in your device&apos;s private storage.</p>
               <h3>5. Account Deletion &amp; Data Rights</h3>
               <p>In compliance with Google Play Data Safety policies, you have full control over your personal data:</p>
               <ul>
                  <li><strong>Local Data Removal:</strong> You can clear your search history or saved favorite words at any time within the app settings or by clearing app data in your device settings.</li>
                  <li><strong>Account &amp; Personal Data Deletion:</strong> You can request complete deletion of your user account and associated cloud data by contacting us via email at {mail} with the subject &quot;Account Deletion Request&quot;. We will delete your data within 30 business days.</li>
               </ul>
               <h3>6. Children&apos;s Privacy</h3>
               <p>Our Application is intended for general audiences and is not directed at children under the age of 13. We do not knowingly collect personal identifiable information from children under 13. If you believe a child has provided us with personal information, please contact us immediately, and we will take steps to remove such data.</p>
               <h3>7. International Data Transfers</h3>
               <p>Your information may be transferred to, stored, and processed on servers located in the United States or other countries where Google operates infrastructure. By using the Application, you consent to this transfer in accordance with applicable laws.</p>
               <h3>8. Changes to This Privacy Policy</h3>
               <p>We may update our Privacy Policy from time to time. We will notify you of any changes by updating the &quot;Last Updated&quot; date at the top of this policy. Continued use of the Application after changes are posted constitutes acceptance of the updated policy.</p>
               <div className="e2b-contact"><h3>Contact Us</h3><p>If you have any questions, concerns, or requests regarding this Privacy Policy or your data, please contact:</p><p><strong>ArtifactsLab / Nazmul Hasan Masum</strong><br />Email: {mail}<br />Developer Website: <a href="https://mnhmasum.github.io/reactice/" target="_blank" rel="noopener noreferrer">ewordspace.com</a></p></div>
            </section>

            <section id="terms-panel" role="tabpanel" aria-labelledby="terms-tab" hidden={tab !== 'terms'}>
               <h2>Terms &amp; Conditions</h2>
               <p>Welcome to the <strong>English to Bangla Dictionary</strong> mobile application. These Terms &amp; Conditions (&quot;Terms&quot;) govern your access to and use of the mobile application and related services provided by <strong>ArtifactsLab / Nazmul Hasan Masum</strong> (&quot;Developer&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).</p>
               <div className="e2b-highlight">By downloading, installing, or using the Application, you agree to be bound by these Terms. If you do not agree to these Terms, please do not download or use the Application.</div>
               <h3>1. License &amp; Permitted Use</h3>
               <p>We grant you a non-exclusive, non-transferable, revocable, limited license to download, install, and use the Application strictly for personal, non-commercial educational purposes on an Android device that you own or control, in accordance with these Terms and the Google Play Terms of Service.</p>
               <h3>2. User Accounts &amp; Registration</h3>
               <p>To access certain features (such as cloud sync or AI story generator), you may register an account using Email or Google Sign-In. You are responsible for maintaining the confidentiality of your login credentials and for all activities occurring under your account.</p>
               <h3>3. Intellectual Property Rights</h3>
               <p>The Application, including its source code, design, layout, dictionary database, trademarks, logos, and UI components, is the proprietary property of ArtifactsLab and is protected by international copyright, trademark, and intellectual property laws. You shall not copy, modify, decompile, reverse engineer, or distribute any portion of the Application without explicit written permission.</p>
               <h3>4. AI Generated Content Disclaimer</h3>
               <p>The Application features an AI Story Generator powered by Google ML Kit and Gemini AI models. AI-generated stories and translations are provided for educational and language-learning assistance only. We do not guarantee 100% accuracy, completeness, or reliability of AI-generated content.</p>
               <h3>5. Prohibited Conduct</h3>
               <p>When using the Application, you agree not to:</p>
               <ul><li>Use the App for any illegal or unauthorized purpose.</li><li>Attempt to probe, scan, or exploit security vulnerabilities in the App or backend services.</li><li>Interfere with or disrupt the integrity of servers, networks, or advertising systems connected to the App.</li><li>Automate access to the dictionary database or extract data through scraping or bulk querying.</li></ul>
               <h3>6. Third-Party Advertisements &amp; Links</h3>
               <p>The Application displays third-party advertisements (Google AdMob) and may contain links to external websites. We are not responsible for the content, privacy practices, or availability of third-party sites or services.</p>
               <h3>7. Disclaimer of Warranties</h3>
               <p className="e2b-uppercase">THE APPLICATION IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APPLICATION WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE FROM VIRUSES.</p>
               <h3>8. Limitation of Liability</h3>
               <p className="e2b-uppercase">TO THE MAXIMUM EXTENT PERMITTED BY LAW, ARTIFACTSLAB AND ITS DEVELOPER SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUE, RESULTING FROM YOUR USE OF OR INABILITY TO USE THE APPLICATION.</p>
               <h3>9. Termination</h3>
               <p>We reserve the right to suspend or terminate your access to the Application or account at our sole discretion, without notice, if we believe you have violated these Terms or engaged in unauthorized activity.</p>
               <h3>10. Governing Law</h3>
               <p>These Terms shall be governed by and construed in accordance with applicable laws, without regard to its conflict of law principles.</p>
               <h3>11. Contact Information</h3>
               <div className="e2b-contact"><p>If you have questions or feedback concerning these Terms &amp; Conditions, please contact us:</p><p><strong>ArtifactsLab / Nazmul Hasan Masum</strong><br />Email: {mail}</p></div>
            </section>
         </div>
      </main>
   );
}

export default E2bDictionaryPrivacyTerms;
