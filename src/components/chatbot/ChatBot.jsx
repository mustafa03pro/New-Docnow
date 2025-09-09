import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Chatbot.css";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "How may I assist you?",
      sender: "bot",
      options: ["Book an Appointment", "Check Appointment Status"]
    }
  ]);

  const chatContainerRef = useRef(null);
  const navigate = useNavigate();

  const specialties = [
    "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic Surgeon", "Pediatrician",
    "Psychiatrist", "Radiologist", "GeneralPhysician", "Endocrinologist", "Gastroenterologist",
    "Oncologist", "Otolaryngologist (ENT Specialist)", "Nephrologist", "Rheumatologist", "Urologist",
    "Hematologist"
  ];

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleOptionClick = (option) => {
    const userMessage = { text: option, sender: "user" };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      if (option === "Book an Appointment") {
        setMessages(prev => [
          ...prev,
          {
            text: "Please choose a specialty.",
            sender: "bot",
            options: specialties
          }
        ]);
      } else if (option === "Check Appointment Status") {
        navigate("/appointment");
        setIsOpen(false);
        resetChat();
      } else if (specialties.includes(option)) {
        // Navigate to selected specialty route
        let route = "";
        if (option === "Otolaryngologist (ENT Specialist)") {
          route = "/otolaryngologist(entspecialist)";
        } else {
          route = `/${option
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[()]/g, "")
            .replace(/[^a-z\-]/gi, "")}`;
        }

        navigate(route);
        setIsOpen(false);
        resetChat();
      }
    }, 800);
  };

  const resetChat = () => {
    setTimeout(() => {
      setMessages([
        {
          text: "How may I assist you?",
          sender: "bot",
          options: ["Book an Appointment", "Check Appointment Status"]
        }
      ]);
    }, 1000);
  };

  return (
    <div className="chatbot-wrapper">
      <div className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
        <span className="chat-icon">💬</span>
      </div>

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h3>Virtual Assistant</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✖</button>
          </div>

          <div className="chatbot-messages" ref={chatContainerRef}>
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
                {msg.options && (
                  <div className="options-container">
                    {msg.options.map((option, i) => (
                      <button key={i} className="chatbot-option" onClick={() => handleOptionClick(option)}>
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
