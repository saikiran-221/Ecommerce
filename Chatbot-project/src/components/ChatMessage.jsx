import RobotProfileImage from '.././assets/robot.png'
import UserProfileImage from '.././assets/user.png'

import './ChatMessage.css'

export function ChatMessage({ message, sender }) {

  // const {message , sender} = props; props is a parameter we can replace it
  // const message = props.message; it is called destructuring
  // const sender = props.sender; 

  /*
  if(sender === 'robot'){
    return(
        <div >
          <img src="robot.png" alt="user" width="50" />  
          {message}          
        </div>
    );
  }
  */

  return (
    <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
      {sender === 'robot' &&
        <img src={RobotProfileImage}
          alt="robot"
          className="chat-message-profile"
        />}
      <div className="chat-message-text">
        {message}
      </div>
      {sender === 'user' &&
        <img src={UserProfileImage}
          alt="user"
          className="chat-message-profile"
        />}
    </div>
  );
}