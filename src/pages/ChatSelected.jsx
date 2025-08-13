import './styles/ChatSelected.css'
import { NavLink, useParams } from "react-router-dom"
import { Chat } from "./Chat"
import { ALL_CHATS } from '../data/chats'
import { EllipsisIcon, MeetNowIcon, PenIcon, PhoneIcon, SearchIcon, LaughIcon, ImageIcon, ClipIcon, PlusIcon, SendMessageIcon } from '../components/Icons'
import { useEffect, useRef, useState } from 'react'

export function ChatSelected () {

    const {id} = useParams()
    const inputRef = useRef(null)
    const selectedChatInfo = ALL_CHATS.find(chat => chat.id === parseInt(id))
    const getImageName = `/images/img-${selectedChatInfo.name.split(' ').join('-').toLowerCase()}.jpg`
    const [message, setMessage] = useState('')
    const [messagesByChat, setMessagesByChat] = useState({})

    const messages = messagesByChat[id] || []

    const handleClickSendMessage = () => {

        if (!message.trim()) { return }
        const nextId = messages.length + 1
        setMessagesByChat(prevState => ({
            ...prevState,
            [id]: [...prevState[id] || [], {id: nextId, text: message}]
        }))

        setMessage('')
    }

    useEffect(() => {
        inputRef.current.focus()
    }, [id])

    return (
        <section className="container-chat-selected">
            <Chat />
            <section className="container-chat-conversation">
                <header className='header-chat-conversation'>
                    <div className="info-conversation-lft">
                        <img 
                            src={getImageName}
                            alt={selectedChatInfo.name} 
                        />
                        <h1>
                            <strong>{selectedChatInfo.name}</strong>
                            <PenIcon />
                        </h1>
                        <nav className="options-conversation">
                            <NavLink to={`/chat/${id}/chat`}>Chat</NavLink>
                            <NavLink to={`/chat/${id}/files`}>Archivos</NavLink>
                            <NavLink to={`/chat/${id}/photos`}>Fotos</NavLink>
                        </nav>
                    </div>
                    <div className="info-conversation-rgt">
                        <div>
                            <button>
                                <MeetNowIcon />
                            </button>
                            <button>
                                <PhoneIcon />
                            </button>
                        </div>
                        <div>
                            <button>
                                <SearchIcon />
                            </button>
                            <button>
                                <EllipsisIcon />
                            </button>
                        </div>
                    </div>
                </header>
                <main className="main-chat-conversation">
                    <section className="messages-conversation">
                        {messages.map(message => (
                            <div className="message" key={message.id}>
                                {message.text}
                            </div>
                        ))}
                    </section>
                    <section className="container-send-message" key={id}>
                        <input 
                            type="text"
                            placeHolder="Escriba un mensaje"
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            ref={inputRef}
                        />
                        <div className="icons-send-message">
                            <button>
                                <LaughIcon />
                            </button>
                            <button>
                                <ImageIcon />
                            </button>
                            <button>
                                <ClipIcon />
                            </button>
                            <button>
                                <PlusIcon />
                            </button>
                            <button onClick={handleClickSendMessage}>
                                <SendMessageIcon />
                            </button>
                        </div>
                    </section>
                </main>
            </section>
        </section>
    )
}