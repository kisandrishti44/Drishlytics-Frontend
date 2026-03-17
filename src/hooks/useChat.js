import { useChatContext } from '../providers/ChatProvider'

export function useChat() {
  return useChatContext()
}
