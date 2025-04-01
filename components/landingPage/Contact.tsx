import Link from "next/link";

const Contact = () => {
  return (
    <div
      id="contact"
      className="w-full bg-[url('/assets/contactbg.jfif')] bg-cover bg-center bg-no-repeat "
    >
      <div className="  py-32 bg-black bg-opacity-20 flex flex-col  items-center gap-8 ">
        <div className="flex flex-col  items-center gap-4">
          <span className="text-center  text-white text-sm font-bold  leading-tight">
            SUPPORT
          </span>
          <h4 className=" text-center  text-white text-5xl font-bold  leading-[52.80px]">
            Got any questions? Get In Touch with us
          </h4>
        </div>
        <Link
          href="https://chat.whatsapp.com/IviSwgssRpGJEEsGsrfDaR"
          target="_blank"
          className="px-8 py-4 bg-elements-accent rounded-[100px]  text-[#0c0d00] font-bold  leading-snug"
        >
          Send a message
        </Link>
        <div className="text-center text-white text-opacity-80 font-medium  leading-normal">
          <span>We will redirect you to our </span>
          <br />
          <span className="  underline ">WhatsApp</span>
          <span> support page.</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
