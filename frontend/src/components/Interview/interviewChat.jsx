// src/components/InterviewChat.jsx
import { useState, useEffect } from "react";
import { useInterviewSocket } from "../hooks/useInterviewSocket";

function InterviewChat({ interviewId, user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const socketRef = useInterviewSocket(interviewId, user);

  useEffect(() => {
    if (!socketRef.current) return;

    socketRef.current.on("chatMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socketRef.current.off("chatMessage");
    };
  }, [socketRef]);

  const sendMessage = () => {
    if (!input.trim()) return;

    socketRef.current.emit("chatMessage", {
      interviewId,
      user: user.name,
      text: input,
    });

    setInput("");
  };

  return (
    <div>
      {/* messages list */}
      {/* input + send button */}
    </div>
  );
}

export default InterviewChat;
