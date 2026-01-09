// import {
//     LayoutGrid,
//     MessageSquare,
//     Video,
//     Image as ImageIcon,
//     Code,
//     FileText,
// } from "lucide-react";

// export default function CollapsedSidebar() {
//     return (
//         <aside
//             className="
//         flex flex-col
//         w-[84px]
//         h-[900px]
//         pt-6 pb-6 pl-4 pr-4
//         gap-[30px]
//         bg-[#121212]
//         rounded-2xl
//       "
//         >
//             {/* TOP ICON */}
//             < button className="h-10 w-10 flex items-center justify-center rounded-xl">
//                 <img
//                     src="/button-icons.svg"
//                     alt="btn-icon"
//                     className="h-16 w-16 object-contain"
//                 />
//             </button>

//             {/* NAV ICONS */}
//             <div className="flex flex-col items-center gap-[30px]">
//                 <NavIcon active>
//                     <MessageSquare size={18} />
//                 </NavIcon>

//                 <NavIcon>
//                     {/* <Video size={18} /> */}
//                     < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/button.png"
//                             alt="button"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>

//                 <NavIcon>
//                     {/* <ImageIcon size={18} /> */}
//                       < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/messages.png"
//                             alt="msg"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>

//                 <NavIcon>
//                     {/* <Code size={18} /> */}
//                     < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/message.png"
//                             alt="code"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>
//             </div>

//             {/* DIVIDER */}
//             <div className="my-2 h-px w-full bg-white/10" />

//             {/* HISTORY ICONS */}
//             <div className="flex flex-col items-center gap-[30px]">
//                 <NavIcon>
//                      < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/line.png"
//                             alt="lines"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>
//                 <NavIcon>
//                      < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/line.png"
//                             alt="lines"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>
//                 <NavIcon>
//                       < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/line.png"
//                             alt="lines"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>
//                 <NavIcon>
//                      < button className="h-48 w-52 flex items-center justify-center rounded-xl">
//                         <img
//                             src="/line.png"
//                             alt="lines"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </button>
//                 </NavIcon>
//             </div>
//         </aside>
//     );
// }

// /* =======================
//    NAV ICON ITEM
// ======================= */
// function NavIcon({ children, active = false }) {
//     return (
//         <div
//             className={`
//         h-12 w-12
//         flex items-center justify-center
//         rounded-2xl
//         transition
//         ${active
//                     ? "bg-white/10 text-white"
//                     : "text-white/50 hover:bg-white/5 hover:text-white"
//                 }
//       `}
//         >
//             {children}
//         </div>
//     );
// }


import {
  LayoutGrid,
  MessageSquare,
  Video,
  Image as ImageIcon,
  Code,
  FileText,
} from "lucide-react";

export default function CollapsedSidebar({ onExpand }) {
  return (
    <aside
      className="
        flex flex-col
        w-[84px]
        h-[900px]
        pt-6 pb-6 pl-4 pr-4
        gap-[30px]
        bg-[#121212]
        rounded-2xl
      "
    >
      {/* TOP ICON */}
      <button
        onClick={onExpand}
        className="h-10 w-10 flex items-center justify-center rounded-xl"
      >
        <img
          src="/button-icons.svg"
          alt="btn-icon"
          className="h-16 w-16 object-contain"
        />
      </button>

      {/* NAV ICONS */}
      <div className="flex flex-col items-center gap-[30px]">
        <NavIcon active>
          <MessageSquare size={18} />
        </NavIcon>

        <NavIcon>
          <button className="h-48 w-52 flex items-center justify-center rounded-xl">
            <img
              src="/button.png"
              alt="button"
              className="h-20 w-20 object-contain"
            />
          </button>
        </NavIcon>

        <NavIcon>
          <button className="h-48 w-52 flex items-center justify-center rounded-xl">
            <img
              src="/messages.png"
              alt="msg"
              className="h-20 w-20 object-contain"
            />
          </button>
        </NavIcon>

        <NavIcon>
          <button className="h-48 w-52 flex items-center justify-center rounded-xl">
            <img
              src="/message.png"
              alt="code"
              className="h-20 w-20 object-contain"
            />
          </button>
        </NavIcon>
      </div>

      {/* DIVIDER */}
      <div className="my-2 h-px w-full bg-white/10" />

      {/* HISTORY ICONS */}
      <div className="flex flex-col items-center gap-[30px]">
        {[1, 2, 3, 4].map((_, i) => (
          <NavIcon key={i}>
            <button className="h-48 w-52 flex items-center justify-center rounded-xl">
              <img
                src="/line.png"
                alt="lines"
                className="h-20 w-20 object-contain"
              />
            </button>
          </NavIcon>
        ))}
      </div>
    </aside>
  );
}

/* =======================
   NAV ICON ITEM
======================= */
function NavIcon({ children, active = false }) {
  return (
    <div
      className={`
        h-12 w-12
        flex items-center justify-center
        rounded-2xl
        transition
        ${
          active
            ? "bg-white/10 text-white"
            : "text-white/50 hover:bg-white/5 hover:text-white"
        }
      `}
    >
      {children}
    </div>
  );
}
