import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import logo from "@/assets/alberston-logo.jpg";

// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

// Suggestions List
const suggestions = [
  {
    id: 1,
    text: "Create a customer notification workflow",
    icon: "⚡",
  },
  {
    id: 2,
    text: "Build a data sync agent between systems",
    icon: "🗄️",
  },
  {
    id: 3,
    text: "Set up an automated approval process",
    icon: "🔗",
  },
  {
    id: 4,
    text: "Schedule regular report generation",
    icon: "⏰",
  },
];

export default function AgentBuilder() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Agent Builder assistant. Which Agent would you you like to Build today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");

  // ─────────────────────────────────────────
  // Send Message
  // ─────────────────────────────────────────
  const handleSendMessage = (msg?: string) => {
    const text = msg || inputMessage;

    if (!text.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");

    // Simulated bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text:
          "I understand. Let me help you with that. What specific features would you like to add to your AI agent?",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center overflow-hidden">
            <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
          </div>

          <div>
            <h1 className="text-xl font-semibold text-foreground">
              AI Agent Builder
            </h1>
          </div>
        </div>
      </div>

      {/* Suggestions Section */}
      <div className="max-w-5xl mx-auto w-full px-6 mt-6">
        <h2 className="text-sm text-muted-foreground mb-3">
          Try these suggestions:
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSendMessage(s.text)}
              className="flex items-center gap-3 p-4 rounded-lg border bg-muted/30 hover:bg-muted transition cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-lg text-xl">
                {s.icon}
              </div>
              <span className="text-sm font-medium text-left">{s.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-4 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <span className="text-xs opacity-70 mt-2 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="flex gap-2 max-w-5xl mx-auto">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="flex-1"
            />

            <Button onClick={() => handleSendMessage()} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
