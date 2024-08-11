import React from 'react'
import { useRef, useState } from 'react'
const Sidebar = (props) => {
  const active_element = useRef(null)
  const [active, setactive] = useState('chats')
  // active_element.oncl
  const onChats = ()=>{
    setactive('chats')
    props.changeOption('chats');
  }
  const onCalls = ()=>{
    setactive('calls')
    props.changeOption('calls');
  }
  const onStatus = ()=>{
    setactive('status')
    props.changeOption('status');
  }
  return (
    <div className='sidebar d-flex flex-dir-col'>
        <div className='sidebar-box1 d-flex flex-dir-col'>
        <div className="active-sidebar" style={(active==='chats')?{display: 'flex'}:{}}></div><div className={(active==='chats')?"boxEffect active-element":"boxEffect"} onClick={onChats}><i title="Chats" className="fal fa-comment-dots"></i><span className='notify-num'>5</span></div>
        <div className="active-sidebar" style={(active==='calls')?{display: 'flex'}:{}}></div><div className={(active==='calls')?"boxEffect active-element":"boxEffect"} onClick={onCalls}><i title="Calls" className="fal fa-phone"></i></div>
        <div className="active-sidebar" style={(active==='status')?{display: 'flex'}:{}}></div><div className={(active==='status')?"boxEffect active-element":"boxEffect"} onClick={onStatus}><i title="Status" className="fal fa-spinner"></i></div>
        </div>
        <div className='sidebar-box2 d-flex flex-dir-col'>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Starred messages" className="fal fa-star"></i></div>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Archived chats" className="fal fa-box-archive"></i></div>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Settings" className="fal fa-gear"></i></div>
        <div className="profile_box boxEffect"><div title="Profile" className='profile_pic'></div></div>
        </div>
    </div>
  )
}

export default Sidebar