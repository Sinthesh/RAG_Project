import ChatWindow from '../components/ChatWindow.jsx'
import Sidebar from '../components/Sidebar.jsx'

function Home() {
  return (
    <main className="app-shell">
      <Sidebar />
      <ChatWindow />
    </main>
  )
}

export default Home
