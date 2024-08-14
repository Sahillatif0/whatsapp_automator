import React from 'react'

const InfoView = () => {
  return (
    <div className='d-flex flex-dir-col chatView infoView'>
        <div className="whatsapp-icon">
            <i className="fa-brands fa-whatsapp"></i>
        </div>
        <div className="whatsapp-web">
            WhatsApp for Website Users
        </div>
        <div className="whatsapp-more-info d-flex flex-dir-col">
            <p>Send and receive messages without keeping your phone online.</p>
            <p>Use WhatsApp on upto 4 linked devices and phone at the same time.</p>
        </div>
        <div className="end-content">
            <i className="fal fa-lock"></i>
            <span>End-to-end encrypted</span>
        </div>
    </div>
  )
}

export default InfoView