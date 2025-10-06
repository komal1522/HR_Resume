import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,Upload, Users,Search,Filter, X, Send,
  Loader, CheckCircle, AlertCircle,Plus,Edit, Save, Download,
  Linkedin,FileText,Briefcase, Mail, Phone,MapPin,Calendar,Award, 
  Code,Menu,ChevronDown, ChevronRight,
} from "lucide-react";

// Design Tokens
const tokens = {
  colors: {
    primary: "#6366f1",
    primaryDark: "#4f46e5",
    primaryLight: "#818cf8",
    secondary: "#8b5cf6",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    gray: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
    },
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
    },
  },
  borderRadius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  },
};

// Mock AI Response Simulator
const simulateAIResponse = async (message, context) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (
    message.toLowerCase().includes("name:") ||
    message.toLowerCase().includes("candidate")
  ) {
    const name = message.split(":")[1]?.trim() || "John Doe";
    return {
      type: "profile_found",
      data: {
        name: name,
        email: `${name.toLowerCase().replace(" ", ".")}@email.com`,
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        linkedin: `linkedin.com/in/${name.toLowerCase().replace(" ", "-")}`,
        summary:
          "Experienced software engineer with 5+ years in full-stack development",
        skills: [
          "React",
          "Node.js",
          "Python",
          "AWS",
          "Docker",
          "TypeScript",
          "MongoDB",
          "REST APIs",
        ],
        experience: [
          {
            company: "Tech Corp",
            role: "Senior Developer",
            duration: "2021-2024",
          },
          {
            company: "StartupXYZ",
            role: "Full Stack Developer",
            duration: "2019-2021",
          },
        ],
        education: "BS Computer Science, Stanford University",
      },
    };
  } else if (
    message.toLowerCase().includes("resume") ||
    message.toLowerCase().includes("cv")
  ) {
    return {
      type: "resume_parsed",
      message:
        "Resume parsed successfully! I extracted skills, experience, and education. Would you like to review the candidate profile?",
    };
  } else if (
    message.toLowerCase().includes("form") ||
    message.toLowerCase().includes("populate")
  ) {
    return {
      type: "form_ready",
      message:
        "Candidate form has been auto-populated with all available data. You can review and edit any field before submission.",
    };
  }

  return {
    type: "general",
    message:
      'I can help you with candidate profiling! Try:\n• "Name: [Candidate Name]" to search LinkedIn\n• Upload a resume for parsing\n• Ask me to populate the candidate form',
  };
};

// Reusable Components
const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  onClick,
  className = "",
  disabled = false,
}) => {
  const variants = {
    primary: `bg-[${tokens.colors.primary}] hover:bg-[${tokens.colors.primaryDark}] text-white`,
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    outline: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    ghost: "text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      style={{ boxShadow: variant === "primary" ? tokens.shadows.sm : "none" }}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  error,
}) => (
  <div className="space-y-1">
    {label && (
      <label className="block text-sm font-medium text-gray-700">{label}</label>
    )}
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Icon size={18} />
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full ${
          Icon ? "pl-10" : "pl-3"
        } pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

const Card = ({ children, className = "", hover = false }) => (
  <div
    className={`bg-white rounded-xl p-6 transition-all duration-300 ${
      hover ? "hover:shadow-lg cursor-pointer" : ""
    } ${className}`}
    style={{ boxShadow: tokens.shadows.md }}
  >
    {children}
  </div>
);

const SkillTag = ({ skill, removable = false, onRemove }) => (
  <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium transition-all hover:bg-indigo-200">
    <Code size={14} />
    {skill}
    {removable && (
      <button onClick={onRemove} className="ml-1 hover:text-indigo-900">
        <X size={14} />
      </button>
    )}
  </span>
);

const MessageBubble = ({ message, isUser, type }) => {
  const bubbleStyle = isUser
    ? "bg-indigo-600 text-white ml-auto"
    : "bg-gray-100 text-gray-800";

  return (
    <div
      className={`max-w-[80%] ${
        isUser ? "ml-auto" : "mr-auto"
      } animate-slideIn`}
    >
      <div className={`rounded-2xl px-4 py-3 ${bubbleStyle}`}>
        {type === "profile_found" && !isUser && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-green-600 font-semibold">
              <CheckCircle size={18} />
              Profile Found!
            </div>
            <p className="text-sm opacity-90">{message}</p>
          </div>
        )}
        {type === "loading" && !isUser && (
          <div className="flex items-center gap-2">
            <Loader className="animate-spin" size={18} />
            <span>Processing...</span>
          </div>
        )}
        {(!type || type === "general") && (
          <p className="whitespace-pre-line">{message}</p>
        )}
      </div>
      <div
        className={`text-xs text-gray-400 mt-1 ${
          isUser ? "text-right" : "text-left"
        }`}
      >
        {new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto animate-scaleIn"
        style={{ boxShadow: tokens.shadows.xl }}
      >
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// Main Application Component
const App = () => {
  const [currentView, setCurrentView] = useState("landing");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI HR assistant. I can help you search for candidates on LinkedIn, parse resumes, and auto-fill candidate forms. How can I help you today?",
      isUser: false,
      type: "general",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [candidateData, setCandidateData] = useState(null);
  const [candidates, setCandidates] = useState(() => {
    const saved = localStorage.getItem("hrCandidates");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = { id: Date.now(), text: inputMessage, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    const loadingMsg = {
      id: Date.now() + 1,
      text: "",
      isUser: false,
      type: "loading",
    };
    setMessages((prev) => [...prev, loadingMsg]);

    const response = await simulateAIResponse(inputMessage, candidateData);

    setMessages((prev) => prev.filter((msg) => msg.type !== "loading"));

    if (response.type === "profile_found") {
      setCandidateData(response.data);
      const aiMessage = {
        id: Date.now() + 2,
        text: `Found ${response.data.name}'s profile! I've extracted their information from LinkedIn including ${response.data.skills.length} skills and work experience. Would you like me to populate the candidate form?`,
        isUser: false,
        type: "profile_found",
      };
      setMessages((prev) => [...prev, aiMessage]);
    } else {
      const aiMessage = {
        id: Date.now() + 2,
        text: response.message,
        isUser: false,
        type: response.type,
      };
      setMessages((prev) => [...prev, aiMessage]);
    }

    setIsLoading(false);
  };

  const handleResumeUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setShowResumeModal(false);
  setIsLoading(true);

  const formData = new FormData();
  formData.append('resume', file);

  try {
    const res = await fetch('http://localhost:5000/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    console.log(data);

    // Simulate parsing response
    const parsedData = {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 987-6543",
      location: "New York, NY",
      linkedin: "linkedin.com/in/sarah-johnson",
      summary: "Product Manager with 7+ years driving product strategy",
      skills: ["Product Management","Agile","Scrum","Analytics","UX Design","SQL","Jira","A/B Testing"],
      experience: [
        { company: "Tech Giant Inc", role: "Senior PM", duration: "2020-2024" },
        { company: "Growth Startup", role: "Product Manager", duration: "2017-2020" },
      ],
      education: "MBA, Harvard Business School",
    };

    setCandidateData(parsedData);
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        text: `Resume parsed successfully! Extracted profile for ${parsedData.name}`,
        isUser: false,
        type: 'resume_parsed',
      },
    ]);

  } catch (err) {
    console.error(err);
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        text: 'Failed to upload resume.',
        isUser: false,
        type: 'error',
      },
    ]);
  }

  setIsLoading(false);
};


const handleSaveCandidate = () => {
  if (candidateData) {
    const newCandidate = {
      ...candidateData,
      id: Date.now(),
      status: 'New',
      addedDate: new Date().toLocaleDateString()
    };
    const updated = [...candidates, newCandidate];
    setCandidates(updated);
    localStorage.setItem('hrCandidates', JSON.stringify(updated)); // ADD THIS LINE
    setShowFormModal(false);
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: `Candidate ${candidateData.name} saved successfully!`,
      isUser: false,
      type: 'success'
    }]);
  }
};

  // Landing Page
  if (currentView === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <style>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
          @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
          .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
          .animate-slideUp { animation: slideUp 0.6s ease-out; }
          .animate-slideIn { animation: slideIn 0.4s ease-out; }
          .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
        `}</style>

        {/* Navigation */}
        <nav
          className="bg-white border-b sticky top-0 z-40"
          style={{ boxShadow: tokens.shadows.sm }}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-gray-900">
                AI HR Assistant
              </span>
            </div>
            <Button onClick={() => setCurrentView("chat")} icon={MessageCircle}>
              Get Started
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center animate-slideUp">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Intelligent Candidate Profiling
            <span className="block text-indigo-600 mt-2">Powered by AI</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Automate candidate data collection from LinkedIn, parse resumes
            instantly, and auto-populate HR forms with intelligent skill
            extraction
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setCurrentView("chat")}
              size="lg"
              icon={MessageCircle}
            >
              Start Chat Interface
            </Button>
            <Button
              onClick={() => setCurrentView("dashboard")}
              variant="outline"
              size="lg"
              icon={Users}
            >
              View Dashboard
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Powerful Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Linkedin className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                LinkedIn Integration
              </h3>
              <p className="text-gray-600">
                Automatically fetch candidate profiles from LinkedIn with
                comprehensive work history and skills
              </p>
            </Card>

            <Card hover>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Resume Parsing</h3>
              <p className="text-gray-600">
                Upload resumes and extract skills, experience, education, and
                contact information instantly
              </p>
            </Card>

            <Card hover>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="text-green-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Auto-Fill Forms</h3>
              <p className="text-gray-600">
                Intelligently populate standardized HR forms with extracted data
                and clear indicators
              </p>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  // Chat Interface
if (currentView === "chat") {
  return (
    <div className="h-screen flex bg-gray-50">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-slideIn { animation: slideIn 0.4s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
      `}</style>

      {/* Sidebar */}
      <div className={`bg-white border-r transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="text-white" size={20} />
            </div>
            <span className="font-bold text-lg">AI HR Assistant</span>
          </div>

          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-50 text-indigo-600 font-medium">
              <MessageCircle size={18} />
              Chat Interface
            </button>
            <button onClick={() => setCurrentView("dashboard")} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-600">
              <Users size={18} />
              Dashboard
            </button>
            <button onClick={() => setCurrentView("landing")} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-600">
              <ChevronRight size={18} />
              Home
            </button>
          </div>

          <div className="pt-6 border-t space-y-2">
            <Button variant="outline" icon={Upload} className="w-full" onClick={() => setShowResumeModal(true)}>
              Upload Resume
            </Button>
            {candidateData && (
              <Button variant="primary" icon={FileText} className="w-full" onClick={() => setShowFormModal(true)}>
                View Form
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-semibold">Candidate Profiling Chat</h1>
          </div>
          <div className="flex gap-2">
            {candidateData && (
              <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                <CheckCircle size={14} />
                Profile Loaded
              </span>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <MessageBubble key={msg.id} message={msg.text} isUser={msg.isUser} type={msg.type} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t p-4">
          <div className="max-w-4xl mx-auto flex gap-3">
            <button onClick={() => setShowResumeModal(true)} className="p-3 hover:bg-gray-100 rounded-lg transition-colors" title="Upload Resume">
              <Upload size={20} className="text-gray-600" />
            </button>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type: Name: John Smith or upload resume..."
              className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={isLoading}
            />
            <Button onClick={handleSendMessage} icon={Send} disabled={isLoading || !inputMessage.trim()}>
              {isLoading ? <Loader className="animate-spin" size={18} /> : 'Send'}
            </Button>
          </div>
        </div>
      </div>

      {/* Resume Upload Modal */}
      <Modal isOpen={showResumeModal} onClose={() => setShowResumeModal(false)} title="Upload Resume">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-indigo-500 transition-colors cursor-pointer">
            <input type="file" onChange={handleResumeUpload} accept=".pdf,.doc,.docx" className="hidden" id="resume-upload" />
            <label htmlFor="resume-upload" className="cursor-pointer">
              <Upload size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-medium mb-2">Drop resume here or click to browse</p>
              <p className="text-sm text-gray-500">Supports PDF, DOC, DOCX</p>
            </label>
          </div>
        </div>
      </Modal>

      {/* Candidate Form Modal */}
      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)} title="Candidate Profile Form">
        {candidateData && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-medium text-blue-900">Auto-Populated Data</p>
                <p className="text-sm text-blue-700">Fields filled from LinkedIn/resume. Review and edit as needed.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Input label="Full Name" value={candidateData.name} icon={Users} />
              <Input label="Email" value={candidateData.email} icon={Mail} type="email" />
              <Input label="Phone" value={candidateData.phone} icon={Phone} />
              <Input label="Location" value={candidateData.location} icon={MapPin} />
            </div>

            <Input label="LinkedIn Profile" value={candidateData.linkedin} icon={Linkedin} />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
              <textarea value={candidateData.summary} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" rows="3" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Skills ({candidateData.skills.length})</label>
              <div className="flex flex-wrap gap-2">
                {candidateData.skills.map((skill, idx) => (
                  <SkillTag key={idx} skill={skill} />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Work Experience</label>
              <div className="space-y-3">
                {candidateData.experience.map((exp, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-start gap-3">
                      <Briefcase className="text-indigo-600 mt-1" size={20} />
                      <div>
                        <p className="font-semibold">{exp.role}</p>
                        <p className="text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          <Calendar size={14} />
                          {exp.duration}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={handleSaveCandidate} icon={Save} className="flex-1">
                Save Candidate
              </Button>
              <Button variant="outline" icon={Download}>
                Export
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

  // return// Dashboard View - Complete Section
  if (currentView === "dashboard") {
    return (
      <div className="min-h-screen bg-gray-50">
        <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>

        {/* Header */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Users className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-semibold">Candidate Dashboard</h1>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setCurrentView("chat")}
                variant="outline"
                icon={MessageCircle}
              >
                Chat Interface
              </Button>
              <Button onClick={() => setCurrentView("landing")} variant="ghost">
                Home
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Total Candidates</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {candidates.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Users className="text-indigo-600" size={24} />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">New Today</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {
                      candidates.filter(
                        (c) => c.addedDate === new Date().toLocaleDateString()
                      ).length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Plus className="text-green-600" size={24} />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Profiles Parsed</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {candidates.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FileText className="text-purple-600" size={24} />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    Avg Skills/Candidate
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {candidates.length > 0
                      ? Math.round(
                          candidates.reduce(
                            (acc, c) => acc + c.skills.length,
                            0
                          ) / candidates.length
                        )
                      : 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Award className="text-orange-600" size={24} />
                </div>
              </div>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search candidates by name, email, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  icon={Search}
                />
              </div>
              <Button variant="outline" icon={Filter}>
                Filters
              </Button>
              <Button onClick={() => setCurrentView("chat")} icon={Plus}>
                Add Candidate
              </Button>
            </div>
          </Card>

          {/* Candidates List */}
          {candidates.length === 0 ? (
            <Card className="text-center py-12">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No Candidates Yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start by adding candidates through the chat interface or
                uploading resumes
              </p>
              <Button
                onClick={() => setCurrentView("chat")}
                icon={MessageCircle}
              >
                Go to Chat Interface
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {candidates
                .filter(
                  (c) =>
                    searchQuery === "" ||
                    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    c.skills.some((s) =>
                      s.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                )
                .map((candidate) => (
                  <Card key={candidate.id} hover className="animate-fadeIn">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                        {candidate.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {candidate.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {candidate.summary}
                            </p>
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            {candidate.status}
                          </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-2 mb-3 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Mail size={14} />
                            {candidate.email}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone size={14} />
                            {candidate.phone}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={14} />
                            {candidate.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            Added {candidate.addedDate}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <Briefcase size={14} className="text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {candidate.experience[0].role} at{" "}
                            {candidate.experience[0].company}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {candidate.skills.slice(0, 5).map((skill, idx) => (
                            <SkillTag key={idx} skill={skill} />
                          ))}
                          {candidate.skills.length > 5 && (
                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                              +{candidate.skills.length - 5} more
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" icon={Edit}>
                            Edit
                          </Button>
                          <Button size="sm" variant="outline" icon={FileText}>
                            View Profile
                          </Button>
                          <Button size="sm" variant="outline" icon={Download}>
                            Export
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          )}
        </div>
      </div>
    );
  }
};

export default App;

