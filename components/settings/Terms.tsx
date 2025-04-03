import { motion } from "framer-motion";
import Button from "../shared/Button";
import Slider from "../shared/Slider";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const Terms = ({
  closeModal,
  settingsDisplay,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "terms" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="fixed inset-0 bg-white h-svh p-6 flex justify-center lg:items-center"
    >
      <div className="w-full max-w-3xl flex flex-col gap-8">
        <div className=" flex flex-col justify-start items-center gap-6">
          <section className="flex justify-between items-center max-w-md w-full mx-auto">
            <div className="w-9 h-9"></div>
            <h3 className="text-[#0c0d00] text-[26px] font-bold">
              {" "}
              Terms and Conditions{" "}
            </h3>
            <button onClick={closeModal}>
              <CancelIconWithBorder />
            </button>
          </section>
        </div>

        <div className="prose prose-base max-w-none text-gray-800 overflow-scroll py-4">

  <p>Welcome to <strong>Plabosce</strong>. By accessing or using this platform, you agree to the following terms and conditions. Please read them carefully. If you do not agree, you must not use the app.</p>

  <h2 className="text-xl font-semibold mt-6">1. Purpose of the App</h2>
  <p><strong>Plabosce</strong> is a digital tool designed to help users simulate PLAB 2-style clinical scenarios using AI-driven patient interactions. The goal is to support exam preparation through self-guided practice, mock stations, and educational feedback.</p>
  <p><strong>We are not affiliated with the GMC, the PLAB exam board, or any official regulatory body.</strong></p>

  <h2 className="text-xl font-semibold mt-6">2. No Medical Advice</h2>
  <p><strong>Plabosce</strong> is an educational aid only. It does not provide medical advice, diagnosis, or treatment, nor should it be used as a substitute for clinical training or judgment.</p>
  <blockquote className="border-l-4 border-gray-300 pl-4 text-gray-700 italic">
    You must not use the app to provide real-life clinical care or decision-making.
  </blockquote>

  <h2 className="text-xl font-semibold mt-6">3. No Affiliation with GMC or PLAB</h2>
  <p><strong>Plabosce</strong> is an independent educational platform. We are not endorsed, affiliated with, or recognized by:</p>
  <ul className="list-disc list-inside">
    <li>The General Medical Council (GMC)</li>
    <li>The PLAB examiners or PLAB board</li>
    <li>Any UK medical regulatory, licensing, or assessment body</li>
  </ul>
  <p>Our simulations are for practice only and do not guarantee success in any official examination.</p>

  <h2 className="text-xl font-semibold mt-6">4. AI Limitations</h2>
  <p>The simulated patients and feedback are powered by AI and may contain inaccuracies or inconsistencies. While we strive for realism, <strong>Plabosce is not a replacement for supervised training, academies, or official courses</strong>. Users must apply independent judgment and always refer to official NHS or GMC guidance.</p>

  <h2 className="text-xl font-semibold mt-6">5. User Responsibility</h2>
  <p>You are responsible for how you use the app and for ensuring that any clinical knowledge or communication practiced within the app is further verified through legitimate sources.</p>
  <p>We do not accept responsibility for:</p>
  <ul className="list-disc list-inside">
    <li>Misinterpretation of AI responses</li>
    <li>Performance in the PLAB 2 exam</li>
    <li>Professional consequences resulting from your use of the app</li>
  </ul>

  <h2 className="text-xl font-semibold mt-6">6. Intellectual Property</h2>
  <p>All content on <strong>Plabosce</strong>, including simulations, UI, feedback text, and NHS-linked resources, is protected by copyright and intellectual property law. You may not reproduce, distribute, or reuse content outside personal use without written permission.</p>

  <h2 className="text-xl font-semibold mt-6">7. Data & Privacy</h2>
  <p>Your use of the platform is also governed by our <a href="/privacy-policy" className="text-blue-600 underline">Privacy Policy</a>. We take reasonable measures to protect your data, but no system is completely secure.</p>

  <h2 className="text-xl font-semibold mt-6">8. Payment & Subscriptions</h2>
  <p>If you purchase access to <strong>Plabosce</strong>, you agree to our pricing and subscription terms. No refunds will be issued for partial usage or failure to use the service during an active subscription.</p>

  <h2 className="text-xl font-semibold mt-6">9. Limitation of Liability</h2>
  <p>To the fullest extent permitted by law, <strong>Plabosce</strong>, its creators, partners, and affiliates shall not be liable for:</p>
  <ul className="list-disc list-inside">
    <li>Any direct or indirect loss arising from your use of the app</li>
    <li>Inaccurate content or simulation output</li>
    <li>Exam performance or outcomes</li>
    <li>Regulatory or professional consequences</li>
  </ul>

  <h2 className="text-xl font-semibold mt-6">10. Right to Suspend Access</h2>
  <p>We reserve the right to suspend or terminate access to the platform at any time if we believe there has been misuse, violation of these terms, or behavior that may jeopardize the safety, legality, or integrity of the platform.</p>

  <h2 className="text-xl font-semibold mt-6">11. Changes to These Terms</h2>
  <p>We may update these Terms and Conditions periodically. Continued use of the app after such changes constitutes your acceptance of the revised terms.</p>

  <h2 className="text-xl font-semibold mt-6">12. Governing Law</h2>
  <p>These Terms are governed by the laws of the United Kingdom. Any disputes shall be subject to the jurisdiction of UK courts.</p>

  <h2 className="text-xl font-semibold mt-6">13. Contact</h2>
  <p>If you have any questions, concerns, or legal inquiries, please contact us at:</p>
  <p className="font-medium text-blue-500">📧 <a href="mailto:sodiq@plabosce.com">support@plabosce.com</a></p>
</div>

      </div>
    </motion.div>
  );
};

export default Terms;
