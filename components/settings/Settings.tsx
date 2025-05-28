import DashboardLayout from "@/layouts/DashboardLayout";
import AIIcon from "../icons/AIIcon";
import RightArrow from "../icons/RightArrow";
import NavBar from "../shared/NavBar";
import Legal from "./Legal";
import Logout from "./Logout";
import Preference from "./Preference";
import Logo from "@/components/icons/Logo";
import {capitalize} from "lodash"
import { Crown } from 'lucide-react';

const SubLogo = () => (
  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
    <Crown className="w-4 h-4 text-white" />
  </div>
);

const Settings = ({
  openTimerModal,
  openTargetModal,
  openLogoutModal,
  field,
  navigateToPayWall,
  openTerms,
  openPrivacyPolicy,
  user,
  displayName,
}) => {

  const status = field?.subscription.status; 
  const plan = field?.subscription.plan

  return (
    <div className="w-full">
      <div className="w-full bg-white">
        <div className="max-xl:px-4 py-6  flex flex-col  gap-6 w-full max-w-[700px] mx-auto">
          <h2 className=" text-[#0c0d00] text-[26px] font-bold ">Settings</h2>
          <div className="flex  items-center gap-3">
            {user?.user_metadata?.avatar_url ? (
              <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src={
                    user?.user_metadata?.avatar_url ||
                    "https://placehold.co/42x42"
                  }
                  alt="Profile"
                />
              </div>
            ) : (
              <div className="w-[42px] h-[42px] rounded-full overflow-hidden bg-[#E5E5E5]"></div>
            )}

            <div className="flex flex-col justify-center items-start font-medium">
              <span className=" text-[#0c0d00] text-sm   leading-tight">
                {displayName}
              </span>
              <span className=" text-[#767676] text-xs   leading-none">
                {user?.user_metadata?.email || ''}
              </span>
            </div>
          </div>
          {!field?.subscription ||
          status === "trial" ||
          status === "expired" || status === "extended" || "tester" ? (
                <div
                  className="p-1 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#eeeeee] flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={navigateToPayWall}
                >
                  <div className="flex items-center gap-1">
                    <div className="scale-50">
                      <SubLogo />
                    </div>
                    <div className="flex flex-col">
                      <div className="text-[#0c0d00] text-xs font-bold leading-none">
                        Subscribe to gain full access.
                      </div>
                      <div className="text-gray-500 text-[10px] font-medium leading-tight mt-0.5">
                        Current: {plan ? capitalize(plan) : "Free trial"}
                      </div>
                    </div>
                  </div>
                  <SettingsRightArrow />
                </div>
              ) : (
            <div className="p-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#eeeeee] flex justify-between items-center cursor-pointer">
              <div className="flex  items-center gap-1 ">
                <div className="scale-50">
                <Logo />
                </div>
                <div className=" text-[#0c0d00] text-xs font-bold  leading-none">
                  {field?.subscription.plan}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="w-full max-w-[700px] mx-auto pt-6 pb-[46px] max-xl:px-4 flex flex-col gap-6 ">
        <Preference
          openTimerModal={openTimerModal}
          openTargetModal={openTargetModal}
          field={field}
        />
        <Legal onClickPrivacy={openPrivacyPolicy} onClickTerms={openTerms}/>
        <Logout openLogoutModal={openLogoutModal} />
      </div>
    </div>
  );
};

export default Settings;

export const SettingsRightArrow = () => (
  <RightArrow
    width="20"
    height="20"
    viewBox="0 0 20 20"
    d="M8.33398 6.66666L11.6673 9.99999L8.33398 13.3333"
  />
);
