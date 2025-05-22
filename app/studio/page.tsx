/* @ts-nocheck */
"use client";

import { CloseIcon } from "@/livekit-components/CloseIcon";
import { NoAgentNotification } from "@/livekit-components/NoAgentNotification";
import TranscriptionView from "@/livekit-components/TranscriptionView";
import {
  BarVisualizer,
  DisconnectButton,
  RoomAudioRenderer,
  RoomContext,
  VideoTrack,
  VoiceAssistantControlBar,
  useVoiceAssistant,
} from "@livekit/components-react";
import { AnimatePresence, motion } from "framer-motion";
import "@livekit/components-styles"; /* this is required in this file */
import { Room, RoomEvent } from "livekit-client";
import { useCallback, useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { ConnectionDetails } from "@/app/api/agent-token/route";
import {
  getStationMap,
  checkIfUserHasSubscription,
  getSubscription,
  getStationById,
  getUserCompletedSessions,
} from "@/lib/db/prod";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";

interface StationInformation {
  id: string;
  name: string;
  script: string;
  ideas: string;
  concerns: string;
  expectations: string;
  keyInfo: string;
  diagnosis: string;
  relevantKnowledge: string;
  email: string;
}


export default function Page() {
  const [room] = useState(new Room());

  const { user } = useAuth();

  const [session, setSession] =
    useState<StationInformation>({
      id: "",
      name: "",
      script: "",
      ideas: "",
      concerns: "",
      expectations: "",
      keyInfo: "",
      diagnosis: "",
      relevantKnowledge: "",
      email: "",
    });

  
  const station = "STN-AE27NBPQ";

    useEffect(() => {
      if (!user || !station) return;

      const getMap = async () => {
        try {
          const sessionInfo = await getStationById(station);
          console.log("sessionInfo: ", sessionInfo);
          setSession({...sessionInfo, email: user.email});
        } catch (err) {
          console.error("Error fetching station: ", err);
          toast.error("There was an error fetching station information.");
        }
      };

      getMap();
    }, [user, station]);
  
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data) =>
      fetch("/api/agent-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        return res.json();
      }),
    onError: (error) => {
      throw error;
    },
    onSuccess: (result) => {
      console.log("token fetched successfully: ", result);
    }
  });

  console.log("isPending....", isPending);
  console.log("user: ", user);


  const onConnectButtonClicked = useCallback(async () => {
    try {
      /* @ts-ignore */
      const connectionDetailsData: ConnectionDetails = await mutateAsync(session);

      console.log("connectionDetailsData: ", connectionDetailsData);

      /* @ts-ignore */
       await room.connect(
        connectionDetailsData.serverUrl,
        connectionDetailsData.participantToken
      );
      await room.localParticipant.setMicrophoneEnabled(true); 
    } catch (error) {
      console.error("Connection failed:", error);
      toast.error(error?.message ?? 'Something went wrong while starting your station');
    }
  }, [mutateAsync, room, session]);

  useEffect(() => {
    room.on(RoomEvent.MediaDevicesError, onDeviceFailure);

    return () => {
      room.off(RoomEvent.MediaDevicesError, onDeviceFailure);
    };
  }, [room]);

  return (
    <main
      data-lk-theme="default"
      className="h-full grid content-center bg-[var(--lk-bg)]"
    >
      <RoomContext.Provider value={room}>
        <div className="lk-room-container min-h-[500px] max-w-[1024px] w-[90vw] mx-auto max-h-[90vh]">
          <SimpleVoiceAssistant
            onConnectButtonClicked={onConnectButtonClicked}
          />
        </div>
      </RoomContext.Provider>
    </main>
  );
}

function SimpleVoiceAssistant(props: { onConnectButtonClicked: () => void }) {
  const { state: agentState, audioTrack } = useVoiceAssistant();
  console.log("agentState: ", agentState);

  return (
    <>
      <AnimatePresence mode="wait">
        {agentState === "disconnected" ? (
          <motion.div
            key="disconnected"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.09, 1.04, 0.245, 1.055] }}
            className="grid items-center justify-center h-full"
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="uppercase px-4 py-2 bg-white text-black rounded-md"
              onClick={() => props.onConnectButtonClicked()}
            >
              Start a conversation
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="connected"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.09, 1.04, 0.245, 1.055] }}
            className="flex flex-col items-center gap-4 h-full"
          >
            <AgentVisualizer />
            <div className="flex-1 w-full">
              <TranscriptionView />
            </div>
            <div className="w-full">
              <ControlBar
                onConnectButtonClicked={props.onConnectButtonClicked}
              />
            </div>
            <RoomAudioRenderer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function AgentVisualizer() {
  const { state: agentState, videoTrack, audioTrack } = useVoiceAssistant();

  if (videoTrack) {
    return (
      <div className="h-[512px] w-[512px] rounded-lg overflow-hidden">
        <VideoTrack trackRef={videoTrack} />
      </div>
    );
  }
  return (
    <div className="h-[300px] w-full">
      <BarVisualizer
        state={agentState}
        barCount={5}
        trackRef={audioTrack}
        className="agent-visualizer"
        options={{ minHeight: 24 }}
      />
    </div>
  );
}

function ControlBar(props: { onConnectButtonClicked: () => void }) {
  const { state: agentState } = useVoiceAssistant();

  return (
    <div className="relative h-[60px]">
      <AnimatePresence>
        {agentState === "disconnected" && (
          <motion.button
            initial={{ opacity: 0, top: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, top: "-10px" }}
            transition={{ duration: 1, ease: [0.09, 1.04, 0.245, 1.055] }}
            className="uppercase absolute left-1/2 -translate-x-1/2 px-4 py-2 bg-white text-black rounded-md"
            onClick={() => props.onConnectButtonClicked()}
          >
            Start a conversation
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {agentState !== "disconnected" && agentState !== "connecting" && (
          <motion.div
            initial={{ opacity: 0, top: "10px" }}
            animate={{ opacity: 1, top: 0 }}
            exit={{ opacity: 0, top: "-10px" }}
            transition={{ duration: 0.4, ease: [0.09, 1.04, 0.245, 1.055] }}
            className="flex h-8 absolute left-1/2 -translate-x-1/2  justify-center"
          >
            <VoiceAssistantControlBar controls={{ leave: false }} />
            <DisconnectButton>
              <CloseIcon />
            </DisconnectButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function onDeviceFailure(error: Error) {
  console.error(error);
  alert(
    "Error acquiring camera or microphone permissions. Please make sure you grant the necessary permissions in your browser and reload the tab"
  );
}
