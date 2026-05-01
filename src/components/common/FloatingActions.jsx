// src/components/common/FloatingActions.jsx
import { useState, useEffect, useRef } from "react";
import { trackClick } from "../../utils/analytics";

// ============================================================================
// CONFIGURATION (DO NOT MODIFY - PRESERVED AS-IS)
// ============================================================================
const GROQ_KEY = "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";
const WHATSAPP_NUM = "919437152172";
const CALL_NUM = "9437152172";

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function FloatingActions() {
  // ─── State Management ─────────────────────────────────────────────────────
  const [aiOpen, setAiOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      html: "Hi! I'm <strong>Shivam</strong>, your IAIAC admissions assistant.<br><br>To send you course details + <strong>FREE demo class link</strong>, please share:<br>1. Your full name<br>2. Your WhatsApp number",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [collected, setCollected] = useState(false);

  // ─── Refs ─────────────────────────────────────────────────────────────────
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const speechRecogRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // ─── Effects ──────────────────────────────────────────────────────────────
  // Initialize Speech Recognition
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const recog = new SR();
      recog.lang = "en-IN";
      recog.continuous = false;
      recog.interimResults = false;
      recog.onresult = (e) => {
        const txt = e.results[0][0].transcript;
        setInput(txt);
        setIsRecording(false);
        setTimeout(() => handleSendDirect(txt), 300);
      };
      recog.onerror = () => setIsRecording(false);
      recog.onend = () => setIsRecording(false);
      speechRecogRef.current = recog;
    }
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    if (aiOpen) {
      setTimeout(
        () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }),
        100
      );
    }
  }, [messages, aiOpen]);

  // Auto-focus input when chat opens
  useEffect(() => {
    if (aiOpen) setTimeout(() => inputRef.current?.focus(), 200);
  }, [aiOpen]);

  // ─── Helper Functions ─────────────────────────────────────────────────────
  const speak = (txt) => {
    const synth = synthRef.current;
    synth.cancel();
    const clean = txt.replace(/<[^>]+>/g, "").replace(/\*/g, "");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-IN";
    utter.rate = 0.95;
    const voices = synth.getVoices();
    const v =
      voices.find((v) => v.lang === "en-IN") ||
      voices.find((v) => v.name.includes("Male"));
    if (v) utter.voice = v;
    synth.speak(utter);
  };

  const addMsg = (html, role) => {
    setMessages((prev) => [...prev, { role, html }]);
  };

  const extractName = (txt) =>
    txt.split(" ").slice(0, 3).join(" ").replace(/\d+/g, "").trim() || "there";

  const extractPhone = (txt) => {
    const digits = txt.replace(/\D/g, "");
    return digits.slice(-10);
  };

  const getGroqResponse = async (msg, name) => {
    const systemPrompt = `You are Shivam, IAIAC Admissions Assistant (Institute of Artificial Intelligence and Applied Centre). STRICT RULES: 1. ONLY discuss: AI, Machine Learning, Data Science, Deep Learning, Computer Vision, NLP, Robotics, Cloud AI, MLOps, Cybersecurity 2. NEVER give mental health advice. If emotional distress: "I'm sorry you're struggling. Please contact KIRAN Helpline: 1800-599-0019 (free 24/7). For courses, I'm here to help!" 3. NEVER mention fees unless user says "fee", "cost", "price", "how much" 4. ALWAYS highlight: 97% placement, 60+ industry partners, top AI and tech companies hiring 5. Basic coding knowledge NOT mandatory - we teach from basics 7. When interest shown: "Special discounts available NOW! Call/WhatsApp +91 9437152172" 8. Keep responses short (under 3 sentences), encouraging, career-focused 9. Target: 10th/12th pass, graduates, career switchers (16-45 yrs) 10. Student's name is ${name || "unknown"}. Use their name occasionally to be personal.`;

    const resp = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: msg },
          ],
          temperature: 0.7,
          max_tokens: 250,
        }),
      }
    );
    if (!resp.ok) throw new Error("Groq error");
    const data = await resp.json();
    return data.choices[0].message.content;
  };

  // ─── Message Handler ──────────────────────────────────────────────────────
  const handleSendDirect = async (text) => {
    const txt = text.trim();
    if (!txt || loading) return;

    addMsg(txt, "user");
    setInput("");
    setLoading(true);

    try {
      // Step 1: Collect Name
      if (!studentName) {
        const name = extractName(txt);
        setStudentName(name);
        const reply = `Thanks, <strong>${name}</strong>! Now share your WhatsApp number (10 digits) and I'll send you course details + a FREE demo class link.`;
        addMsg(reply, "bot");
        speak(`Thanks ${name}! Please share your WhatsApp number.`);
        setLoading(false);
        return;
      }

      // Step 2: Collect Phone
      if (!studentPhone) {
        const phone = extractPhone(txt);
        if (!/^[6-9]\d{9}$/.test(phone)) {
          addMsg(
            "Invalid number. Please share a valid 10-digit Indian WhatsApp number (e.g. 9876543210).",
            "bot"
          );
          setLoading(false);
          return;
        }
        setStudentPhone(phone);
        setCollected(true);

        setTimeout(() => {
          window.open(
            `https://wa.me/${WHATSAPP_NUM}?text=Hi%20IAIAC!%20I'm%20${encodeURIComponent(
              studentName
            )}.%20Please%20share%20course%20details%20and%20FREE%20demo%20class%20link!`,
            "_blank"
          );
        }, 2000);

        const reply = `Perfect, <strong>${studentName}</strong>! Our team will WhatsApp you within 1 hour with:<br>- Personalized course options<br>- FREE demo class link<br>- <strong>Special discount offer</strong><br><br>You can also call us at <strong>+91 ${CALL_NUM}</strong><br><br>Which creative field excites you?<br>AI/ML | Data Science | Deep Learning | Computer Vision | NLP | Robotics`;
        addMsg(reply, "bot");
        speak(
          `Great ${studentName}! Check your WhatsApp for course details. Which creative field interests you most?`
        );
        setLoading(false);
        return;
      }

      // Step 3: AI Response
      const reply = await getGroqResponse(txt, studentName);
      addMsg(reply, "bot");
      speak(reply);
    } catch {
      addMsg(
        "For instant help, call/WhatsApp us at <strong>+91 " + CALL_NUM + "</strong>",
        "bot"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => handleSendDirect(input);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleMic = () => {
    if (!speechRecogRef.current) return;
    if (isRecording) {
      speechRecogRef.current.stop();
      setIsRecording(false);
    } else {
      speechRecogRef.current.start();
      setIsRecording(true);
    }
  };

  // ─── External Links ───────────────────────────────────────────────────────
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
    "Hi! I'm interested in IAIAC courses."
  )}`;
  const callUrl = `tel:+91${CALL_NUM}`;

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      {/* Shivam Chat Window */}
      {aiOpen && (
        <div
          className="z-[9999] fixed flex flex-col overflow-hidden"
          style={{
            bottom: "80px",
            right: "16px",
            width: "min(370px, calc(100vw - 32px))",
            height: "min(540px, calc(100vh - 160px))",
            borderRadius: "24px",
            boxShadow:
              "0 24px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(206,220,54,0.2)",
            background: "#1e1e20",
          }}
        >
          {/* Header */}
          <div
            className="flex flex-shrink-0 justify-between items-center px-4 py-3"
            style={{
              background: "#2a2a2c",
              borderBottom: "1px solid rgba(206,220,54,0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div
                  className="flex justify-center items-center shadow-lg rounded-full w-10 h-10 font-black text-xl"
                  style={{ background: "#C9973A", color: "#fff", fontFamily: "Georgia, serif" }}
                >
                  S
                </div>
                <span
                  className="-right-0.5 -bottom-0.5 absolute border-2 rounded-full w-3 h-3"
                  style={{ background: "#22c55e", borderColor: "#08395D" }}
                />
              </div>
              <div>
                <p className="font-bold text-white leading-tight" style={{ fontSize: "15px" }}>
                  Shivam
                </p>
                <p className="text-xs" style={{ color: "#C9973A", opacity: 0.85 }}>
                  AI assistant - IAIAC
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center rounded-full w-8 h-8 hover:scale-110 transition-all"
                style={{ background: "#25D366" }}
              >
                <WhatsAppIcon size={15} />
              </a>
              <a
                href={callUrl}
                className="flex justify-center items-center rounded-full w-8 h-8 hover:scale-110 transition-all"
                style={{ background: "#FF4D8D" }}
              >
                <CallIcon size={14} />
              </a>
              <button
                onClick={() => setAiOpen(false)}
                className="flex justify-center items-center hover:bg-background-light/10 ml-1 rounded-full w-8 h-8 text-white/50 hover:text-white transition-all"
                style={{ fontSize: "16px" }}
              >
                x
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 space-y-3 px-4 py-3 overflow-y-auto"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(206,220,54,0.2) transparent",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "bot" && (
                  <div
                    className="flex flex-shrink-0 justify-center items-center mt-1 mr-2 rounded-full w-6 h-6 font-bold text-xs"
                    style={{ background: "#C9973A", color: "#fff" }}
                  >
                    S
                  </div>
                )}
                <div
                  className="px-3 py-2.5 max-w-[82%] text-sm leading-relaxed"
                  style={
                    msg.role === "user"
                      ? {
                          background: "#C9973A",
                          color: "#fff",
                          borderRadius: "18px 18px 4px 18px",
                          fontWeight: 500,
                        }
                      : {
                          background: "rgba(255,255,255,0.07)",
                          color: "rgba(255,255,255,0.93)",
                          borderRadius: "18px 18px 18px 4px",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }
                  }
                  dangerouslySetInnerHTML={{ __html: msg.html }}
                />
              </div>
            ))}
            {loading && (
              <div className="flex justify-start items-end gap-2">
                <div
                  className="flex flex-shrink-0 justify-center items-center rounded-full w-6 h-6 font-bold text-xs"
                  style={{ background: "#C9973A", color: "#fff" }}
                >
                  S
                </div>
                <div
                  className="px-4 py-3 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderBottomLeftRadius: "4px",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="block rounded-full w-2 h-2"
                        style={{
                          background: "#C9973A",
                          animation: "dotBounce 1.2s infinite",
                          animationDelay: `${i * 0.2}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chips */}
          <div
            className="flex flex-shrink-0 gap-2 px-4 py-2 overflow-x-auto"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            {["AI Courses", "Fees", "Placement", "Free Demo"].map((q) => (
              <button
                key={q}
                onClick={() => handleSendDirect(q)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs whitespace-nowrap hover:scale-105 transition-all"
                style={{
                  background: "rgba(109,180,50,0.12)",
                  color: "#C9973A",
                  border: "1px solid rgba(206,220,54,0.25)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div
            className="flex flex-shrink-0 items-center gap-2 px-3 pt-2 pb-3"
            style={{ background: "rgba(0,0,0,0.15)" }}
          >
            <button
              onClick={toggleMic}
              className="flex flex-shrink-0 justify-center items-center rounded-full w-10 h-10 transition-all"
              style={{
                background: isRecording ? "#ef4444" : "rgba(255,255,255,0.08)",
                animation: isRecording ? "micPulse 1s infinite" : "none",
              }}
            >
              {isRecording ? (
                <span style={{ color: "white", fontSize: "12px", fontWeight: "bold" }}>
                  REC
                </span>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.6)">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                </svg>
              )}
            </button>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Shivam..."
              className="flex-1 px-4 py-2.5 rounded-2xl outline-none text-white text-sm"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(206,220,54,0.15)",
                color: "white",
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="flex flex-shrink-0 justify-center items-center disabled:opacity-30 rounded-full w-10 h-10 hover:scale-110 transition-all"
              style={{ background: "#C9973A", color: "#fff" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ✅ MOBILE / TABLET: Bottom-right positioning (above arrow button) */}
      <div
        className="lg:hidden z-[9998] fixed flex flex-col gap-2"
        style={{ bottom: "100px", right: "16px" }}
      >
        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex justify-center items-center shadow-xl w-14 h-14 overflow-hidden wa-tab"
          style={{ background: "#25D366", color: "#fff", borderRadius: "12px" }}
          aria-label="WhatsApp"
          onClick={() => trackClick("WhatsApp Mobile Tab", "Floating CTA")}
        >
          <div className="absolute wa-msg-1" />
          <div className="absolute wa-msg-2" />
          <div className="absolute wa-msg-3" />
          <div className="z-10 relative wa-icon">
            <WhatsAppIcon size={24} />
          </div>
          <div className="right-0 bottom-1.5 left-0 absolute flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block rounded-full w-1.5 h-1.5"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  animation: "dotBounce 1.4s ease-in-out infinite",
                  animationDelay: `${i * 0.25}s`,
                }}
              />
            ))}
          </div>
        </a>

        {/* Call */}
        <a
          href={callUrl}
          className="relative flex justify-center items-center shadow-xl w-14 h-14 overflow-hidden call-tab"
          style={{ background: "#FF4D8D", color: "#fff", borderRadius: "12px" }}
          aria-label="Call"
          onClick={() => trackClick("Call Mobile Tab", "Floating CTA")}
        >
          <div className="call-ring" style={{ animationDelay: "0s" }} />
          <div className="call-ring" style={{ animationDelay: "0.5s" }} />
          <div className="call-ring" style={{ animationDelay: "1s" }} />
          <div className="z-10 relative call-icon">
            <CallIcon size={24} />
          </div>
          <div className="top-1.5 right-0 left-0 absolute flex justify-center items-end gap-0.5">
            {[2, 4, 6].map((h, i) => (
              <span
                key={i}
                className="block rounded-sm w-1"
                style={{
                  height: `${h}px`,
                  background: "#fff",
                  opacity: 0.8,
                  animation: "signalPulse 1.5s ease-in-out infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </a>

        {/* AI tab */}
        <button
          onClick={() => setAiOpen((v) => !v)}
          className="relative flex justify-center items-center shadow-xl w-14 h-14 overflow-hidden ai-tab"
          style={{ background: "#fff", color: "#fff", borderRadius: "12px" }}
          aria-label="Chat with Shivam"
        >
          <div className="absolute inset-0 ai-shimmer" />
          <div className="z-10 relative flex flex-col items-center gap-0.5">
            <AIIcon size={22} />
            <span style={{ fontSize: "10px", fontWeight: 900, lineHeight: 1 }}>AI</span>
          </div>
        </button>
      </div>

      {/* DESKTOP: Right side bar */}
      <div
        className="hidden z-[9998] fixed lg:flex items-center gap-3 shadow-2xl px-5 py-3 rounded-full"
        style={{
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(30,30,32,0.97)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(206,220,54,0.2)",
        }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden hover:scale-105 transition-all"
          style={{ background: "#25D366", color: "#fff" }}
          onClick={() => trackClick("WhatsApp Desktop Bar", "Floating CTA")}
        >
          <div className="z-10 relative flex items-center gap-2 wa-icon">
            <WhatsAppIcon size={18} />
          </div>
          <div className="right-3 bottom-0.5 absolute flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block rounded-full w-1 h-1"
                style={{
                  background: "rgba(255,255,255,0.5)",
                  animation: "dotBounce 1.4s infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </a>

        <a
          href={callUrl}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden hover:scale-105 transition-all"
          style={{ background: "#FF4D8D", color: "#fff" }}
          onClick={() => trackClick("Call Desktop Bar", "Floating CTA")}
        >
          <div className="desktop-call-ring" style={{ animationDelay: "0s" }} />
          <div className="desktop-call-ring" style={{ animationDelay: "0.6s" }} />
          <div className="z-10 relative flex items-center gap-2">
            <div className="call-icon">
              <CallIcon size={18} />
            </div>
          </div>
        </a>

        <button
          onClick={() => {
            trackClick("Ask Shivam Desktop", "Floating CTA");
            setAiOpen((v) => !v);
          }}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden hover:scale-105 transition-all"
          style={{
            background: aiOpen ? "#C9973A" : "rgba(255,255,255,0.1)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <div className="absolute inset-0 ai-shimmer" />
          <div className="z-10 relative flex items-center gap-2">
            <AIIcon size={18} />
          </div>
        </button>
      </div>

      {/* Styles */}
      <style>{`
        @keyframes dotBounce {
          0%,60%,100% { transform:translateY(0); opacity:0.5; }
          30% { transform:translateY(-5px); opacity:1; }
        }
        .wa-icon { animation: waPulse 2s ease-in-out infinite; }
        @keyframes waPulse {
          0%,100% { transform:scale(1) rotate(0deg); }
          25% { transform:scale(1.1) rotate(-5deg); }
          75% { transform:scale(1.1) rotate(5deg); }
        }
        .wa-msg-1,.wa-msg-2,.wa-msg-3 {
          width:18px; height:6px; border-radius:4px;
          background:rgba(255,255,255,0.3);
          left:50%; transform:translateX(-50%);
          animation:msgFloat 2.4s ease-in-out infinite;
        }
        .wa-msg-1 { bottom:22px; animation-delay:0s; width:22px; }
        .wa-msg-2 { bottom:22px; animation-delay:0.8s; width:14px; }
        .wa-msg-3 { bottom:22px; animation-delay:1.6s; width:18px; }
        @keyframes msgFloat {
          0% { opacity:0; transform:translateX(-50%) translateY(0) scale(0.7); }
          20% { opacity:0.8; transform:translateX(-50%) translateY(-6px) scale(1); }
          60% { opacity:0.5; transform:translateX(-50%) translateY(-14px) scale(0.9); }
          100% { opacity:0; transform:translateX(-50%) translateY(-22px) scale(0.7); }
        }
        .call-ring {
          position:absolute; width:32px; height:32px; border-radius:50%;
          border:1.5px solid rgba(255,255,255,0.6); opacity:0;
          animation:ringExpand 2s ease-out infinite;
        }
        @keyframes ringExpand {
          0% { transform:scale(0.6); opacity:0.9; }
          100% { transform:scale(2.5); opacity:0; }
        }
        .call-icon { animation:phoneShake 2s ease-in-out infinite; }
        @keyframes phoneShake {
          0%,50%,100% { transform:rotate(0deg); }
          10% { transform:rotate(-15deg); }
          20% { transform:rotate(15deg); }
          30% { transform:rotate(-10deg); }
          40% { transform:rotate(10deg); }
        }
        @keyframes signalPulse {
          0%,100% { opacity:0.4; }
          50% { opacity:1; }
        }
        .desktop-call-ring {
          position:absolute; inset:0; border-radius:9999px;
          border:1px solid rgba(255,255,255,0.5); opacity:0;
          animation:desktopRing 2s ease-out infinite;
        }
        @keyframes desktopRing {
          0% { transform:scale(1); opacity:0.6; }
          100% { transform:scale(1.15); opacity:0; }
        }
        .ai-shimmer {
          background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.2) 50%,transparent 65%);
          background-size:200% 100%;
          animation:shimmerSweep 2.5s ease-in-out infinite;
          pointer-events:none;
        }
        @keyframes shimmerSweep {
          0% { background-position:200% center; }
          100% { background-position:-200% center; }
        }
        .wa-tab,.call-tab,.ai-tab {
          transition:transform 0.2s ease, box-shadow 0.2s ease;
        }
        .wa-tab:hover,.call-tab:hover,.ai-tab:hover {
          transform:translateY(-5px);
          box-shadow:0 8px 20px rgba(0,0,0,0.3);
        }
        @keyframes micPulse {
          0%,100% { box-shadow:0 0 0 0 rgba(239,68,68,0.7); }
          50% { box-shadow:0 0 0 8px rgba(239,68,68,0); }
        }
      `}</style>
    </>
  );
}

// ============================================================================
// ICON COMPONENTS (PRESERVED AS-IS)
// ============================================================================
function WhatsAppIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CallIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function AIIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 010 2h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 010-2h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2M7.5 13A1.5 1.5 0 006 14.5 1.5 1.5 0 007.5 16 1.5 1.5 0 009 14.5 1.5 1.5 0 007.5 13m9 0A1.5 1.5 0 0015 14.5 1.5 1.5 0 0016.5 16 1.5 1.5 0 0018 14.5 1.5 1.5 0 0016.5 13z" />
    </svg>
  );
}