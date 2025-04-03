import { motion } from "framer-motion";
import Button from "../shared/Button";
import Slider from "../shared/Slider";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const PrivacyPolicy = ({
  closeModal,
  settingsDisplay,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "privacy-policy" ? "0%" : "100%",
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
              Privacy Policy{" "}
            </h3>
            <button onClick={closeModal}>
              <CancelIconWithBorder />
            </button>
          </section>
        </div>

        <div className="flex flex-col gap-4 overflow-y-scroll py-4">
           <p>
    At <strong>Plabosce</strong>, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information when you use our platform.
  </p>

  <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
  <ul className="list-disc list-inside">
    <li>
      <strong>Personal Information:</strong> Name, email address, and payment information (if you make a purchase).
    </li>
    <li>
      <strong>Usage Data:</strong> Information about how you interact with the app (e.g., practice sessions, feedback, mock results).
    </li>
    <li>
      <strong>Device Data:</strong> IP address, device type, browser type, and operating system.
    </li>
  </ul>

  <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
  <p>We use your information to:</p>
  <ul className="list-disc list-inside">
    <li>Provide and improve our services.</li>
    <li>Personalize your learning experience.</li>
    <li>Send updates, feedback, and support responses.</li>
    <li>Analyze usage to enhance performance and features.</li>
    <li>Process payments securely.</li>
  </ul>

  <h2 className="text-xl font-semibold mt-6">3. Data Sharing</h2>
  <p>
    We do <strong>not</strong> sell or rent your personal data. We may share limited information with trusted third parties (such as payment processors and analytics providers) solely to help us run and improve the app.
  </p>

  <h2 className="text-xl font-semibold mt-6">4. Data Security</h2>
  <p>
    We implement technical and organizational safeguards to protect your data. However, no online platform can guarantee absolute security.
  </p>

  <h2 className="text-xl font-semibold mt-6">5. Your Rights</h2>
  <p>You can:</p>
  <ul className="list-disc list-inside">
    <li>Access, update, or delete your data.</li>
    <li>Opt-out of non-essential communications.</li>
    <li>Request data portability or restriction of processing (subject to legal limits).</li>
  </ul>

  <h2 className="text-xl font-semibold mt-6">6. Children’s Privacy</h2>
  <p>
    Our service is intended for users aged 18 and above. We do not knowingly collect data from children.
  </p>

  <h2 className="text-xl font-semibold mt-6">7. Changes to This Policy</h2>
  <p>
    We may update this policy from time to time. You’ll be notified of any material changes via email or app notification.
  </p>

  <h2 className="text-xl font-semibold mt-6">8. Contact Us</h2>
  <p>If you have any questions about this policy or your data, please contact us at:</p>
  <p className="font-medium text-blue-500">📧 <a href="mailto:sodiq@plabsosce.com">sodiq@plabsosce.com</a></p> 
        </div>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;
