import React from 'react'

const Call = (props) => {
  return (
    <div className='singleChat d-flex'>
      <div className="chat-dp"></div>
      <div className="single-chat-box d-flex flex-dir-col">
          <p className='chat-name'>{props.name}</p>
          <p className='chat-last-message'>{props.status}</p>
      </div>
      <div className="single-chat-icons">
        <p className="last-message-time">11:30 AM</p>
      </div>
    </div>
  )
}

export default Call