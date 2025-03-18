import { SettingsRightArrow } from "./Settings";

const Preference = ({ openTimerModal, openTargetModal, field }) => {
  return (
    <div className="flex flex-col">
      <span className=" mb-3 text-[#767676] text-[10px] font-medium leading-[14px] tracking-wide">
        PREFERENCES
      </span>
      <div className=" rounded-2xl flex flex-col overflow-hidden">
        {/* <PreferenceBox
          field={"PLAB2 date"}
          fieldData={"Apr, 16"}
          onClick={() => {}}
        /> */}
        <PreferenceBox
          field={"Timer"}
          fieldData={field?.station_time ? field?.station_time + "mins" : ""}
          onClick={openTimerModal}
        />
        <PreferenceBox
          field={"Weekly target"}
          fieldData={
            field?.weekly_practice_target
              ? `${field?.weekly_practice_target?.title} ${
                  field?.weekly_practice_target?.emoji
                } (${
                  field?.weekly_practice_target?.stats.split(" stations")[0]
                } stat...`
              : ""
          }
          onClick={openTargetModal}
        />
      </div>
    </div>
  );
};

export default Preference;

const PreferenceBox = ({ onClick, field, fieldData }) => (
  <div
    className=" px-3 py-2.5 text-xs bg-white border-b font-medium  leading-none border-[#f6f6f6] flex justify-between items-center cursor-pointer"
    onClick={onClick}
  >
    <span className="text-[#0c0d00] ">{field}</span>
    <div className="flex justify-end items-center gap-0.5">
      <span className="justify-start text-[#767676]  ">{fieldData}</span>
      <SettingsRightArrow />
    </div>
  </div>
);
