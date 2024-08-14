import React, { useContext, useState } from 'react'
import Sidebar from './Sidebar'
import Chats from './Chats'
import Calls from './Calls'
import Statuses from './Statuses'
import ChatView from './ChatView'
import InfoView from './InfoView'
import '../style/dashboard.css'
import { myContext } from '../context/context'

export const Dashboard = () => {
  const {middleLayout, chatViewOpen} = useContext(myContext)
  return (
    <div className='dashboard-container d-flex'>
    <Sidebar/>
    {(middleLayout==='chats')?<Chats/>:(middleLayout==='calls')?<Calls/>:<Statuses/>}
    {chatViewOpen ? <ChatView/>: <InfoView/>}
    </div>
  )
}
