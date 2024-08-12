import React, { useState } from 'react'
import ChatNavbar from './ChatNavbar'
import SelectNavbar from './SelectNavbar'
import Messages from './Messages'
import MessageSend from './MessageSend'

const ChatView = () => {
  const [qMsg, setqMsg] = useState({});
  const [isqMsg, setisqMsg] = useState(false);
  const getQMsg = (qMessage)=>{
    setqMsg(qMessage);
    setisqMsg(true);
  }
  const isReply = (value)=>{
    setisqMsg(value);
  }
  const getisReply = ()=>{return isqMsg;}
  return (
    <div className='d-flex flex-dir-col chatView'>
     <SelectNavbar/>
     {/* <ChatNavbar/> */}
     <Messages getQMsg={getQMsg}/>
     <MessageSend quotedMessage={qMsg} isReply={isReply} getisReply={getisReply}/>
    </div>
  )
}

export default ChatView