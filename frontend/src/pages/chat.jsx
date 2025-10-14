import { useEffect, useState } from 'react';
import io from 'socket.io-client';

function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);
    newSocket.on('chatMessage', (data) => {
      setMessages(prev => [...prev, data]);
    });
    return () => newSocket.close();
  }, []);
  const handleSendMessage = () => {
    if (socket && inputMessage.trim()) {
      socket.emit('chatMessage', {
        text: inputMessage,
        timestamp: new Date()
      });
      setInputMessage(''); // Clear input
    }
  };

  return (
    <div>
      hi
      <div>
        {messages.map((msg, i) => (
          <div key={i}>{msg.text}</div>
        ))}
      </div>

      {/* Input and Send button */}
      <input
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={handleSendMessage}>Send</button>
    </div>
  );
}
export default ChatApp;