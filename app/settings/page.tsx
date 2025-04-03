"use client";
import LogOutModal from "@/components/settings/LogOutModal";
import SetTargetModal from "@/components/settings/SetTargetModal";
import Settings from "@/components/settings/Settings";
import TimerModal from "@/components/settings/TimerModal";
import { AnimatePresence } from "framer-motion";
import { weeklyTargets } from "@/lib/constants";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUserFields, updateUserField } from "@/lib/db/prod";
import { useRouter } from "next/navigation";
import { useNavContext } from "@/context/NavContext";
import PrivacyPolicy from "@/components/settings/PrivacyModal";
import Terms from "@/components/settings/Terms";

const page = () => {
  const { user, session, logout } = useAuth();
  const { userFields, setUserFields } = useNavContext();
  const [settingsDisplay, setSettingsDisplay] = useState("settings");
  const [selectedweeklyTarget, setSelectedWeeklyTarget] = useState(null);
  const [fieldUpdated, setFieldUpdated] = useState("");
  const router = useRouter();


  useEffect(() => {
    const fetchUserFields = async () => {
      if (!user?.id) return;

      const fields = await getUserFields(user.id);
      if (fields) setUserFields(fields);
    };

    fetchUserFields();
  }, [user?.id, fieldUpdated]);

  //timer functions to set
  const MIN_TIME = 7 * 60; // 7:00 in seconds
  const MAX_TIME = 11 * 60; // 11:00 in seconds
  const [timer, setTimer] = useState(MIN_TIME);

  const increaseTime = () => {
    if (timer < MAX_TIME) {
      setTimer(timer + 60);
    }
  };

  const decreaseTime = () => {
    if (timer > MIN_TIME) {
      setTimer(timer - 60);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${String(minutes).padStart(2, "0")}:00`;
  };

  const handleSetTimer = async () => {
    await updateUserField(user?.id, "station_time", timer / 60);
    setFieldUpdated(`timer updated to ${timer}`);
    setSettingsDisplay("settings");
  };

  //onboarding weekly target

  const handleSelectedWeeklyTarget = (value) => {
    setSelectedWeeklyTarget(value);
  };
  const handleSetTarget = async () => {
    if (selectedweeklyTarget) {
      await updateUserField(
        user?.id,
        "weekly_practice_target",
        selectedweeklyTarget
      );

      setFieldUpdated(`weekly target updated to ${selectedweeklyTarget?.id}`);
      setSettingsDisplay("settings");
    }
  };

  return (
    <>
      {settingsDisplay === "settings" && (
        <Settings
          openTimerModal={() => setSettingsDisplay("timermodal")}
          openTargetModal={() => setSettingsDisplay("setTarget")}
          openLogoutModal={() => setSettingsDisplay("logout")}
          openPrivacyPolicy={() => setSettingsDisplay("privacy-policy")}
          openTerms={() => setSettingsDisplay("terms")}
          field={userFields}
          navigateToPayWall={() => router.push("/paywall")}
          user={user}
          openPrivacyPolicy={() => setSettingsDisplay("privacy")}
          openTerms={() => setSettingsDisplay("terms")}
        />
      )}
      <AnimatePresence>
        {settingsDisplay === "privacy-policy" && (
          <PrivacyPolicy
            closeModal={() => setSettingsDisplay("settings")}
            settingsDisplay={settingsDisplay}
          />
        )}
      </AnimatePresence>

        <AnimatePresence>
        {settingsDisplay === "terms" && (
          <Terms
            closeModal={() => setSettingsDisplay("settings")}
            settingsDisplay={settingsDisplay}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {settingsDisplay === "timermodal" && (
          <TimerModal
            settingsDisplay={settingsDisplay}
            closeTimerModal={() => setSettingsDisplay("settings")}
            decreaseTime={decreaseTime}
            timer={timer}
            MIN_TIME={MIN_TIME}
            formatTime={formatTime}
            MAX_TIME={MAX_TIME}
            increaseTime={increaseTime}
            handleSetTimer={handleSetTimer}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {settingsDisplay === "setTarget" && (
          <SetTargetModal
            settingsDisplay={settingsDisplay}
            weeklyTargets={weeklyTargets}
            selected={selectedweeklyTarget}
            handleSelectedWeeklyTarget={handleSelectedWeeklyTarget}
            handleSetTarget={handleSetTarget}
            closeModal={() => setSettingsDisplay("settings")}
          />
        )}
      </AnimatePresence>
      {/*Logout */}
      <AnimatePresence>
        {settingsDisplay === "logout" && (
          <LogOutModal
            settingsDisplay={settingsDisplay}
            closeLogoutModal={() => setSettingsDisplay("settings")}
            handleLogout={logout}
          />
        )}
      </AnimatePresence>
      {/*privacy */}
      <AnimatePresence>
        {settingsDisplay === "privacy" && (
          <PrivacyPolicy
            settingsDisplay={settingsDisplay}
            closeModal={() => setSettingsDisplay("settings")}
          />
        )}
      </AnimatePresence>
      {/*terms */}
      <AnimatePresence>
        {settingsDisplay === "terms" && (
          <TermsAndConditions
            settingsDisplay={settingsDisplay}
            closeModal={() => setSettingsDisplay("settings")}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default page;
