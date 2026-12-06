import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Plus,
  LoaderCircle,
  MessageSquare,
} from "lucide-react";

import "../styles/ai-assistant.css";

export default function AIAssistant({
  messages = [],
  loading = false,
  onSend,
  onNewConversation,
  title = "BIOVERSE AI",
  subtitle = "Your intelligent Life Sciences learning companion.",
  placeholder = "Ask me anything about Life Sciences...",
}) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  function handleSubmit(event) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading || !onSend) return;

    onSend(message);
    setInput("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <section className="ai-assistant">
      <header className="ai-assistant-header">
        <div className="ai-assistant-brand">
          <div className="ai-assistant-avatar">
            <Bot size={25} />
            <span className="ai-online-indicator" />
          </div>

          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          className="ai-new-conversation"
          onClick={onNewConversation}
          disabled={!onNewConversation || loading}
          aria-label="Start a new conversation"
        >
          <Plus size={17} />
          <span>New chat</span>
        </button>
      </header>

      <div className="ai-assistant-messages" aria-live="polite">
        {messages.length === 0 && (
          <div className="ai-welcome">
            <div className="ai-welcome-icon">
              <Sparkles size={30} />
            </div>

            <h3>Welcome to BIOVERSE AI</h3>

            <p>
              Learn, explore and understand Life Sciences with
              an intelligent learning companion.
            </p>

            <div className="ai-suggestions">
              <span>What can you help me learn?</span>
              <span>Explain a difficult scientific concept.</span>
              <span>Help me prepare for an examination.</span>
              <span>Generate practice questions for me.</span>
            </div>
          </div>
        )}

        {messages.map((message, index) => {
          const isUser = message.role === "user";

          return (
            <div
              key={message.id || index}
              className={`ai-message ${isUser ? "user-message" : "assistant-message"}`}
            >
              <div className="ai-message-avatar">
                {isUser ? <User size={17} /> : <Bot size={18} />}
              </div>

              <div className="ai-message-content">
                <span className="ai-message-author">
                  {isUser ? "You" : "BIOVERSE AI"}
                </span>

                <div className="ai-message-text">
                  {message.content}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="ai-message assistant-message">
            <div className="ai-message-avatar">
              <Bot size={18} />
            </div>

            <div className="ai-message-content">
              <span className="ai-message-author">BIOVERSE AI</span>

              <div className="ai-typing">
                <LoaderCircle size={17} className="ai-loading-icon" />
                Thinking...
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="ai-assistant-input" onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={2}
          maxLength={4000}
          disabled={loading}
          aria-label="Your message to BIOVERSE AI"
        />

        <div className="ai-input-footer">
          <span>
            <MessageSquare size={13} />
            AI can make mistakes. Verify important scientific information.
          </span>

          <button
            type="submit"
            disabled={!input.trim() || loading || !onSend}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}