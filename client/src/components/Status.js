import React, { useState } from 'react'

const Status = (props) => {
    const [totalStatus, settotalStatus] = useState(2);
  return (
    <div className='singleChat d-flex'>
        <div className="status-border">
        {[...Array(totalStatus)].map((_, i) => (
        <div className="segment"  style={{ transform: `rotate(${(i * 360) / totalStatus}deg)`, clipPath: `xywh(0px 0px ${Math.max(165/totalStatus - totalStatus,31)}% ${Math.max(165/totalStatus - totalStatus,10)}%)`, borderColor: (props.viewed>i)?'rgb(90, 90, 90)':'#1daa61'}} key={i}></div>
        ))}
      <div className="chat-dp" style={{border: '2px solid var(--backgroundClr)'}}></div></div>
      <div className="single-chat-box d-flex flex-dir-col">
          <p className='chat-name'>{props.name}</p>
          <p className='chat-last-message'>{props.status}</p>
      </div>
    </div>
  )
}

export default Status