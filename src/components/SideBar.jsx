import {
  MessageSquare,
  Video,
  Image as ImageIcon,
  Code2,
  FileText,
  Sparkles,
  MoreHorizontal,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItem = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${isActive
    ? "bg-white/10 text-white"
    : "text-white/50 hover:bg-white/5 hover:text-white/80"
  }`;

export default function Sidebar({ onToggle }) {
  return (
    <aside
      className="
        flex
        h-[900px]          /* ✅ HEIGHT = 900 */
       sm:w-[300px]
        w-[375px]
        flex-col
        rounded-2xl
        bg-gradient-to-b from-[#0f0f10] to-[#0b0b0b]
        p-4
        ring-1 ring-white/5
      "
    >


      {/* LOGO */}
      <div className="mb-6 flex items-center justify-between">
        {/* Logo */}
        <img
          src="./public/Logo.png"
          alt="codegnan"
          className="h-8 w-auto object-contain"
        />

        {/* Action Icon */}
        {/* <button className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/5">
          <img
            src="./public/ui-icons.png"
            alt="ui-icon"
            className="h-5 w-5 object-contain"
          />
        </button> */}
        <button
  onClick={onToggle}
  className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/5"
>
  <img
    src="./public/ui-icons.png"
    alt="ui-icon"
    className="h-5 w-5 object-contain"
  />
</button>  

      </div>



      {/* GENERAL */}
      <p className="mb-3 text-xs font-medium text-white/35">General</p>
      <nav className="space-y-2">
        <NavLink to="/chat" className={navItem}>
          <MessageSquare size={16} />
          AI Chat
        </NavLink>
        <NavLink to="/video" className={navItem}>
          <Video size={16} />
          AI Video
        </NavLink>
        <NavLink to="/image" className={navItem}>
          <ImageIcon size={16} />
          AI Image
        </NavLink>
        <NavLink to="/development" className={navItem}>
          <Code2 size={16} />
          AI Development
        </NavLink>
      </nav>

      {/* PREVIOUS CHAT */}
      <p className="mt-6 mb-2 text-xs font-medium text-white/35">
        Previous Chat
      </p>

      <div className="space-y-2">
        {[
          "Describe the benefits for a...",
          "Generate a list current we...",
          "Condense the following se...",
          "Describe what post moder...",
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/10 px-3 py-2 text-sm text-white/60 hover:bg-white/5"
          >
            <FileText size={16} className="text-white/40" />
            <span className="truncate">{item}</span>
          </div>
        ))}
      </div>


      {/* UPGRADE PLAN */}
      <div className="mt-80 rounded-2xl bg-gradient-to-r from-[#4c66ff] to-[#3b3fd8] p-4">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-white">
            <Sparkles size={16} className="text-[#3b3fd8]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Upgrade Plan</p>
            <p className="text-xs text-white/80">
              More access to the best models
            </p>
          </div>
        </div>

        <button className="mt-4 w-full rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#2d2d2d]">
          Upgrade Plan
        </button>
      </div>

      {/* USER PROFILE */}
      <div className="mt-5 flex items-center justify-between rounded-xl px-2 py-2 hover:bg-white/5">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <img
            src="/Pic.jpg"
            alt="Nutan Sai Nandam"
            className="h-10 w-10 rounded-full object-cover"
          />

          {/* Name + Website */}
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">
              Nutan Sai Nandam
            </p>
            <p className="text-xs text-white/50">
              nutansainandam.com
            </p>
          </div>
        </div>

        {/* Menu */}
        <MoreHorizontal
          size={18}
          className="cursor-pointer text-white/50 hover:text-white/80"
        />
      </div>

    </aside>
  );
}
