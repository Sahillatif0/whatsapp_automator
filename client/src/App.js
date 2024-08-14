import { useState } from 'react';
import './App.css';
import { Dashboard } from './components/Dashboard';
import { QRscan } from './components/QRscan';
import { myContext } from './context/context';

function App() {
  const [data, setdata] = useState(
    {
      chatNo: 5,
      setChatNo: (val)=>
        {setdata((prevData)=>({...prevData, chatNo: val}));},
      middleLayout: 'chats',
      setMiddleLayout: (val)=>
        {setdata((prevData)=>({...prevData, middleLayout: val}));},
      isReply: false,
      setIsReply: (val)=>
        {setdata((prevData)=>({...prevData, isReply: val}));},
      replyMsg: {},
      setReplyMsg: (val)=>
        {setdata((prevData)=>({...prevData, replyMsg: val}));},
      selectMsgsView: false,
      setSelectMsgsView: (val)=>
        {setdata((prevData)=>({...prevData, selectMsgsView: val}));},
      selectedMsgsCnt: 0,
      setSelectedMsgsCnt: (val)=>
        {setdata((prevData)=>({...prevData, selectedMsgsCnt: val}));},
      chatViewOpen: false,
      setChatViewOpen: (val)=>
      {setdata((prevData)=>({...prevData, chatViewOpen: val}));},
      voiceMessageRecordTab: false,
      setVoiceMessageRecordTab: (val)=>
        {setdata((prevData)=>({...prevData, chatViewOpen: val}));},
    }
  )
  return (
    <div className="App">
      {/* <QRscan/> */}
      <myContext.Provider value={data}>
      <Dashboard/>
      </myContext.Provider>
    </div>
  );
}

export default App;
