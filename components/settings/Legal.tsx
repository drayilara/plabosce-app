const Legal = ({ openPrivacyPolicy, openTerms }) => {
  return (
    <div className="flex flex-col">
      <span className=" mb-3 text-[#767676] text-[10px] font-medium leading-[14px] tracking-wide">
        LEGAL
      </span>
      <div className=" rounded-2xl flex flex-col overflow-hidden">
        <LegalBox field={"Privacy policy"} onClick={openPrivacyPolicy} />
        <LegalBox field={"Terms & Condition"} onClick={openTerms} />
      </div>
    </div>
  );
};

export default Legal;

const LegalBox = ({ onClick, field, toggle = false, logout = false }) => (
  <div
    className={`h-[41px] px-3 py-2.5 text-xs bg-white border-b font-medium  leading-none border-[#f6f6f6] flex justify-between items-center ${
      toggle ? "" : "cursor-pointer"
    }`}
    onClick={onClick}
  >
    <span className={`text-[#0c0d00]`}>{field}</span>
  </div>
);
