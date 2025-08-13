import { useState ,createContext } from "react";
import { ALL_CHATS } from "../../data/chats";

export const ChatContext = createContext()

export function ChatProvider({children}) {

    const [chatsAnchored, setChatsAnchored] = useState(ALL_CHATS.filter(chat => 
        chat.hasOwnProperty('isAnchored')
    ))

    const [chatsRecents, setChatsRecents] = useState(ALL_CHATS.filter(chat => 
        !chat.hasOwnProperty('isAnchored')
    ))

    const unanchorChat = chatToUnanchor => {
        setChatsAnchored(chatsAnchored.filter(chat => chat.id !== chatToUnanchor.id))
        setChatsRecents([
            ...chatsRecents,
            {...chatToUnanchor}
        ])
    }

    const anchorChat = chatToAnchor => {
        setChatsRecents(chatsRecents.filter(chat => chat.id !== chatToAnchor.id))
        setChatsAnchored([
            ...chatsAnchored,
            {...chatToAnchor, isAnchored: true}
        ])
    }

    const deleteChat = chatToDelete => {

        if (chatsAnchored.find(chat => chat.id === chatToDelete.id)) {

            setChatsAnchored(chatsAnchored.filter(chat => chat.id !== chatToDelete.id))

        } else {

            setChatsRecents(chatsRecents.filter(chat => chat.id !== chatToDelete.id))

        }
    }

    return (
        <ChatContext.Provider value={{
            chatsAnchored,
            setChatsAnchored,
            chatsRecents,
            setChatsRecents,
            unanchorChat,
            anchorChat,
            deleteChat
        }}>
            {children}
        </ChatContext.Provider>
    )
}