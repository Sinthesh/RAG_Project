import ChatMessage from './ChatMessage.jsx'
import FileUpload from './FileUpload.jsx'
import SourceReferences from './SourceReferences.jsx'

function ChatWindow() {
  return (
    <section className="chat-window">
      <ChatMessage />
      <SourceReferences />
      <FileUpload />
    </section>
  )
}

export default ChatWindow
