"use client";
import { useEffect, useState } from "react";
import { socket } from "@/socket";

export default function MatchPage() {
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    // Set your actual logged-in user's ID
    const userId = "user123";

    socket.connect();

    socket.on("connect", () => {
      setStatus("Connected");
      // Register with userId
      socket.emit("register", { userId });
    });

    socket.on("match_found", (data) => {
      console.log("Match found:", data);
      alert(`Match found! Room ID: ${data.roomId}`);
    });

    return () => {
      socket.off("match_found");
      socket.disconnect();
    };
  }, []);

  const findMatch = () => {
    socket.emit("find_match");
  };

  return (
    <div>
      <h1>Matchmaking</h1>
      <p>Status: {status}</p>
      <button onClick={findMatch} className="cursor-pointer bg-green-400">Find Match</button>
    </div>
  );
}
