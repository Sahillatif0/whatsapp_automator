import React, {useEffect, useState,useRef,useContext } from 'react'
import OptionsEmoji from './OptionsEmoji';
import { myContext } from '../context/context';

const MessageOptions = (props) => {
    const [ToggleOptions, setToggleOptions] = useState(false);
    const [Copied, setCopied] = useState(false);
    const [isTop, setisTop] = useState(true);
    const msg_opt = useRef(null)
    const messageOptsRef = useRef(null)
    const {setSelectMsgsView} = useContext(myContext);
    const onshow = ()=>{
        setToggleOptions(!ToggleOptions);
        setTimeout(() => {
            if(messageOptsRef.current){
                const rect = messageOptsRef.current.getBoundingClientRect();
                const height = messageOptsRef.current.offsetHeight;
                if(rect.top+height+50 > window.innerHeight){
                    messageOptsRef.current.style.top = `calc(${-height}px + 50% - 20px)`;
                    setisTop(false);
                }
                else{
                    messageOptsRef.current.style.top = 'calc(50% + 15px)';
                    setisTop(true);
                }
            }    
        }, .01);

    }
    useEffect(() => {
        if(msg_opt.current){
        const neighborElement = msg_opt.current.previousElementSibling;
        if(neighborElement){
          document.documentElement.style.setProperty('--message-width', (neighborElement.offsetWidth+4)+'px')
        }
      }
        // eslint-disable-next-line
      }, []);
  return (
    <>
<div className='message-options-icons d-flex' onClick={onshow} onContextMenu={onshow} ref={msg_opt}>
    <i className="fal fa-smile"></i>
    <i className="fal fa-angle-down"></i>
</div>

{ToggleOptions && (<div className={props.fromMe?("message-options message-options-fromMe d-flex flex-dir-col"):("message-options d-flex flex-dir-col")} ref={messageOptsRef}>
    {isTop && <><OptionsEmoji/><hr /></>}
    <div className="message-option" onClick={props.reply}>
        <div className="message-option-icon">
    <span className="fa-flip-horizontal" style={{display: "inline-block"}}>
        <i className="fal fa-arrow-turn-left-up fa-rotate-90"></i>
    </span>
    </div>
        Reply
    </div>
    <div className="message-option" onClick={()=>{navigator.clipboard.writeText(props.body); setCopied(true)}}>
        <div className="message-option-icon">
        <i className={Copied? ("fa fa-copy"):("fal fa-copy")}></i>
    </div>
        {Copied? ("Copied"):("Copy")}
    </div>
    <hr />
    <div className="message-option">
        <div className="message-option-icon">
        <i className="fal fa-arrow-turn-left-up fa-rotate-90"></i>
    </div>
        Forward
    </div>
    <div className="message-option">
        <div className="message-option-icon">
        <i className="fal fa-star"></i>
    </div>
        Star
    </div>
    <hr />
    <div className="message-option">
        <div className="message-option-icon">
        <i className="fal fa-trash-can"></i>
    </div>
        Delete for me
    </div>
    <div className="message-option" onClick={()=>{setSelectMsgsView(true)}}>
        <div className="message-option-icon">
        <i className="fal fa-square-check"></i>
    </div>
        Select
    </div>
    {!isTop && <><hr/><OptionsEmoji/></>}
</div>)}
</>
  )
}

export default MessageOptions