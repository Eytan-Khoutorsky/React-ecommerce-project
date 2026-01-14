import { useState, useEffect } from "react";
import { ChatInput } from "./components/ChatInput";
import { ChatMessage } from "./components/ChatMessage";
import ChatMessages from "./components/ChatMessages";
import { Chatbot } from "supersimpledev";

import "./App.css";

function App() {
  useEffect(() => {
    Chatbot.addResponses({
      yo: "whats up my brotha, a fine day we have today, eh?",
    });
  });
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );
  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(chatMessages));
  });
  function clearMessages() {
    localStorage.setItem("messages", JSON.stringify([]));
    setChatMessages([]);
  }

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
      <button onClick={clearMessages}>Clear</button>
    </div>
  );
}
export default App;
