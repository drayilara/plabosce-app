import { useState, useRef, useEffect, useMemo } from "react";
import { REALTIME_BASE_URL, REALTIME_MODEL } from "@/lib/constants";


export default function useWebRTCSession() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [events, setEvents] = useState<any>([]);
  const [dataChannel, setDataChannel] = useState<any>(null);
  const peerConnection: any = useRef(null);
  const audioElement: any = useRef(null);
  const [sessionDurations, setSessionDurations] = useState([]);

  const [conversation, setConversation] = useState([]);
  // Temporary state to track the current turn (one voice prompt and its corresponding AI response)
  const [currentTurn, setCurrentTurn] = useState({ user: "", ai: "" });
  const [stationState, setStationState] = useState<
    "start" | "stop" | "loading"
  >("start");

  // If the user’s microphone permission is "prompt" or "denied", we might show an extra UI step
  const [micPermissionState, setMicPermissionState] = useState<
    "granted" | "denied" | "prompt" | "unknown"
  >("unknown");
  // Holds any error messages if user denies mic
  const [micError, setMicError] = useState<string | null>(null);

    useEffect(() => {
    async function checkMicPermission() {
      if (navigator.permissions?.query) {
        try {
          const permStatus = await navigator.permissions.query({ name: "microphone" as PermissionName });
          setMicPermissionState(permStatus.state as any); // 'granted' | 'denied' | 'prompt'
          // Listen for changes (e.g., user updates permission in browser settings)
          permStatus.onchange = () => {
            setMicPermissionState(permStatus.state as any);
          };
        } catch (err) {
          // If browser doesn’t support mic permission in this manner, treat as unknown
          setMicPermissionState("unknown");
        }
      } else {
        // Permissions API not supported by the browser
        setMicPermissionState("unknown");
      }
    }
    checkMicPermission();
  }, []);

  const averageSessionTimeInSeconds = useMemo(() => {
    if (sessionDurations.length === 0) return 0;
    const averageMs =
      sessionDurations.reduce((acc, cur) => acc + cur, 0) /
      sessionDurations.length;
    return averageMs / 1000; // convert to seconds
  }, [sessionDurations]);

    async function requestMicrophoneAccess() {
      setMicError(null);

      try {
        // Attempt to get the mic stream
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // If successful, close tracks (we only wanted to confirm permission)
        stream.getTracks().forEach((track) => track.stop());
        // We have permission => update state
        setMicPermissionState("granted");
      } catch (error: any) {
        console.error("Microphone access denied or error:", error);
        setMicPermissionState("denied");
        setMicError("Microphone permission denied. Please allow access in your browser settings.");
      }
    }

    async function startSession(stationInformation: any) {
    try {
      setStationState("loading");
      setMicError(null);

      // If permission is denied or prompt, we need to request access before continuing
      if (micPermissionState === "denied") {
        setMicError("Microphone permission is denied. Please allow access first.");
        setStationState("start");
        return;
      }
      if (micPermissionState === "prompt" || micPermissionState === "unknown") {
        // Show UI so user can click "Enable mic" or something
        setMicError("Please grant microphone permission before starting a session.");
        setStationState("start");
        return;
      }

      // Mic is granted. Proceed with session logic:
      const startTime = performance.now();
      const tokenResponse = await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stationInformation),
      });
      const data = await tokenResponse.json();
      const EPHEMERAL_KEY = data.client_secret.value;

      // 3a) Set up peer connection
      const pc = new RTCPeerConnection();
      audioElement.current = document.createElement("audio");
      audioElement.current.autoplay = true;
      pc.ontrack = (e) => {
        audioElement.current!.srcObject = e.streams[0];
      };

      // 3b) Actually get the mic media now
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      pc.addTrack(micStream.getTracks()[0]);

      const dc = pc.createDataChannel("oai-events");
      setDataChannel(dc);

      // 3c) Offer/Answer exchange with OpenAI RT
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const sdpResponse = await fetch(`${REALTIME_BASE_URL}?model=${REALTIME_MODEL}`, {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${EPHEMERAL_KEY}`,
          "Content-Type": "application/sdp",
        },
      });

      const answer = { type: "answer", sdp: await sdpResponse.text() };
      /* @ts-ignore */
      await pc.setRemoteDescription(answer);

      // 3d) Record session duration
      const endTime = performance.now();
      const duration = endTime - startTime;
      setSessionDurations((prev) => [...prev, duration]);

      peerConnection.current = pc;
      setStationState("stop");
      setIsSessionActive(true);
    } catch (err) {
      console.error("Error in startSession:", err);
      setStationState("start");
      setMicError("Failed to start session. Please check console for details.");
    }
  }

  function stopSession() {
    setStationState("start");
    if (dataChannel) {
      dataChannel.close();
    }

    peerConnection.current?.getSenders().forEach((sender: any) => {
      if (sender.track) {
        sender.track.stop();
      }
    });

    if (peerConnection.current) {
      peerConnection.current.close();
    }

    setIsSessionActive(false);
    setDataChannel(null);
    setConversation([])
    peerConnection.current = null;
  }

  function sendTextMessage(message: string) {
    const event = {
      type: "conversation.item.create",
      item: {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: message }],
      },
    };

    sendClientEvent(event);
    sendClientEvent({ type: "response.create" });
  }

  function sendClientEvent(message: any) {
    if (dataChannel) {
      message.event_id = message.event_id || crypto.randomUUID();
      dataChannel.send(JSON.stringify(message));
      setEvents((prev: any) => [message, ...prev]);
    } else {
      console.error(
        "Failed to send message - no data channel available",
        message
      );
    }
  }

  function handlePushToTalk() {
    sendClientEvent({ type: "session.update", session: { turn_detection: null } });
    sendClientEvent({"type": "input_audio_buffer.commit"})
    sendClientEvent({ type: "response.create" });
  }

  useEffect(() => {
    if (dataChannel) {
      dataChannel.addEventListener("message", (e) => {
        const eventData = JSON.parse(e.data);
        setEvents((prev: any) => [eventData, ...prev]);

        if(eventData.type === "response.done") {
          sendClientEvent({ type: "session.update", session: { turn_detection: {
          type: "server_vad",
          silence_duration_ms: 1000,
          create_response: true,
          }}});
        }

        // --- CONVERSATION TURN LOGIC ---
        // 1. If the event is the user transcription completion event:
        if (
          eventData.type ===
          "conversation.item.input_audio_transcription.completed"
        ) {
          setCurrentTurn((prev) => ({ ...prev, user: eventData.transcript }));
        }

        // 2. For the AI response, listen to the "response.audio_transcript.done" event:
        if (eventData.type === "response.audio_transcript.done") {
          const aiTranscript = eventData.transcript || "";
          setCurrentTurn((prev) => {
            const updated = { ...prev, ai: aiTranscript };
            if (updated.user && updated.ai) {
              setConversation((conv) => [...conv, updated]);
              return { user: "", ai: "" };
            }
            return updated;
          });
        }
        // --- END CONVERSATION TURN LOGIC ---
      });

      dataChannel.addEventListener("open", () => {
        setIsSessionActive(true);
        setEvents([]);
        setConversation([]);
        setCurrentTurn({ user: "", ai: "" });
      });
    }
  }, [dataChannel]);

  return {
    stationState,
    setStationState,
    isSessionActive,
    events,
    conversation,
    averageSessionTimeInSeconds,
    sendClientEvent,
    startSession,
    stopSession,
    sendTextMessage,
    handlePushToTalk,
    micPermissionState,
    requestMicrophoneAccess,
    micError,
  };
}
