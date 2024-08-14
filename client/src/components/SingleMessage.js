import React, {  useRef, useState, useContext, useEffect } from 'react'
import ImgMessage from './ImgMessage'
import TextMessage from './TextMessage'
import MessageOptions from './MessageOptions'
import { myContext } from '../context/context'

const SingleMessage = ({message}) => {
  const [mouseHover, setmouseHover] = useState(false);
  const [rightClick, setrightclick] = useState(false);
  const [selecticonClass, setselecticonClass] = useState('fal fa-square');
  const [selectClass, setSelectClass] = useState('');
  const {setReplyMsg, setIsReply, selectMsgsView, setSelectMsgsView, selectedMsgsCnt, setSelectedMsgsCnt, setChatViewOpen} = useContext(myContext)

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
    setReplyMsg(message)
    setIsReply(true)
  }
  const onSelect = ()=>{
    if(selectMsgsView){
      if((selectClass==='' || selectClass==='message-place-select')){
        setSelectClass('message-place-selected');
        setSelectedMsgsCnt(selectedMsgsCnt+1);
      }
      else{
        setSelectClass('message-place-select');
        setSelectedMsgsCnt(selectedMsgsCnt-1);
      }
      // const val = (selectClass==='' || selectClass==='message-place-select')?'message-place-selected':'message-place-select';
      const val2 = selecticonClass==='fal fa-square'?'fa fa-square-check green-square':'fal fa-square';
      setselecticonClass(val2);
    }
    
  }
  useEffect(() => {
    if(!selectMsgsView){
      setSelectClass('');
      setselecticonClass('fal fa-square');
      setSelectedMsgsCnt(0);
    }  
    else
      setSelectClass('message-place-select');
  
  }, [selectMsgsView])
  return (
    <div className={`message-place d-flex ${selectClass}`} onContextMenu={showSelect} onClick={onSelect}>
      {selectMsgsView && <div className="select-check">
        <i className={`${selecticonClass} select-square`}></i>
      </div>}
      <div className={message._data.id.fromMe?("message-space d-flex float-right"):("message-space d-flex float-left")} onMouseEnter={onMessageHover} onMouseLeave={onMessageHover}>
        {(message._data.id.fromMe && mouseHover) && (!selectMsgsView && <MessageOptions fromMe={message._data.id.fromMe} hasMedia={message.hasMedia} body={message.body} reply={Reply}/>)}
        {message.hasMedia?(<ImgMessage message={message}/>):(<TextMessage message={message}/>)}
        {(!message._data.id.fromMe && mouseHover)&& (!selectMsgsView &&<MessageOptions fromMe={message._data.id.fromMe} hasMedia={message.hasMedia} body={message.body} reply={Reply}/>)}
        </div>
        {rightClick && !selectMsgsView &&(<div className="select-options" ref={optRef}>
          <div className="select-option" onClick={()=>{setChatViewOpen(false)}}>
            <i className="fal fa-xmark"></i>
            Close chat 
          </div>
          <div className="select-option" onClick={()=>{setSelectMsgsView(true)}}>
            <i className="fal fa-square-check"></i>
            Select messages
          </div>
        </div>)}
    </div>
  )
}

export default SingleMessage