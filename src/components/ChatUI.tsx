// components/ChatUI.tsx
import { useState } from 'react';
import { sendQueryToLLM } from '../services/LLMService';

const ChatUI = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = async () => {
    if (!input) return;

    setMessages((prev) => [...prev, `You: ${input}`]);

    try {
      const res = await sendQueryToLLM(input); // Placeholder LLM
      setMessages((prev) => [...prev, `AI: ${res.message}`]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, `AI: An error occurred.`]);
    }

    setInput('');
  };

  return (
    <div className="p-4">
      <div className="bg-white border rounded-md p-4 h-[400px] overflow-y-auto">
        {messages.map((msg, idx) => (
          <p key={idx} className="mb-2">{msg}</p>
        ))}
      </div>
      <div className="flex mt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-md p-2"
          placeholder="Ask about your travel plan..."
        />
        <button onClick={handleSend} className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-md">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatUI;