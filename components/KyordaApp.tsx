import React, { useState } from 'react';

// Types
interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Concept {
  id: string;
  title: string;
  wisdom: string;
  explanation: string;
  knowledgeChecks: KnowledgeCheck[];
}

// Curriculum Data
const concepts: Concept[] = [
  {
    id: 'atoms',
    title: 'The Building Blocks of Everything',
    wisdom: "Every atom in your body was forged in the heart of a dying star. You are literally made of stardust.",
    explanation: `Atoms are the fundamental building blocks of all matter. Everything you see, touch, and breathe is made of atoms.

An atom consists of three types of particles:

• Protons (positive charge) - found in the nucleus
• Neutrons (no charge) - found in the nucleus  
• Electrons (negative charge) - orbiting the nucleus

The number of protons defines what element an atom is. Carbon always has 6 protons. Oxygen always has 8. This is called the atomic number.`,
    knowledgeChecks: [
      {
        id: 'atom1',
        question: "What determines which element an atom is?",
        options: ["Number of electrons", "Number of protons", "Number of neutrons", "Size of the atom"],
        correct: 1,
        explanation: "The number of protons in the nucleus defines the element. Carbon always has 6 protons, oxygen has 8, etc."
      }
    ]
  },
  {
    id: 'electrons',
    title: 'Electrons: The Dancers of Chemistry',
    wisdom: "Electrons don't orbit like planets - they exist as probability clouds, everywhere and nowhere at once.",
    explanation: `Electrons are the key players in chemistry. They determine how atoms bond together to form molecules.

Key facts about electrons:

• They have almost no mass compared to protons and neutrons
• They carry a negative charge that balances the positive protons
• They exist in "orbitals" - regions of probability around the nucleus
• The outermost electrons (valence electrons) determine bonding behavior

When atoms share or transfer electrons, they form chemical bonds - the glue that holds molecules together.`,
    knowledgeChecks: [
      {
        id: 'elec1',
        question: "Which electrons determine how an atom bonds?",
        options: ["Core electrons", "Valence (outermost) electrons", "All electrons equally", "Only paired electrons"],
        correct: 1,
        explanation: "Valence electrons in the outermost shell determine bonding behavior. They're the ones that interact with other atoms."
      }
    ]
  },
  {
    id: 'carbon',
    title: 'Carbon: The Star of Organic Chemistry',
    wisdom: "Carbon can form 4 bonds, creating endless molecular possibilities - from simple methane to complex DNA.",
    explanation: `Carbon is unique among elements. With 6 electrons (configuration 1s² 2s² 2p²), it has 4 valence electrons available for bonding.

This means carbon can form 4 covalent bonds with other atoms, allowing it to:

• Chain together into long molecules
• Form rings and complex 3D structures
• Bond with hydrogen, oxygen, nitrogen, and itself
• Create the backbone of all organic molecules

This versatility makes carbon the foundation of all life - from simple sugars to proteins to DNA itself.`,
    knowledgeChecks: [
      {
        id: 'carbon1',
        question: "How many bonds can carbon form?",
        options: ["2 bonds", "3 bonds", "4 bonds", "6 bonds"],
        correct: 2,
        explanation: "Carbon has 4 valence electrons, allowing it to form 4 covalent bonds. This is why carbon is the backbone of organic chemistry!"
      }
    ]
  }
];

// Nebula Avatar Component
const NebulaAvatar = ({ size = 'normal' }: { size?: 'small' | 'normal' | 'large' }) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    normal: 'w-24 h-24',
    large: 'w-32 h-32'
  };
  
  return (
    <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 animate-pulse shadow-lg`} 
         style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }} />
  );
};

// Main App Component
export default function KyordaApp() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'learning' | 'complete'>('welcome');
  const [currentConcept, setCurrentConcept] = useState(0);
  const [knowledgeAnswers, setKnowledgeAnswers] = useState<Record<string, number>>({});
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const concept = concepts[currentConcept];

  // Handle chat submission
  const handleSendMessage = async () => {
    if (!chatInput.trim() || isThinking) return;
    
    const userMessage = chatInput.trim();
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsThinking(true);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Context: Teaching about "${concept.title}". Student asks: ${userMessage}`,
          conversationHistory: chatHistory
        })
      });
      
      const data = await response.json();
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.message || "I'm having trouble connecting. Please try again." }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "Connection issue. Please try again." }]);
    } finally {
      setIsThinking(false);
    }
  };

  // Handle next concept
  const handleNext = () => {
    if (currentConcept < concepts.length - 1) {
      setCurrentConcept(currentConcept + 1);
      setKnowledgeAnswers({});
    } else {
      setCurrentScreen('complete');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Welcome Screen
  if (currentScreen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6">
        <div className="max-w-md mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold tracking-wide">KY'ORDA</h1>
          <p className="text-purple-200 text-xl">From Confidence to Competency</p>
          
          <div className="flex justify-center my-8">
            <NebulaAvatar size="large" />
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-left space-y-4">
            <p className="text-purple-100 leading-relaxed">
              Welcome, stellar traveler. You are made of stardust, forged in the hearts of ancient stars.
            </p>
            <p className="text-purple-100 leading-relaxed">
              I am Ky'Orda, your guide through the quantum realm. Together, we'll explore carbon - 
              the cosmic element that makes life possible.
            </p>
            <p className="text-purple-100 leading-relaxed font-semibold">
              Ask me anything, anytime. I'm here to help you truly understand.
            </p>
          </div>
          
          <button 
            onClick={() => setCurrentScreen('learning')}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-105"
          >
            Begin Quantum Journey →
          </button>
        </div>
      </div>
    );
  }

  // Completion Screen
  if (currentScreen === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <NebulaAvatar size="large" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Quantum Milestone Reached!</h1>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-left">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Your Achievement</h3>
            <p className="text-gray-700 leading-relaxed">
              You've completed the quantum foundation module! You now understand atoms, electrons, 
              and carbon at a deeper level. This knowledge is the bedrock of all organic chemistry.
            </p>
          </div>
          
          <button 
            onClick={() => {
              setCurrentScreen('welcome');
              setCurrentConcept(0);
              setKnowledgeAnswers({});
              setRatings({});
            }}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg"
          >
            Explore Again
          </button>
        </div>
      </div>
    );
  }

  // Learning Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-white shadow-md p-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Foundations of Chemistry</h2>
            <p className="text-xs text-gray-600">{concept.title}</p>
          </div>
          <NebulaAvatar size="small" />
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* Progress */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-purple-900">Concept {currentConcept + 1} of {concepts.length}</span>
            <span className="text-purple-900 font-bold">{Math.round(((currentConcept + 1) / concepts.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
              style={{ width: `${((currentConcept + 1) / concepts.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Ask Button */}
        <button
          onClick={() => setShowChat(true)}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
        >
          💬 Ask Ky'Orda a Question
        </button>

        {/* Wisdom Card */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-2xl">✨</span>
            <h3 className="text-lg font-bold text-gray-900">Cosmic Wisdom</h3>
          </div>
          <p className="text-gray-700 italic leading-relaxed">"{concept.wisdom}"</p>
        </div>

        {/* Explanation */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Deep Dive</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">
            {concept.explanation}
          </div>
          
          {/* Thumbs Rating */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Was this helpful?</span>
              {ratings[concept.id] === undefined ? (
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setRatings(prev => ({ ...prev, [concept.id]: 1 }))}
                    className="p-2 rounded-full hover:bg-green-100 text-gray-400 hover:text-green-500"
                  >
                    👍
                  </button>
                  <button 
                    onClick={() => setRatings(prev => ({ ...prev, [concept.id]: 0 }))}
                    className="p-2 rounded-full hover:bg-red-100 text-gray-400 hover:text-red-500"
                  >
                    👎
                  </button>
                </div>
              ) : (
                <span className={ratings[concept.id] === 1 ? 'text-green-500' : 'text-orange-500'}>
                  {ratings[concept.id] === 1 ? '👍 Thanks!' : '👎 We\'ll improve!'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Knowledge Check */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-2xl">✓</span>
            <h3 className="text-lg font-bold text-gray-900">Knowledge Check</h3>
          </div>
          
          {concept.knowledgeChecks.map((check) => {
            const userAnswer = knowledgeAnswers[check.id];
            const isAnswered = userAnswer !== undefined;
            const isCorrect = userAnswer === check.correct;
            
            return (
              <div key={check.id} className="bg-teal-50 rounded-lg p-4">
                <p className="text-teal-900 font-semibold mb-3">{check.question}</p>
                <div className="space-y-2">
                  {check.options.map((option, idx) => {
                    let btnClass = "w-full text-left px-4 py-3 rounded-lg transition-all text-sm ";
                    if (!isAnswered) {
                      btnClass += "bg-white hover:bg-teal-100 border-2 border-teal-200";
                    } else if (userAnswer === idx && isCorrect) {
                      btnClass += "bg-green-200 border-2 border-green-500 text-green-900";
                    } else if (userAnswer === idx) {
                      btnClass += "bg-red-200 border-2 border-red-500 text-red-900";
                    } else if (idx === check.correct) {
                      btnClass += "bg-green-100 border-2 border-green-400";
                    } else {
                      btnClass += "bg-gray-100 opacity-50";
                    }
                    
                    return (
                      <button
                        key={idx}
                        onClick={() => !isAnswered && setKnowledgeAnswers(prev => ({ ...prev, [check.id]: idx }))}
                        className={btnClass}
                        disabled={isAnswered}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className={`mt-3 p-3 rounded-lg ${isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}>
                    <p className="text-sm">{isCorrect ? '✅ ' : '💡 '}{check.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleNext}
          disabled={Object.keys(knowledgeAnswers).length < concept.knowledgeChecks.length}
          className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
            Object.keys(knowledgeAnswers).length >= concept.knowledgeChecks.length
              ? 'bg-gradient-to-r from-green-500 to-teal-500 shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {currentConcept < concepts.length - 1 ? 'Continue to Next Concept →' : 'Complete Module 🎉'}
        </button>
      </div>

      {/* Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md h-[70vh] flex flex-col shadow-2xl">
            <div className="flex items-center space-x-3 p-4 border-b">
              <NebulaAvatar size="small" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Ky'Orda</h3>
                <p className="text-xs text-gray-600">{isThinking ? 'Thinking...' : 'Your quantum guide'}</p>
              </div>
              <button onClick={() => setShowChat(false)} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  <p className="text-sm">Ask me anything about {concept.title}!</p>
                </div>
              )}
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                    msg.role === 'user' ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-900'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isThinking && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-xl text-sm">Thinking...</div>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim() || isThinking}
                  className="px-4 bg-purple-500 text-white rounded-xl disabled:bg-gray-300"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
