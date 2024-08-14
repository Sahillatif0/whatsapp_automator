import React, { useContext } from 'react'
import ChatNavbar from './ChatNavbar'
import SelectNavbar from './SelectNavbar'
import Messages from './Messages'
import MessageSend from './MessageSend'
import { myContext } from '../context/context'
import VoiceRecorderTab from './VoiceRecorderTab'

const ChatView = () => {
  const {selectMsgsView, voiceMessageRecordTab} = useContext(myContext)
  return (
    <div className='d-flex flex-dir-col chatView'>
     {selectMsgsView?<SelectNavbar/>:<ChatNavbar/>}
     <Messages />
     {voiceMessageRecordTab?<VoiceRecorderTab/>:<MessageSend/>}
    </div>
  )
}

export default ChatView