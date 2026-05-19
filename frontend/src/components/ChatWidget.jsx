import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import "../styles/ChatWidget.css";

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const hasToken = Boolean(localStorage.getItem("token"));

  const push = (msg) => {
    setMessages((m) => [...m, msg]);
  };

  useEffect(() => {
    if (!open || !hasToken || historyLoaded) return;

    const loadHistory = async () => {
      try {
        const res = await API.get("/ai/chat/history");
        if (res?.data?.history) {
          setMessages(
            res.data.history.map((item) => ({
              from: item.from,
              text: item.text,
            }))
          );
        }
      } catch (err) {
        console.error("Failed to load chat history", err);
      } finally {
        if (mountedRef.current) setHistoryLoaded(true);
      }
    };

    loadHistory();
  }, [open, hasToken, historyLoaded]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;

    push({ from: "user", text });
    setInput("");

    if (!hasToken) {
      push({ from: "assistant", text: "Please login to use the chat. Click Login." });
      return;
    }

    setLoading(true);
    try {
      // quick command: /analyze <complaintId>
      if (text.startsWith("/analyze ")) {
        const cid = text.replace("/analyze ", "").trim();
        const res = await API.post("/ai/analyze", { complaintId: cid });
        push({ from: "assistant", text: res.data.result || JSON.stringify(res.data) });
      } else {
        const res = await API.post("/ai/chat", { message: text });
        const reply = res.data.reply || res.data.result || "(no response)";
        push({ from: "assistant", text: reply });
      }
    } catch (err) {
      push({ from: "assistant", text: "Error: " + (err?.response?.data?.message || err.message) });
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  return (
    <div className={`chat-widget ${open ? "open" : ""}`}>
      <div className="chat-panel">
        <div className="chat-header">
          <strong>Support Chat</strong>
          <div>
            <button onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
        </div>

        <div className="chat-body">
          {messages.length === 0 && (
            <div className="chat-empty">
              <p>Ask about filing complaints, status, or enter <code>/analyze &lt;complaintId&gt;</code>.</p>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`cw-msg ${m.from}`}>
              <div className="cw-text">{m.text}</div>
            </div>
          ))}
        </div>

        <div className="chat-footer">
          {!hasToken ? (
            <div className="chat-login">
              <Link to="/login" onClick={() => setOpen(false)}>Login to chat</Link>
            </div>
          ) : (
            <>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message or /analyze <id>"
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend} disabled={loading}>{loading ? "..." : "Send"}</button>
            </>
          )}
        </div>
      </div>

      {!open && (
        <button className="chat-bubble" onClick={() => setOpen(true)} aria-label="Open chat">
          💬
        </button>
      )}
    </div>
  );
}

export default ChatWidget;
