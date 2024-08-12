import React, { useEffect, useRef } from 'react';

const QuotedMessage = (props) => {
    const regex = /[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_.~#?&//=]*)?/gi;
    const quotMessageText = useRef(null);
    let iconClass;
    if(props.isMedia){
      if(props.type === 'image')
        iconClass = 'fal fa-image quoted-message';
      else if(props.type==='video')
        iconClass = 'fal fa-video quoted-message';
      else 
        iconClass = 'fal fa-file quoted-message'
    }
    const updateQuotMessage = ()=>{
        let message = props.qMessage;
        const match = message.match(regex);
        let messageT = message;
        if (match) {
          match.forEach((link) => {
            messageT = message.replace(link, `<span class='is-link'>${link}</span>`);
          });
        }
        quotMessageText.current.innerHTML = messageT;
        }
    useEffect(() => {
        if(!props.isOnlyMedia)
            updateQuotMessage();
        else
            quotMessageText.current.innerHTML = props.type;
      // eslint-disable-next-line
    }, [props.qMessage])
  return (
    <div className={props.sent?("quoted-message-box d-flex flex-dir-col quote-message-mine"):("quoted-message-box d-flex flex-dir-col quote-message-other")} >
            <a href="#m1">
            <div className="quoted-message-sender">
              {props.sender}
            </div>
            {props.isMedia? (
                <div className='quoted-image-box d-flex'>
            <i className={iconClass}></i>
            <div className="quoted-message" ref={quotMessageText}></div>
            {!props.isDoc && (<div className="quoted-image" style={{backgroundImage: `url(data:${props.data.mimetype};base64,${props.data.data})`}}></div>)}
            </div>
            ):(<div className="quoted-message" ref={quotMessageText}></div>
            )}</a>
          </div>
  )
}

export default QuotedMessage