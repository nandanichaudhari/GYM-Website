import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  X,
  Send,
  User,
  Dumbbell,
  Calendar,
  AlertCircle,
  Zap,
  Target,
  Award,
} from "lucide-react";
import Markdown from "react-markdown";
import { chatWithAI } from "../services/geminiService";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "### Welcome to IRONFIT AI 💪\n\nI can help you with:\n- **Membership plans**\n- **Weight loss / muscle gain programs**\n- **Trainer details**\n- **Free trial booking**\n\nHow can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/919110000000?text=Hi, I want to know more about gym membership plans.",
      "_blank"
    );
  };

  const handleSend = async (text?: string) => {
    const messageText = text || input;

    if (!messageText.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await chatWithAI([
        ...messages,
        userMessage,
      ].map((m) => ({ role: m.role, content: m.content })));

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          response.text ||
          "Sorry, I could not generate a response right now.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: "error-" + Date.now(),
          role: "assistant",
          content:
            "### AI Assistant Error\n\nPlease check your **Gemini API key** and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const QuickReply = ({
    text,
    icon: Icon,
    onClick,
  }: {
    text: string;
    icon: any;
    onClick?: () => void;
  }) => (
    <button
      onClick={onClick || (() => handleSend(text))}
      className="px-3 py-2 bg-orange-500/10 text-orange-500 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-orange-500 hover:text-black transition-all border border-orange-500/20 flex items-center gap-2 whitespace-normal"
    >
      <Icon size={12} />
      <span>{text}</span>
    </button>
  );

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="fixed right-6 bottom-24 w-[min(420px,calc(100vw-32px))] h-[min(650px,calc(100vh-120px))] max-w-[calc(100vw-32px)] max-h-[calc(100vh-120px)] overflow-hidden rounded-[24px] bg-[#070707]/95 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col max-sm:right-2.5 max-sm:bottom-20 max-sm:w-[calc(100vw-20px)] max-sm:h-[calc(100vh-100px)] max-sm:rounded-[18px]"
          >
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-5 flex justify-between items-center text-black shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                  <Dumbbell size={20} className="text-orange-500" />
                </div>

                <div>
                  <h3 className="font-black text-lg uppercase italic leading-none">
                    IRONFIT <span className="text-white/60">AI</span>
                  </h3>
                  <p className="text-[9px] font-black uppercase tracking-[0.15em] opacity-70 mt-1">
                    Elite Intel • Online
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleWhatsApp}
                  className="w-9 h-9 rounded-xl bg-black/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <MessageCircle size={18} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-xl bg-black/10 flex items-center justify-center hover:bg-black/20 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex mb-5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex gap-3 max-w-[88%] ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        msg.role === "user"
                          ? "bg-orange-500 border-orange-500"
                          : "bg-white/5 border-white/10"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <User size={16} className="text-black" />
                      ) : (
                        <Zap size={16} className="text-orange-500" />
                      )}
                    </div>

                    <div
                      className={`p-4 rounded-2xl text-[13px] leading-relaxed break-words overflow-hidden ${
                        msg.role === "user"
                          ? "bg-orange-500 text-black font-bold rounded-tr-none"
                          : "bg-white/5 text-white/90 rounded-tl-none border border-white/10"
                      }`}
                    >
                      <div className="prose prose-invert prose-xs max-w-full">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Zap size={16} className="text-orange-500 animate-spin" />
                  </div>

                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10 flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 py-3 border-t border-white/10 flex flex-wrap gap-2 shrink-0">
              <QuickReply text="WhatsApp" icon={MessageCircle} onClick={handleWhatsApp} />
              <QuickReply text="Free Trial" icon={Calendar} />
              <QuickReply text="Weight Loss" icon={Target} />
              <QuickReply text="Plans" icon={Award} />
            </div>

            <div className="p-4 bg-black border-t border-white/10 shrink-0">
              <div className="flex gap-2 bg-white/[0.04] p-1 rounded-2xl border border-white/10 focus-within:border-orange-500/50">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend();
                  }}
                  placeholder="Ask IRONFIT AI..."
                  className="flex-1 bg-transparent px-4 py-2.5 outline-none text-[13px] text-white placeholder:text-white/30 min-w-0"
                />

                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 bg-orange-500 text-black rounded-xl flex items-center justify-center hover:bg-orange-400 transition-all disabled:opacity-30"
                >
                  <Send size={18} />
                </button>
              </div>

              <p className="text-[9px] text-center text-white/25 mt-3 uppercase font-black tracking-[0.2em] flex items-center justify-center gap-2">
                <AlertCircle size={9} /> Operational Intelligence
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[24px] shadow-2xl flex items-center justify-center transition-all duration-500 border-2 ${
          isOpen
            ? "bg-white border-white text-black rotate-90"
            : "bg-orange-500 border-orange-500 text-black"
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

export default AIAssistant;