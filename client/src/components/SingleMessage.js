import React, {  useRef, useState } from 'react'
import ImgMessage from './ImgMessage'
import TextMessage from './TextMessage'
import MessageOptions from './MessageOptions'

const SingleMessage = ({message, getQMsg}) => {
  const [mouseHover, setmouseHover] = useState(false);
  const [rightClick, setrightclick] = useState(false);
  const [selectClass, setselectClass] = useState('message-place-select');
  const [selecticonClass, setselecticonClass] = useState('fal fa-square');
  const optRef = useRef(null);
  const onMessageHover = ()=>{
    setmouseHover(!mouseHover);
  }
  const showSelect = (e)=>{
    setrightclick(true);
    setTimeout(() => {
      optRef.current.style.top = (e.clientY-optRef.current.clientHeight)+'px';
      optRef.current.style.left = e.clientX+'px';
    }, 100);
  }
  window.addEventListener('click', (e)=>{
    if(!(e.target.closest('.select-options'))){
      setrightclick(false);
    }
  })
  const Reply = ()=>{
    getQMsg(message);
  }
  const onSelect = ()=>{
    const val = selectClass==='message-place-select'?'message-place-selected':'message-place-select';
    const val2 = selecticonClass==='fal fa-square'?'fa fa-square-check green-square':'fal fa-square';
    setselectClass(val);
    setselecticonClass(val2);
  }
  return (
    <div className={`message-place d-flex ${selectClass}`} onContextMenu={showSelect} onClick={onSelect}>
      <div className="select-check">
        <i className={`${selecticonClass} select-square`}></i>
      </div>
      <div className={message._data.id.fromMe?("message-space d-flex float-right"):("message-space d-flex float-left")} onMouseEnter={onMessageHover} onMouseLeave={onMessageHover}>
        {(message._data.id.fromMe && mouseHover) && (<MessageOptions fromMe={message._data.id.fromMe} hasMedia={message.hasMedia} body={message.body} reply={Reply}/>)}
        {message.hasMedia?(<ImgMessage message={message}/>):(<TextMessage message={message}/>)}
        {(!message._data.id.fromMe && mouseHover)&& (<MessageOptions fromMe={message._data.id.fromMe} hasMedia={message.hasMedia} body={message.body} reply={Reply}/>)}
        </div>
        {rightClick &&(<div className="select-options" ref={optRef}>
          <div className="select-option">
            <i className="fal fa-xmark"></i>
            Close chat 
          </div>
          <div className="select-option">
            <i className="fal fa-square-check"></i>
            Select messages
          </div>
        </div>)}
    </div>
  )
}

export default SingleMessage