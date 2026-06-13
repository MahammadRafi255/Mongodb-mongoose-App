//create chat component to send and receive messages using socket.io
import { useEffect, useState } from 'react'
import { io } from 'socket.io-client';

const socket = io('http://localhost:8080');

window.socket = socket;

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message === '') return;
    console.log('emitting send message', message);
    socket.emit('send message', message);
    setMessage('');
  };

  useEffect(() => {
    const receiveMessageHandler = (data) => {
      console.log('received message', data);
      setMessages((prev) => [...prev, data]);
    };

    const connectHandler = () => {
      console.log('socket connected', socket.id);
    };

    const connectErrorHandler = (error) => {
      console.error('socket connect error', error);
    };

    socket.on('connect', connectHandler);
    socket.on('connect_error', connectErrorHandler);
    socket.on('receive message', receiveMessageHandler);

    return () => {
      socket.off('connect', connectHandler);
      socket.off('connect_error', connectErrorHandler);
      socket.off('receive message', receiveMessageHandler);
    };
  }, []);

  return (
    <div>
      <h1>Chat Application</h1>
      <input
        type='text'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder='Type your message...'
      />
      <button onClick={sendMessage}>Send</button>
      <div>
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>
    </div>
  );
}

export default Chat;