// frontend/src/components/FloatAI.jsx
import React, { useState, useEffect } from 'react';

const FloatAI = () => {
  const [visible, setVisible] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'h') {
        document.addEventListener('keyup', detectSequence);
      }
    };

    let sequence = '';
    const detectSequence = (e) => {
      sequence += e.key.toLowerCase();
      if (sequence.endsWith('c') && !e.ctrlKey) {
        setVisible(false); // Ctrl+H+C
      }
      if (sequence.endsWith('cr') && !e.ctrlKey) {
        setVisible(true); // Ctrl+H+C+R
      }
      if (sequence.length > 3) sequence = sequence.slice(-3);
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('keyup', detectSequence);
    };
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: 'user', text: input }]);
    setInput('');
    // TODO: send to AI backend API /api/ai
    setMessages(prev => [...prev, { from: 'ai', text: 'This is a mock AI response.' }]);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white border shadow-lg rounded-lg flex flex-col">
      <div className="bg-blue-600 text-white p-2 rounded-t-lg font-bold">
        AI Help — Press Ctrl+H+C to hide; Ctrl+H+C+R to show
      </div>
      <div className="flex-1 p-2 overflow-y-auto h-60">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.from === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded ${msg.from === 'user' ? 'bg-blue-200' : 'bg-gray-200'}`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <div className="p-2 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border p-1 rounded flex-1 mr-2"
          placeholder="Type your question..."
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-3 rounded">Send</button>
      </div>
    </div>
  );
};

export default FloatAI;
