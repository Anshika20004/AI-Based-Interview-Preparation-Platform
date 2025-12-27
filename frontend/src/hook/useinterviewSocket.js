// src/hooks/useInterviewSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export const useInterviewSocket = (interviewId, user) => {
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io("http://localhost:5000", {
      withCredentials: true,
    });
    socketRef.current = socket;

    socket.emit("joinInterview", { interviewId, userId: user._id });

    return () => {
      socket.disconnect();
    };
  }, [interviewId, user?._id]);

  return socketRef;
};
