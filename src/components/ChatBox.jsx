import { useState } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message) return;
    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div>
      <h4 style={{ marginBottom: "20px" }}>Team Chat</h4>

      <div style={{ minHeight: "200px", marginBottom: "20px" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              background: "#6366f1",
              color: "white",
              padding: "8px 12px",
              borderRadius: "12px",
              marginBottom: "8px",
              width: "fit-content"
            }}
          >
            {msg}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #e2e8f0"
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            background: "#6366f1",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBox;