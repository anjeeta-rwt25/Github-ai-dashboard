// src/components/ChatAssistant.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setOpen(!open);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/ai", {
        prompt: input,
      });

      const aiReply = response.data.reply || "No response.";
      const aiMsg = { sender: "ai", text: aiReply };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Failed to get AI response:", err.response?.data || err.message);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Oops! Something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      {/* Floating button */}
      <div
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          zIndex: 1000,
        }}
      >
        <button
          onClick={toggleChat}
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#24292f",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "28px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          💬
        </button>

        {open && (
          <div
            style={{
              width: "350px",
              height: "450px",
              background: "white",
              color: "black",
              borderRadius: "20px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
              display: "flex",
              flexDirection: "column",
              marginTop: "10px",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "10px",
                background: "#24292f",
                color: "white",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              GitHub AI Assistant
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                padding: "10px",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                    background: msg.sender === "user" ? "#24292f" : "#f1f1f1",
                    color: msg.sender === "user" ? "white" : "black",
                    padding: "8px 12px",
                    borderRadius: "15px",
                    maxWidth: "80%",
                    wordBreak: "break-word",
                  }}
                >
                  {msg.text}
                </div>
              ))}
              {loading && (
                <div style={{ fontStyle: "italic" }}>AI is typing...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div
              style={{
                display: "flex",
                padding: "10px",
                borderTop: "1px solid #ddd",
                gap: "8px",
              }}
            >
              <input
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  borderRadius: "15px",
                  border: "1px solid #ccc",
                  outline: "none",
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  padding: "8px 15px",
                  borderRadius: "15px",
                  background: "#24292f",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
