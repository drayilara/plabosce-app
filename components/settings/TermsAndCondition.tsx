import { motion } from "framer-motion";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const TermsAndConditions = ({ settingsDisplay, closeModal }) => {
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
      className="w-full bg-white"
    >
      <div className="max-w-[700px] mx-auto flex flex-col text-[00c0d00] py-10 text-sm leading-loose max-md:px-3">
        <button
          onClick={closeModal}
          className="absolute top-10 right-10 max-md:right-3 max-md:top-3"
        >
          <CancelIconWithBorder />
        </button>
        <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">1. Introduction</h2>
          <p className="text-gray-700">
            Welcome to Plabosce. By using our platform, you agree to these Terms
            and Conditions. If you do not agree, please do not use our services.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">2. User Accounts</h2>
          <p className="text-gray-700">
            - Users must provide accurate information when registering.
            <br />- You are responsible for maintaining the security of your
            account.
            <br />- We reserve the right to suspend or terminate accounts that
            violate these terms.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">3. Acceptable Use</h2>
          <p className="text-gray-700">
            - Do not use Plabosce for illegal activities.
            <br />- Do not share copyrighted material without permission.
            <br />- Respect other users and avoid harmful behavior.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">4. Intellectual Property</h2>
          <p className="text-gray-700">
            All content on Plabosce, including text, images, and software, is
            our property. You may not use our content without permission.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">5. Limitation of Liability</h2>
          <p className="text-gray-700">
            We are not liable for any damages resulting from the use of
            Plabosce. Use our platform at your own risk.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">6. Changes to Terms</h2>
          <p className="text-gray-700">
            We may update these Terms and Conditions at any time. Continued use
            of our services after changes means you accept the new terms.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold">7. Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions about these Terms, contact us at
            <a
              href="https://chat.whatsapp.com/IviSwgssRpGJEEsGsrfDaR."
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              https://chat.whatsapp.com.
            </a>
          </p>
        </section>
      </div>
    </motion.div>
  );
};

export default TermsAndConditions;
