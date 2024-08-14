import React,{useContext} from 'react'
import { myContext } from '../context/context';

const Chat = (props) => {
  let {setChatNo, setChatViewOpen} = useContext(myContext);
  return (
    <div className='singleChat d-flex' onClick={()=>{setChatNo(props.ind); setChatViewOpen(true)}}>
      <div className="chat-dp"></div>
      <div className="single-chat-box d-flex flex-dir-col">
          <p className='chat-name'>{((props.name.length>30)?props.name.substr(0,30) + '...':props.name)}</p>
          <p className='chat-last-message'>{((props.lastMessage.length>35)?props.lastMessage.substr(0,35) + '...':props.lastMessage)}</p>
          {/* <p className='chat-last-message'>{props.lastMessage}</p> */}
      </div>
      <div className="single-chat-icons">
        <p className="last-message-time">11:30 AM</p>
        <div className="d-flex">
        <i className="far fa-volume-mute"></i>
        <div className="unread-messages-badge d-flex"><span>2</span></div></div>
      </div>
    </div>
  )
}

export default Chat