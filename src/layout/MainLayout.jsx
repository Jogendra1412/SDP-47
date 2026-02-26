import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatPanel from "../components/ChatPanel";

function MainLayout({ children, role }) {
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-black">

      {/* Sidebar */}
      <Sidebar role={role} />

      {/* Main Section */}
      <div className="flex flex-col flex-1 overflow-hidden">

        <Navbar />

        <div className="flex flex-1 overflow-hidden">

          {/* Main Content */}
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>

          {/* Chat Panel */}
          <div className="w-80 border-l border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md">
            <ChatPanel />
          </div>

        </div>
      </div>
    </div>
  );
}

export default MainLayout;