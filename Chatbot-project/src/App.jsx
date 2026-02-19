import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages';

import './App.css'

function App() {

  const [chatMessages, setChatMessages] = useState([]);

  // const [chatMessages,setChatMessages] = array; the above is just a shortcut used in javaScript 
  // const chatMessages = array[0];
  // const setChatMessages = array[1]; the above is just a shortcut used in javaScript 


  return (
    <div className="app-container">

      <ChatMessages
        chatMessages={chatMessages}
      />

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
