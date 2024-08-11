import React from 'react'
import Navbar from './Navbar'
import Call from './Call'
import chatsJson from '../chats.json';

const Calls = () => {
    return (
        <div className='chats-container d-flex flex-dir-col'>
            <Navbar option={'calls'}/>
            {console.log(chatsJson.length)}
            <div className='all-chats'>
            {chatsJson.map((chat)=>{
              return (<Call name={chat.name} status={"Outgoing"}/>)
            })}
            </div>
        </div>
      )
}

export default Calls