import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";
import dayjs from "dayjs";

export function ChatInput({ chatMessages, setChatMessages }) {
  const [isLoading, setIsLoading] = useState(false);

  const [inputText, setInputText] = useState("");
  function saveInputText(event) {
    setInputText(event.target.value);
  }
  async function sendMessage() {
    const time = dayjs().valueOf();
    const timeString = dayjs(time).format("h:mma");
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        timeString: timeString,
      },
    ];
    setChatMessages(newChatMessages);

    setInputText("");
    setIsLoading(true);
    setChatMessages([
      ...newChatMessages,
      {
        message: "Loading...",
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);
    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        timeString: timeString,
      },
    ]);
    setIsLoading(false);
  }

  function onKeyDown(event) {
    if (!isLoading && inputText !== "" && event.key === "Enter") {
      sendMessage();
    }
    if (event.key === "Esc" || event.key === "Escape") {
      setInputText("");
    }
  }
  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={onKeyDown}
        className="chat-input"
      />

      <button
        onClick={() => {
          if (!isLoading && inputText !== "") {
            sendMessage();
          }
        }}
        className="send-button"
      >
        Send
      </button>
    </div>
  );
}
