import React, { useState, useRef, useEffect } from "react";
import { Card, Form, Button, Container } from "react-bootstrap";
import { ChatMessage } from "../types";
import { generateAIResponse, createBotMessage } from "../services/aiChatbot";
import { useCart } from "../context/CartContext";

const AIChatbot: React.FC = () => {
  const greeting =
    "?? Hello! Welcome to **FoodieAI**! ???\n\n" +
    "I'm your AI assistant. I can help you:\n\n" +
    "• Browse our premium menu ??\n" +
    "• Get personalized recommendations ?\n" +
    "• Track your delivery ??\n" +
    "• Answer questions about payment ??\n\n" +
    "How can I assist you today? ??";

  const [messages, setMessages] = useState<ChatMessage[]>([
    createBotMessage(greeting, [
      "Browse Menu",
      "What's popular?",
      "Delivery Options",
      "Contact Us",
    ]),
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { items } = useCart();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: "chat_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9),
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text, items);
      const botMessage = createBotMessage(response.message, response.options);
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleOptionClick = (option: string) => {
    handleSend(option);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <Container className="py-4" style={{ maxWidth: "800px" }}>
      <Card
        className="shadow-lg border-0"
        style={{
          borderRadius: "20px",
          overflow: "hidden",
          height: "calc(100vh - 120px)",
        }}
      >
        <Card.Header
          className="text-white py-3 border-0"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <div className="d-flex align-items-center">
            <div
              className="d-flex align-items-center justify-content-center rounded-circle bg-white me-3"
              style={{ width: "40px", height: "40px" }}
            >
              <span style={{ fontSize: "1.3rem" }}>??</span>
            </div>
            <div>
              <h5 className="mb-0 fw-bold">FoodieAI Assistant</h5>
              <small style={{ opacity: 0.8 }}>
                <span
                  className="d-inline-block rounded-circle bg-success me-1"
                  style={{ width: "8px", height: "8px" }}
                ></span>
                Online
              </small>
            </div>
          </div>
        </Card.Header>

        <Card.Body
          className="overflow-auto"
          style={{ background: "#f8f9fe", flex: 1 }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                "d-flex mb-3 " +
                (msg.sender === "user"
                  ? "justify-content-end"
                  : "justify-content-start")
              }
            >
              <div
                className="p-3"
                style={{
                  maxWidth: "80%",
                  borderRadius:
                    msg.sender === "user"
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                  background:
                    msg.sender === "user"
                      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                      : "#ffffff",
                  color: msg.sender === "user" ? "#fff" : "#333",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                  whiteSpace: "pre-wrap",
                }}
              >
                <div style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                  {msg.text.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < msg.text.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>

                {msg.options &&
                  msg.options.length > 0 &&
                  msg.sender === "bot" && (
                    <div className="mt-3 d-flex flex-wrap gap-2">
                      {msg.options.map((option, idx) => (
                        <Button
                          key={idx}
                          variant="outline-primary"
                          size="sm"
                          className="rounded-pill fw-medium"
                          style={{
                            borderColor: "#667eea",
                            color: "#667eea",
                            fontSize: "0.8rem",
                          }}
                          onClick={() => handleOptionClick(option)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="d-flex mb-3">
              <div
                className="p-3"
                style={{
                  borderRadius: "18px 18px 18px 4px",
                  background: "#ffffff",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                }}
              >
                <div className="d-flex gap-1">
                  <span
                    className="typing-dot"
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#667eea",
                      animation: "typing 1.4s infinite",
                    }}
                  ></span>
                  <span
                    className="typing-dot"
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#667eea",
                      animation: "typing 1.4s infinite 0.2s",
                    }}
                  ></span>
                  <span
                    className="typing-dot"
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#667eea",
                      animation: "typing 1.4s infinite 0.4s",
                    }}
                  ></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </Card.Body>

        <Card.Footer className="border-0 bg-white p-3">
          <Form onSubmit={handleSubmit}>
            <div className="d-flex gap-2">
              <Form.Control
                type="text"
                placeholder="Ask me anything about our menu..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="rounded-pill border-0 bg-light px-4"
                style={{ height: "50px", fontSize: "0.95rem" }}
              />
              <Button
                type="submit"
                variant="primary"
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  border: "none",
                }}
                disabled={!input.trim() || isTyping}
              >
                <i className="bi bi-send-fill"></i>
              </Button>
            </div>
          </Form>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default AIChatbot;

