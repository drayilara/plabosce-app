import { useState, useRef, useEffect, useMemo } from "react";
import { REALTIME_BASE_URL, REALTIME_MODEL } from "@/lib/constants";
import playTTSResponse from "@/lib/playTTSResponse";

export default function useWebRTCSession() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [events, setEvents] = useState<any>([]);
  const [dataChannel, setDataChannel] = useState<any>(null);
  const peerConnection: any = useRef(null);
  const audioElement: any = useRef(null);
  const [sessionDurations, setSessionDurations] = useState([]);
  // State to hold the conversation turns (each turn contains a user and ai transcript)
  const [conversation, setConversation] = useState([]);
  // Temporary state to track the current turn (one voice prompt and its corresponding AI response)
  const [currentTurn, setCurrentTurn] = useState({ user: "", ai: "" });

  const averageSessionTimeInSeconds = useMemo(() => {
    if (sessionDurations.length === 0) return 0;
    const averageMs =
      sessionDurations.reduce((acc, cur) => acc + cur, 0) /
      sessionDurations.length;
    return averageMs / 1000; // convert to seconds
  }, [sessionDurations]);


  async function startSession(stationInformation) {
    const startTime = performance.now();
    const tokenResponse = await fetch("/api/session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(stationInformation),
    });

    const data = await tokenResponse.json();
    const EPHEMERAL_KEY = data.client_secret.value;

    const pc = new RTCPeerConnection();
    audioElement.current = document.createElement("audio");
    audioElement.current.autoplay = true;
    pc.ontrack = (e) => (audioElement.current.srcObject = e.streams[0]);

    const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
    pc.addTrack(ms.getTracks()[0]);

    const dc: any = pc.createDataChannel("oai-events");
    setDataChannel(dc);

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const sdpResponse = await fetch(
      `${REALTIME_BASE_URL}?model=${REALTIME_MODEL}`,
      {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${EPHEMERAL_KEY}`,
          "Content-Type": "application/sdp",
        },
      }
    );

    const answer: any = { type: "answer", sdp: await sdpResponse.text() };
    await pc.setRemoteDescription(answer);
    const endTime = performance.now();
    const duration = endTime - startTime;
    setSessionDurations((prev) => [...prev, duration]);
    peerConnection.current = pc;
  }

  function stopSession() {
    if (dataChannel) {
      dataChannel.close();
    }

    peerConnection.current.getSenders().forEach((sender: any) => {
      if (sender.track) {
        sender.track.stop();
      }
    });

    if (peerConnection.current) {
      peerConnection.current.close();
    }

    setIsSessionActive(false);
    setDataChannel(null);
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

  console.log({ events });
  console.log({ currentTurn });

  useEffect(() => {
    if (dataChannel) {
      dataChannel.addEventListener("message", (e) => {
        const eventData = JSON.parse(e.data);
        setEvents((prev: any) => [eventData, ...prev]);

        // --- CONVERSATION TURN LOGIC ---
        // 1. If the event is the user transcription completion event:
        console.log({ eventData });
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
    isSessionActive,
    events,
    conversation,
    averageSessionTimeInSeconds,
    sendClientEvent,
    startSession,
    stopSession,
    sendTextMessage,
  };
}
