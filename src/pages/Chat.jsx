import './styles/Chat.css'
import { NavOptions } from "../components/NavOptions";
import { ArrowDownIcon, FilterIcon, MeetNowIcon, NewChatPencilIcon, ArrowRightIcon, CloseIcon } from '../components/Icons';
import { useEffect, useRef, useState } from 'react';
import { CardChat } from '../components/CardChat';
import { useChat } from './hooks/useChat';

function HeaderChats() {

    const {chatsAnchored, chatsRecents, setChatsAnchored, setChatsRecents} = useChat()
    const [filterByChat, setFilterByChat] = useState(false)
    const [filterByName, setFilterByName] = useState('')
    const inputRefFilter = useRef(null)

    useEffect(() => {

        if (filterByChat) {
    
            const newChatsAnchoreds = chatsAnchored.filter(chat => 
                chat.name.toLowerCase().includes(filterByName.toLowerCase())
            )
    
            const newChatsRecents = chatsRecents.filter(chat => 
                chat.name.toLowerCase().includes(filterByName.toLowerCase())
            )
    
            setChatsAnchored(newChatsAnchoreds)
            setChatsRecents(newChatsRecents)

        }
    }, [filterByName])


    return (
        <header className="header-chat">
            {
                !filterByChat ? (
                    <>
                        <h1>Chat</h1>
                        <div className="action-buttons-chats">
                            <button 
                                title='Filtrar' 
                                onClick={() => setFilterByChat(true)}
                            >
                                <FilterIcon />
                            </button>
                            <button title='Reunirse ahora'>
                                <MeetNowIcon />
                            </button>
                            <button title='Nuevo chat'>
                                <NewChatPencilIcon />
                            </button>
                        </div>
                    </>

                ) : (
                    <div className="filter-by-name">
                        <input 
                            type="text" 
                            placeholder='Filtrar por nombre'
                            ref={inputRefFilter}
                            value={filterByName}
                            onChange={e => setFilterByName(e.target.value)}
                        />
                        <button onClick={() => setFilterByChat(false)}>
                            <CloseIcon />
                        </button>
                    </div>
                )
            }
        </header>
    )
}

export function Chat () {

    const {chatsAnchored, chatsRecents, unanchorChat, anchorChat, deleteChat} = useChat()

    const [showChatsAnchored, setShowChatsAnchored] = useState(true)
    const [showChatsRecents, setShowChatsRecents] = useState(true)

    const handleClickShowAnchored = () => {
        setShowChatsAnchored(!showChatsAnchored)
    }

    const handleClickShowRecents = () => {
        setShowChatsRecents(!showChatsRecents)
    }
    
    return (
        <section className='container-chat'>
            <NavOptions />
            <aside className="full-container-chat">
                <HeaderChats />
                <main className='container-chats'>
                    <section className="container-anchored-chats">
                        <div className="title-anchors">
                            <span onClick={handleClickShowAnchored}>
                                {
                                    showChatsAnchored 
                                        ? <ArrowDownIcon />
                                        : <ArrowRightIcon />
                                }
                                Anclados
                            </span>
                        </div>
                        <div className="chats-anchoreds">
                            {showChatsAnchored && (
                                chatsAnchored.map(anchored => (
                                    <CardChat 
                                        key={anchored.id}
                                        isAnchor={anchored.isAnchored}
                                        onUnanchorChat={() => unanchorChat(anchored)}
                                        onDeleteChat={() => deleteChat(anchored)}
                                        {...anchored}
                                    />
                                ))
                            )}
                        </div>
                    </section>

                    <section className="container-recents-chats">
                        <div className="title-recents">
                            <span onClick={handleClickShowRecents}>
                                {
                                    showChatsRecents 
                                        ? <ArrowDownIcon />
                                        : <ArrowRightIcon />
                                }
                                Recientes
                            </span>
                        </div>
                        <div className="container-chats-recent">
                            {showChatsRecents && (
                            
                                chatsRecents.map(recent => (
                                    <CardChat 
                                        key={recent.id}
                                        onAnchorChat={() => anchorChat(recent)}
                                        onDeleteChat={() => deleteChat(recent)}
                                        {...recent}
                                    />
                                ))
                            
                            )}
                        </div>
                    </section>
                </main>
            </aside>
        </section>
    )
}