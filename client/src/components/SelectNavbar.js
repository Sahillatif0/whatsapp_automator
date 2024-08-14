import React, { useContext, useState } from 'react'
import { myContext } from '../context/context'

const SelectNavbar = () => {
  const [copied, setCopied] = useState(false)
  const {setSelectMsgsView, selectedMsgsCnt} = useContext(myContext)
  return (
    <div className='d-flex chat-navbar select-navbar'>
        <div className="selected-count">
            <strong style={{fontWeight: '600', letterSpacing: '.5px'}}>{selectedMsgsCnt} selected</strong>
        </div>
        <div className="nav-select-options d-flex">
            <div className="nav-select-option"><i className="fal fa-star"></i></div>
            <div className={(selectedMsgsCnt>1)?"nav-select-option disabled":"nav-select-option"}><i className="fal fa-copy" onClick={()=>{navigator.clipboard.writeText('hello'); setCopied(true)}}></i></div>
            <div className="nav-select-option"><i className="fal fa-arrow-turn-left-up fa-rotate-90"></i></div>
            <div className="nav-select-option"><i className="fal fa-trash-can"></i></div>
            <div className="nav-select-option nav-cancel" onClick={()=>{setSelectMsgsView(false)}}>Cancel</div>
        </div>
    </div>
  )
}

export default SelectNavbar