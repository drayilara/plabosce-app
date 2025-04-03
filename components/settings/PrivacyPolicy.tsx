import { motion } from "framer-motion";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const PrivacyPolicy = ({ settingsDisplay, closeModal }) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "privacy" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="w-full bg-white"
    >
      <div className="max-w-[700px] mx-auto flex flex-col gap-8 text-[00c0d00] py-10 max-md:px-3">
        <button
          onClick={closeModal}
          className="absolute top-10 right-10 max-md:right-3"
        >
          <CancelIconWithBorder />
        </button>
        <h2 className="text-3xl font-bold">Privacy Policy</h2>

        <p className="text-sm leading-loose">
          Welcome to Plabosce. Your privacy is important to us. This Privacy
          Policy explains how we collect, use, and protect your personal data
          when you use our platform. 2. Information We Collect: We may collect
          the following types of information: Personal Information: Name, email
          address, phone number, and other details when you register. Usage
          Data: Information about how you interact with the app, including
          session durations, accessed modules, and preferences. Device and
          Technical Data: IP address, browser type, device information, and
          cookies. 3. How We Use Your InformationWe use your information to:
          Provide and personalize the Plabosce experience. Improve our platform
          and user experience. Send updates, newsletters, and exam-related
          materials (if opted in). Respond to inquiries and provide customer
          support. Comply with legal obligations and enforce our terms. 4. Data
          Sharing and DisclosureWe do not sell or rent your data. However, we
          may share your information with: Service Providers: Third-party
          vendors assisting in hosting, analytics, and security. Legal
          Authorities: If required to comply with the law or enforce our
          policies. Business Transfers: In case of a merger, sale, or
          acquisition. 5. Data SecurityWe implement security measures to protect
          your data but cannot guarantee absolute security. Users are
          responsible for keeping their account credentials safe. 6. Your Rights
          and ChoicesDepending on your location, you may have rights to: Access,
          update, or delete your data. Opt-out of marketing communications.
          Restrict or object to certain processing of your data. Request data
          portability. 7. Cookies and Tracking TechnologiesWe use cookies and
          similar technologies to enhance your experience. You can manage your
          cookie preferences through your browser settings. 8. Third-Party
          LinksPlabosce may contain links to external websites. We are not
          responsible for their privacy practices. 9. Changes to This PolicyWe
          may update this Privacy Policy from time to time. Any significant
          changes will be notified to users. 10. Contact UsFor questions or
          requests regarding this Privacy Policy, contact us at:
          <a
            href="https://chat.whatsapp.com/IviSwgssRpGJEEsGsrfDaR."
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            https://chat.whatsapp.com.
          </a>
        </p>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;
