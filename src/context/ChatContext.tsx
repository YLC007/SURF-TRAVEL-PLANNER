import { createContext, useState } from 'react';

type ChatContextType = {
  messages: string[];
  setMessages: React.Dispatch<React.SetStateAction<string[]>>;
  currentInput: string;
  setCurrentInput: React.Dispatch<React.SetStateAction<string>>;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const [messages, setMessages] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState('');

  return (
    <ChatContext.Provider value={{ messages, setMessages, currentInput, setCurrentInput }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContext;