import { useContext } from "react"
import { ChatContext } from "../context/chat"

export function useChat() {
    const context = useContext(ChatContext)
    if (context === undefined) {
        throw new Error('No se puede acceder al Provider del chat.')
    }
    return context
}