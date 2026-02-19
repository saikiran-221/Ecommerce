import { useState } from 'react'
import {Chatbot} from 'supersimpledev'
import './ChatInput.css'

export function ChatInput({ chatMessages, setChatMessages }) {
      const [inputText, setInputText] = useState('');
      const [isChatInputTop, setIsChatInputTop] = useState(false);
      function saveInputText(event) {
        setInputText(event.target.value);
      }

      function sendMessage() {

        const newChatMessages = [
          ...chatMessages,
          {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID()
          }
        ];

        setChatMessages(newChatMessages);

        const response = Chatbot.getResponse(inputText);

        setChatMessages([
          ...newChatMessages,
          {
            message: response,
            sender: 'robot',
            id: crypto.randomUUID()
          }
        ]);

        setInputText('');
      }

      return (
        <div className="chat-input-container" style={{ order: isChatInputTop ? -1 : 0 }}>
          <button
            className="move-button"
            onClick={() => setIsChatInputTop(!isChatInputTop)}
          >
            {isChatInputTop ? 'Move to Bottom' : 'Move to Top'}
          </button>
          <input
            placeholder="Send a message to chatbot"
            size="30"
            onChange={saveInputText}
            value={inputText}
            className="chat-input"
          />
          <button
            onClick={sendMessage} className="send-button"
          >Send</button>
        </div>

      );

    }
