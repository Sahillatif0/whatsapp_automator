import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Chats from './Chats'
import Calls from './Calls'
import Statuses from './Statuses'
import ChatView from './ChatView'
import '../style/dashboard.css'

export const Dashboard = () => {
  const [middleElement, setmiddleElement] = useState('chats')
  const changeOption = (active)=>{
    setmiddleElement(active);
  }
  return (
    <div className='dashboard-container d-flex'>
    <Sidebar changeOption={changeOption}/>
    {(middleElement==='chats')?<Chats/>:(middleElement==='calls')?<Calls/>:<Statuses/>}
    <ChatView/>
    </div>
  )
}
