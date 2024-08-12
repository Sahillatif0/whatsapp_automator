import React from 'react'

const SelectNavbar = () => {
  return (
    <div className='d-flex chat-navbar select-navbar'>
        <div className="selected-count">
            <strong style={{fontWeight: '600', letterSpacing: '.5px'}}>1 selected</strong>
        </div>
        <div className="nav-select-options d-flex">
            <div className="nav-select-option"><i className="fal fa-star"></i></div>
            <div className="nav-select-option"><i className="fal fa-copy"></i></div>
            <div className="nav-select-option disabled"><i className="fal fa-arrow-turn-left-up fa-rotate-90"></i></div>
            <div className="nav-select-option"><i className="fal fa-trash-can"></i></div>
            <div className="nav-select-option nav-cancel">Cancel</div>
        </div>
    </div>
  )
}

export default SelectNavbar