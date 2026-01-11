
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/SideBar.jsx";
import CollapsedSidebar from "../components/CollapsedSidebar.jsx";
import TopBar from "../components/TopBar.jsx";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0b0b0b]">

      {/* ================= DESKTOP (xl and above) ================= */}
      <div className="hidden xl:block">
        {collapsed ? (
          <CollapsedSidebar onExpand={() => setCollapsed(false)} />
        ) : (
          <Sidebar
            onToggle={() => setCollapsed(true)}
            onNavigate={() => {}}
          />
        )}
      </div>

      {/* ================= MOBILE & TAB ================= */}
      {collapsed && (
        <div className="xl:hidden flex w-full h-full">
          <Sidebar
            onToggle={() => setCollapsed(false)}
            onNavigate={() => setCollapsed(false)}
          />
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <div
        className={`
          flex flex-col flex-1
          ${collapsed ? "hidden xl:flex" : "flex"}
        `}
      >
        <TopBar onToggle={() => setCollapsed(true)} />

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}


