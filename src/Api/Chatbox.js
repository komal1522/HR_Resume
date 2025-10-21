import React, { useState } from "react";
import { uploadResume, sendMessage } from "./apiService";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [file, setFile] = useState(null);
  const [input, setInput] = useState("");

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const result = await uploadResume(file);
      setMessages((prev) => [
        ...prev,
        { text: `✅ Resume parsed: ${result.data.name}`, sender: "bot" },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "❌ Resume upload failed", sender: "bot" },
      ]);
    }
  };

  const handleSendMessage = async () => {
    if (!input) return;
    setMessages((prev) => [...prev, { text: input, sender: "user" }]);
    setInput("");

    try {
      const result = await sendMessage(input);
      setMessages((prev) => [
        ...prev,
        { text: result.message, sender: "bot" },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "❌ Chat failed", sender: "bot" },
      ]);
    }
  };

  return (
    <div className="chatbox-container p-4 bg-gray-900 text-white rounded-lg shadow-xl">
      <div className="messages h-80 overflow-y-auto mb-4">
        {messages.map((msg, idx) => (
          <p
            key={idx}
            className={`${
              msg.sender === "user"
                ? "text-right text-blue-400"
                : "text-left text-green-400"
            }`}
          >
            {msg.text}
          </p>
        ))}
      </div>

      <div className="controls flex gap-2 items-center">
        <input
          type="file"
          onChange={handleFileUpload}
          className="file-input"
        />
        <input
          type="text"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 rounded-md text-black"
        />
        <button
          onClick={handleSendMessage}
          className="bg-blue-600 px-4 py-2 rounded-md"
        >
          Send
        </button>
      </div>
    </div>
  );
}
