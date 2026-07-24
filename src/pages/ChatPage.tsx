import React from 'react';
import AIChatbot from '../components/AIChatbot';

const ChatPage: React.FC = () => {
  return (
    <div className="min-vh-100 pt-5" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <AIChatbot />
    </div>
  );
};

export default ChatPage;
