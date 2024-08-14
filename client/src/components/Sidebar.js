import React, { useContext } from 'react'
import { myContext } from '../context/context'
const Sidebar = () => {
  const {middleLayout, setMiddleLayout} = useContext(myContext)
  return (
    <div className='sidebar d-flex flex-dir-col'>
        <div className='sidebar-box1 d-flex flex-dir-col'>
        <div className="active-sidebar" style={(middleLayout==='chats')?{display: 'flex'}:{}}></div><div className={(middleLayout==='chats')?"boxEffect active-element":"boxEffect"} onClick={()=>{setMiddleLayout('chats')}}><i title="Chats" className="fal fa-comment-dots"></i><span className='notify-num'>5</span></div>
        <div className="active-sidebar" style={(middleLayout==='calls')?{display: 'flex'}:{}}></div><div className={(middleLayout==='calls')?"boxEffect active-element":"boxEffect"} onClick={()=>{setMiddleLayout('calls')}}><i title="Calls" className="fal fa-phone"></i></div>
        <div className="active-sidebar" style={(middleLayout==='status')?{display: 'flex'}:{}}></div><div className={(middleLayout==='status')?"boxEffect active-element":"boxEffect"} onClick={()=>{setMiddleLayout('status')}}><i title="Status" className="fal fa-spinner"></i></div>
        </div>
        <div className='sidebar-box2 d-flex flex-dir-col'>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Starred messages" className="fal fa-star"></i></div>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Archived chats" className="fal fa-box-archive"></i></div>
        <hr style={{width: '65%'}}/>
        <div className="active-sidebar"></div><div className="boxEffect"><i title="Settings" className="fal fa-gear"></i></div>
        <div className="profile_box boxEffect"><div title="Profile" className='profile_pic'></div></div>
        </div>
    </div>
  )
}

export default Sidebar