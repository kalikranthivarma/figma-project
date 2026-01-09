// import { Sparkles, ChevronDown, Plus } from "lucide-react";

// export default function TopBar() {
//   return (
//     <header
//       className="
//         w-full
//         bg-[#111111]
//         border-b border-white/10
//         px-6
//         py-4
//         flex
//         items-center
//         justify-end
//         gap-2.5
//       "
//     >
//       {/* Model Selector */}
//       <button
//         className="
//           flex items-center gap-2
//           rounded-xl
//           bg-white/5
//           px-4 py-2
//           text-sm
//           text-white
//           hover:bg-white/10
//           transition
//         "
//       >
//         <Sparkles size={16} />
//         <span>SuperAI 2.0</span>
//         <ChevronDown size={16} />
//       </button>

//       {/* New Chat */}
//       <button
//         className="
//           flex items-center gap-2
//           rounded-xl
//           bg-white
//           px-4 py-2
//           text-sm font-semibold
//           text-black
//           hover:bg-white/90
//           transition
//         "
//       >
//         <Plus size={16} />
//         <span>New Chat</span>
//       </button>
//     </header>
//   );
// }


// import { Sparkles, ChevronDown, Plus } from "lucide-react";

// export default function TopBar() {
//   return (
//     <header
//       className="
//         w-full
//         h-[72px]
//         bg-[#111111]
//         border-b border-white/10
//         px-6
//         py-4
//         flex
//         items-center
//         justify-end
//         gap-[10px]
//       "
//     >
//       {/* ================= MODEL SELECTOR ================= */}
//       <button
//         className="
//           flex items-center gap-2
//           rounded-xl
//           bg-white/5
//           px-4 py-2
//           text-sm
//           text-white
//           hover:bg-white/10
//           transition
//         "
//       >
//         <Sparkles size={16} />
//         <span>SuperAI 2.0</span>
//         <ChevronDown size={16} />
//       </button>

//       {/* ================= NEW CHAT ================= */}
//       <button
//         className="
//           flex items-center gap-2
//           rounded-xl
//           bg-white
//           px-4 py-2
//           text-sm font-semibold
//           text-black
//           hover:bg-white/90
//           transition
//         "
//       >
//         <Plus size={16} />
//         <span>New Chat</span>
//       </button>
//     </header>
//   );
// }



// import { Sparkles, ChevronDown, Plus } from "lucide-react";

// export default function TopBar() {
//   return (
//     <header
//       className="
//         w-full
//         min-h-[72px]
//         bg-[#121212]
//         border-b border-white/10
//         px-6
//         pt-4
//         pb-4
//         flex
//         flex-col
//         gap-[10px]
//       "
//     >
//       {/* INNER ROW (RIGHT ALIGNED CONTENT) */}
//       <div className="flex items-center justify-end gap-[10px]">
//         {/* ================= MODEL SELECTOR ================= */}
//         <button
//           className="
//             flex items-center gap-2
//             rounded-xl
//             bg-white/5
//             px-4 py-2
//             text-sm
//             text-white
//             hover:bg-white/10
//             transition
//           "
//         >
//           <Sparkles size={16} />
//           <span>SuperAI 2.0</span>
//           <ChevronDown size={16} />
//         </button>

//         {/* ================= NEW CHAT ================= */}
//         <button
//           className="
//             flex items-center gap-2
//             rounded-xl
//             bg-white
//             px-4 py-2
//             text-sm font-semibold
//             text-black
//             hover:bg-white/90
//             transition
//           "
//         >
//           <Plus size={16} />
//           <span>New Chat</span>
//         </button>
//       </div>
//     </header>
//   );
// }


import { Sparkles, ChevronDown, Plus } from "lucide-react";

export default function TopBar({ onToggle }) {
  return (
    <header
      className="
        w-full
        min-h-[72px]
        bg-[#121212]
        border-b border-white/10
        px-6
        pt-4
        pb-4
        flex
        flex-col
        gap-[10px]
      "
    >
      {/* INNER ROW */}
      <div className="flex items-center justify-between">
        
        {/* ===== SIDEBAR TOGGLE (TAB & MOBILE ONLY) ===== */}
        <button
          onClick={onToggle}
          className="
            grid h-8 w-8 place-items-center rounded-md hover:bg-white/5
            lg:hidden
          "
        >
          <img
            src="./ui-icons.png"
            alt="ui-icon"
            className="h-5 w-5 object-contain"
          />
        </button>

        {/* RIGHT ACTIONS (UNCHANGED) */}
        <div className="flex items-center gap-[10px] ml-auto">
          <button
            className="
              flex items-center gap-2
              rounded-xl
              bg-white/5
              px-4 py-2
              text-sm
              text-white
              hover:bg-white/10
              transition
            "
          >
            <Sparkles size={16} />
            <span>SuperAI 2.0</span>
            <ChevronDown size={16} />
          </button>

          <button
            className="
              flex items-center gap-2
              rounded-xl
              bg-white
              px-4 py-2
              text-sm font-semibold
              text-black
              hover:bg-white/90
              transition
            "
          >
            <Plus size={16} />
            <span>New Chat</span>
          </button>
        </div>
      </div>
    </header>
  );
}
