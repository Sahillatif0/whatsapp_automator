import React from 'react'
import Chat from './Chat'
import Navbar from './Navbar'
import chatsJson from '../chats.json';

const Chats = () => {
  return (
    <div className='chats-container d-flex flex-dir-col'>
        <Navbar option={'chats'}/>
        {console.log(chatsJson.length)}
        <div className='all-chats'>
        {chatsJson.map((chat)=>{
          return (<Chat name={chat.name} lastMessage={chat.lastMessage.body}/>)
        })}
        </div>
    </div>
  )
}

export default Chats