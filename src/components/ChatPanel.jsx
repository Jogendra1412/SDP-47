import { useState } from "react";

function ChatPanel() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <div className="w-80 bg-white border-l p-4 flex flex-col">
      <h3 className="font-semibold mb-4">Team Chat</h3>

      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="bg-slate-100 p-2 rounded-lg text-sm"
          >
            {msg}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border p-2 rounded-lg"
          placeholder="Type message..."
        />
        <button
          onClick={sendMessage}
          className="bg-primary text-white px-3 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatPanel;