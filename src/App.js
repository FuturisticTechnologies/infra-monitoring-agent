import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const SPRING_BOOT_URL = "http://localhost:8082/api/chat";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const chatWindowRef = useRef(null);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt) return;

    const nextMessages = [...messages, { role: "user", content: prompt }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post(SPRING_BOOT_URL, {
        message: prompt,
      });
      const reply = response.data?.reply ?? "No response text";
      setMessages([...nextMessages, { role: "assistant", content: reply }]);
    } catch (e) {
      // Mirrors the original's blanket try/except around the requests call
      setError(
        "Could not communicate to the spring boot server, something goes wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      {/* ---------------- Sidebar: Realtime server stats ---------------- */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>⚡ Realtime server stats</h2>
        </div>

        <div className="sidebar-body">
          <div className="metric-widget">
            <div className="metric-label">Agent Status</div>
            <div className="metric-value">
              <span className="status-dot" />
              Connected ✅
            </div>
          </div>

          <p>
            Ask the agent to check actual statistics using live tool
            execution
          </p>
        </div>
      </aside>

      {/* ---------------- Main content ---------------- */}
      <main className="main-content">
        <div className="hero-banner">
          <h1 className="page-title">🖥️ Intelligent DevOps Agent</h1>
          <p className="page-subtitle">
            AI-powered infrastructure monitoring, on demand.
          </p>
        </div>

        <div className="columns-row">
          {/* chat_col, info_col = st.columns([2, 1]) */}
          <div className="chat-col">
            <div className="chat-window" ref={chatWindowRef}>
              {messages.length === 0 && (
                <div className="empty-hint">
                  No messages yet — try one of the suggested commands.
                </div>
              )}
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-message ${msg.role}`}>
                  <span className="chat-avatar">
                    {msg.role === "user" ? "🙂" : "🤖"}
                  </span>
                  <div className="chat-bubble">{msg.content}</div>
                </div>
              ))}
              {loading && (
                <div className="chat-message assistant">
                  <span className="chat-avatar">🤖</span>
                  <div className="chat-bubble">
                    <div className="st-spinner-row">
                      <span className="st-spinner" />
                      Executing Server side Tools
                    </div>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="st-alert error">
                <span className="st-alert-icon">🚨</span>
                <span>{error}</span>
              </div>
            )}

            <form className="chat-input-row" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Command your Infrastructure...."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
              />
              <button
                type="submit"
                className="chat-send-btn"
                disabled={loading || !input.trim()}
                aria-label="Send"
              >
                ➤
              </button>
            </form>
          </div>

          <div className="info-col">
            <div className="bordered-container">
              <div className="panel-header">
                <h3>💡 Agent Commands</h3>
              </div>

              <div className="panel-body">
                <div className="st-alert info">
                  <span className="st-alert-icon">ℹ️</span>
                  <span>Try typing these instructions precisely</span>
                </div>

                <div className="command-card">
                  <span className="command-icon">🌡️</span>
                  <span className="command-text">
                    "Hey, is the server running hot right now? Check the CPU
                    load."
                  </span>
                </div>
                <div className="command-card">
                  <span className="command-icon">💽</span>
                  <span className="command-text">
                    "How many gigabytes of space do I have left in my root
                    folder C:/ or /?"
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
