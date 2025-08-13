import { NavLink } from "react-router-dom";
import { PinIcon, PinOffIcon, TrashIcon, ClockIcon, DisconnectIcon, CircleCheckIcon } from "./Icons";
import './styles/CardChat.css'

export function CardChat ({id, name, hour, isAnchor, statusUser, onUnanchorChat, onAnchorChat, onDeleteChat}) {

    const classNameStatus = `status-user ${statusUser}`
    const getImageName = `/images/img-${name.split(' ').join('-').toLowerCase()}.jpg`

    return (
        <NavLink className="container-chat nav-chat" to={`/chat/${id}`}>
            <div className="buttons-actions-chat">
                <button 
                    className="anchor" 
                    title="Anclar Chat" 
                    onClick={() => {
                        isAnchor
                            ? onUnanchorChat()
                            : onAnchorChat()
                    }}
                >
                    {
                        isAnchor 
                            ? <PinOffIcon />
                            : <PinIcon />
                    }
                </button>
                <button 
                    className="delete" 
                    title="Borrar Chat"
                    onClick={onDeleteChat}
                >
                    <TrashIcon />
                </button>
            </div>
            <div className={classNameStatus} title={statusUser}>
                {
                    statusUser === 'active'
                        ? <CircleCheckIcon />
                        : statusUser === 'inactive'
                            ? <ClockIcon />
                            : <DisconnectIcon />
                }
            </div>
            <img 
                width="60px"
                height="60px"
                src={getImageName}
                alt={name} 
            />
            <div className="info-chat">
                <span className='name-chat'>{name}</span>
                <span>{hour}</span>
            </div>
        </NavLink>
    )

}