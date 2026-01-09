// import React from "react";
// import { BrowserRouter } from "react-router-dom";
// import SideBar from "./components/SideBar.jsx";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-[#0b0b0b] text-white">
//         {/* Sidebar stays on the left */}
//         <SideBar />
//       </div>
//     </BrowserRouter>
//   );
// }

// import React from 'react'
// import TopBar from './components/TopBar.jsx'
// import AIChat from './components/AiChat.jsx'
// import CollapsedSidebar from './components/CollapsedSidebar.jsx'

// export default function App() {
//   return (
//     <div>
//       {/* <TopBar/> */}
//       {/* <AIChat/> */}
//       <CollapsedSidebar/>
      
//     </div>
//   )
// }

// import React from "react";
// import { BrowserRouter } from "react-router-dom";
// import SideBar from "./components/SideBar.jsx";
// import TopBar from "./components/TopBar.jsx";
// import AIChat from "./components/AiChat.jsx";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <div className="flex min-h-screen bg-[#0b0b0b] text-white">
        
//         {/* LEFT SIDEBAR */}
//         <SideBar />

//         {/* RIGHT CONTENT */}
//         <div className="flex flex-1 flex-col">
          
//           {/* TOP BAR */}
//           <TopBar />

//           {/* MAIN CONTENT (CENTERED) */}
//           <main className="flex flex-1 items-center justify-center p-6">
//             <AIChat />
//           </main>

//         </div>
//       </div>
//     </BrowserRouter>
//   );
// }

import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

export default function App() {
  return (
    <Routes>
      <Route path="/*" element={<Layout />} />
    </Routes>
  );
}


