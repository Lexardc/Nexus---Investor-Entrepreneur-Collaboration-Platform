import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Plus, Search } from "lucide-react";
import { useState } from "react";

interface Message {
  id: number;
  sender: string;
  senderAvatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

interface ChatMessage {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
}

export default function Messages() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = sessionStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const [selectedChat, setSelectedChat] = useState<Message | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const conversations: Message[] = [
    {
      id: 1,
      sender: "John Smith",
      senderAvatar: "JS",
      lastMessage: "Let's discuss the investment timeline",
      timestamp: "2 hours ago",
      unread: true,
    },
    {
      id: 2,
      sender: "Sarah Chen",
      senderAvatar: "SC",
      lastMessage: "Thanks for the introduction!",
      timestamp: "1 day ago",
      unread: false,
    },
    {
      id: 3,
      sender: "Mike Johnson",
      senderAvatar: "MJ",
      lastMessage: "Looking forward to our meeting",
      timestamp: "3 days ago",
      unread: false,
    },
  ];

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "John Smith",
      content: "Hi there! I wanted to follow up on the Series A details",
      timestamp: "10:30 AM",
    },
    {
      id: 2,
      sender: "You",
      content:
        "Hi John! Sure, I'd be happy to discuss. When works best for you?",
      timestamp: "10:45 AM",
    },
    {
      id: 3,
      sender: "John Smith",
      content:
        "Let's discuss the investment timeline and terms. Can we schedule a call?",
      timestamp: "11:00 AM",
    },
  ]);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          sender: "You",
          content: messageInput,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setMessageInput("");
    }
  };

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-120px)]">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground">
            Stay connected with your network
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100%-120px)]">
          {/* Conversations List */}
          <Card className="p-4 flex flex-col">
            <div className="mb-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-input"
                />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Message
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedChat(conv)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedChat?.id === conv.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-muted border border-transparent"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {conv.senderAvatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-sm ${
                        conv.unread
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}>
                        {conv.sender}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {conv.lastMessage}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {conv.timestamp}
                      </p>
                    </div>
                    {conv.unread && (
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Chat Area */}
          {selectedChat ? (
            <Card className="lg:col-span-2 p-6 flex flex-col">
              {/* Chat Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
                    {selectedChat.senderAvatar}
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground">
                      {selectedChat.sender}
                    </h2>
                    <p className="text-xs text-muted-foreground">Online</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Schedule Call
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender === "You"
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === "You"
                            ? "text-white/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleSendMessage();
                  }}
                  className="border-input"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="lg:col-span-2 flex items-center justify-center text-center p-8">
              <div>
                <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  No conversation selected
                </h2>
                <p className="text-muted-foreground">
                  Choose a conversation to start messaging
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
