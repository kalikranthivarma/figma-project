// import Sidebar from "../components/SideBar.jsx";
// import TopBar from "../components/TopBar.jsx";
// import AiChat from "../components/AiChat.jsx";

// export default function Layout() {
//   return (
//     <div className="flex h-screen overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main */}
//       <div className="flex flex-col flex-1">
//         <TopBar />
//         <main className="flex-1 overflow-auto">
//           <AiChat />
//         </main>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import Sidebar from "../components/SideBar.jsx";
// import CollapsedSidebar from "../components/CollapsedSidebar.jsx";
// import TopBar from "../components/TopBar.jsx";
// import AiChat from "../components/AiChat.jsx";

// export default function Layout() {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <div className="flex h-screen overflow-hidden bg-[#0b0b0b]">

//       {/* SIDEBAR (DESKTOP ONLY: xl and above) */}
//       <div className="hidden xl:block">
//         {collapsed ? (
//           <CollapsedSidebar onExpand={() => setCollapsed(false)} />
//         ) : (
//           <Sidebar onToggle={() => setCollapsed(true)} />
//         )}
//       </div>

//       {/* MAIN */}
//       <div className="flex flex-col flex-1">
//         <TopBar />

//         <main className="flex-1 overflow-auto">
//           <AiChat />
//         </main>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import Sidebar from "../components/SideBar.jsx";
// import CollapsedSidebar from "../components/CollapsedSidebar.jsx";
// import TopBar from "../components/TopBar.jsx";
// import AiChat from "../components/AiChat.jsx";

// export default function Layout() {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <div className="flex h-screen overflow-hidden bg-[#0b0b0b]">

//       {/* ===== SIDEBAR (DESKTOP: xl and above) ===== */}
//       <div className="hidden xl:block">
//         {collapsed ? (
//           <CollapsedSidebar onExpand={() => setCollapsed(false)} />
//         ) : (
//           <Sidebar onToggle={() => setCollapsed(true)} />
//         )}
//       </div>

//       {/* ===== SIDEBAR (TAB & MOBILE OVERLAY) ===== */}
//       {collapsed && (
//         <div className="xl:hidden fixed inset-0 z-40 flex">
//           {/* Overlay */}
//           <div
//             className="absolute inset-0 bg-black/50"
//             onClick={() => setCollapsed(false)}
//           />

//           {/* Sidebar */}
//           <div className="relative z-50">
//             <Sidebar onToggle={() => setCollapsed(false)} />
//           </div>
//         </div>
//       )}

//       {/* ===== MAIN ===== */}
//       <div className="flex flex-col flex-1">
//         {/* PASS TOGGLE */}
//         <TopBar onToggle={() => setCollapsed(true)} />

//         <main className="flex-1 overflow-auto">
//           <AiChat />
//         </main>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import Sidebar from "../components/SideBar.jsx";
import CollapsedSidebar from "../components/CollapsedSidebar.jsx";
import TopBar from "../components/TopBar.jsx";
import AiChat from "../components/AiChat.jsx";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0b0b0b]">

      {/* ================= DESKTOP (xl and above) ================= */}
      <div className="hidden xl:block">
        {collapsed ? (
          <CollapsedSidebar onExpand={() => setCollapsed(false)} />
        ) : (
          <Sidebar onToggle={() => setCollapsed(true)} />
        )}
      </div>

      {/* ================= MOBILE & TAB ================= */}
      {collapsed && (
        <div className="xl:hidden flex w-full h-full">
          <Sidebar onToggle={() => setCollapsed(false)} />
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
          <AiChat />
        </main>
      </div>
    </div>
  );
}
