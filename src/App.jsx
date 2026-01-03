export default function App() {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-borderc p-4 flex flex-col">
        <h1 className="text-lg font-semibold mb-4">ChatGPT</h1>

        <button className="border border-borderc rounded-lg px-3 py-2 text-sm hover:bg-neutral-800">
          + New chat
        </button>

        <div className="mt-6 flex-1">
          <p className="text-xs text-gray-400 mb-2">Your chats</p>
          <div className="space-y-1">
            <div className="p-2 rounded-md bg-neutral-800 cursor-pointer">
              ChatGPT Page Build
            </div>
            <div className="p-2 rounded-md hover:bg-neutral-800 cursor-pointer">
              Git Pull Scenario
            </div>
          </div>
        </div>

        <div className="border-t border-borderc pt-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-400 text-black flex items-center justify-center font-bold">
            ST
          </div>
          <span className="text-sm">suhani tiwari</span>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">

        {/* Top bar */}
        <header className="h-14 border-b border-borderc flex items-center justify-between px-6">
          <span className="font-medium">ChatGPT ▾</span>
          <div className="space-x-3">
            <button className="text-sm">Share</button>
            <button className="text-xl">⋯</button>
          </div>
        </header>

        {/* Chat area */}
        <section className="flex-1 overflow-y-auto px-[20%] py-10 space-y-6">
          <div>
            <p>Hello! How can I help you today?</p>
          </div>

          <div className="text-right">
            <p>esa dikhe</p>
          </div>
        </section>

        {/* Input */}
        <footer className="border-t border-borderc p-4">
          <div className="flex gap-3">
            <input
              className="flex-1 bg-neutral-800 border border-borderc rounded-xl px-4 py-3 outline-none"
              placeholder="Ask anything"
            />
            <button className="bg-neutral-800 border border-borderc rounded-xl px-4">
              🎤
            </button>
          </div>
        </footer>

      </main>
    </div>
  )
}
