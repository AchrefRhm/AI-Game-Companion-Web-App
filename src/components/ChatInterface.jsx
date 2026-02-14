import { useState, useRef, useEffect } from 'react';

export default function ChatInterface({ messages, onSendMessage }) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const message = input;
    setInput('');
    setIsTyping(true);

    await onSendMessage(message);

    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <div className="chat-title">
          <span className="chat-icon">💬</span>
          <h3>AI Assistant</h3>
        </div>
        <div className="chat-status">
          <span className="status-dot active"></span>
          <span>Ready to help</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <div className="welcome-icon">🤖</div>
            <h3>Welcome to your AI Game Companion!</h3>
            <p>Ask me anything about strategies, tips, or how to improve your gameplay.</p>
            <div className="quick-questions">
              <button onClick={() => setInput('How can I improve my gameplay?')}>
                How can I improve?
              </button>
              <button onClick={() => setInput('What are the best strategies?')}>
                Best strategies?
              </button>
              <button onClick={() => setInput('How to counter enemies?')}>
                Counter strategies?
              </button>
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={msg.id || index}
            className={`chat-message ${msg.role} slide-in-up`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="message-avatar">
              {msg.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              <div className="message-text">{msg.content}</div>
              <div className="message-time">
                {new Date(msg.created_at).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="chat-message assistant slide-in-up">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          className="chat-input"
        />
        <button type="submit" className="send-btn" disabled={!input.trim()}>
          <span>Send</span>
          <span className="send-icon">➤</span>
        </button>
      </form>
    </div>
  );
}
