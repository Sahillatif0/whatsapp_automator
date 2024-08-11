import React from 'react'
import chatsJson from '../chats.json';
import Status from './Status';

const Statuses = () => {
  return (
    <div className='chats-container d-flex flex-dir-col'>
        <div className='d-flex navbar-div1'>
        <h2 style={{padding: '12px'}}>Status</h2></div>
        <div className='all-chats'>
        <div className="my-status">
            <Status name={"My Status"} status={'No updates'} viewed={1}/>
        </div>
        <div className="recent-updates">
            <div className="updates-para-back"><p className="updates-para">Recent updates</p></div>
            {chatsJson.map((chat)=>{
                return (<Status name={chat.name} status={'Yesterday, 10:06 PM'} viewed={1}/>)
            })}
        </div>
        <div className="viewed-updates">
        <div className="updates-para-back"><p className="updates-para">Viewed updates</p></div>
            {chatsJson.map((chat)=>{
                return (<Status name={chat.name} status={'Yesterday, 10:06 PM'} viewed={3}/>)
            })}
        </div>
        </div>
        {/* {console.log(chatsJson.length)}
        <div className='all-chats'>
        {chatsJson.map((chat)=>{
          return (<Status name={chat.name} status={'Yesterday, 10:06 PM'} viewed={1}/>)
        })}
        </div> */}
    </div>
  )
}

export default Statuses