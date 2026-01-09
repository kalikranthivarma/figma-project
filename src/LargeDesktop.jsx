import React from "react";
import {
  ChevronDown,
  Plus,
  Sparkles,
  MessageSquare,
  Video,
  Image as ImageIcon,
  Code2,
  Paperclip,
  Globe,
  ArrowRight,
  FileText,
  StickyNote,
  AlignLeft,
  MoreHorizontal,
} from "lucide-react";

function SidebarItem({ active, icon: Icon, label }) {
  return (
    <button
      className={[
        "w-full flex items-center gap-3 rounded-xl px-3 py-2 text-left",
        active
          ? "bg-white/10 text-white"
          : "text-white/50 hover:text-white/70 hover:bg-white/5",
      ].join(" ")}
    >
      <Icon size={16} className={active ? "text-white/80" : "text-white/40"} />
      <span className="text-sm">{label}</span>
    </button>
  );
}

function PreviousChatItem({ label }) {
  return (
    <button className="w-full flex items-center gap-3 rounded-xl border border-white/10 bg-black/10 px-3 py-2 text-left text-white/60 hover:bg-white/5">
      <StickyNote size={16} className="text-white/35" />
      <span className="truncate text-sm">{label}</span>
    </button>
  );
}

function PromptCard({ iconBg, icon: Icon, text }) {
  return (
    <button className="group w-[260px] rounded-2xl bg-white/[0.08] px-5 py-5 text-left shadow-sm ring-1 ring-white/[0.06] hover:bg-white/[0.10]">
      <div className={["mb-4 grid h-9 w-9 place-items-center rounded-lg", iconBg].join(" ")}>
        <Icon size={18} className="text-white/90" />
      </div>
      <p className="text-[12px] leading-5 text-white/55">{text}</p>
    </button>
  );
}

function Orb() {
  return (
    <div className="relative grid place-items-center">
      <div className="absolute -inset-10 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -inset-6 rounded-full bg-white/5 blur-xl" />
      <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_45%),radial-gradient(circle_at_70%_35%,rgba(120,215,255,0.55),transparent_50%),radial-gradient(circle_at_35%_75%,rgba(255,120,220,0.55),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(120,255,190,0.50),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_45%,rgba(255,255,255,0.25),transparent_55%)] mix-blend-screen" />
        <div className="absolute -left-6 top-3 h-20 w-20 rounded-full bg-white/20 blur-2xl" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#0b0b0b] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] gap-4 px-4 py-3">
        {/* Sidebar */}
        <aside className="w-[270px] shrink-0 rounded-2xl bg-[#0f0f10] px-4 py-4 ring-1 ring-white/5">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/10">
                <AlignLeft size={16} className="text-white/80" />
              </div>
              <span className="text-lg font-semibold tracking-wide">codegnan</span>
            </div>

            <button className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 hover:bg-white/10">
              <MessageSquare size={16} className="text-white/60" />
            </button>
          </div>

          <p className="mb-2 text-xs font-medium text-white/35">General</p>
          <div className="space-y-1">
            <SidebarItem active icon={MessageSquare} label="AI Chat" />
            <SidebarItem icon={Video} label="AI Video" />
            <SidebarItem icon={ImageIcon} label="AI Image" />
            <SidebarItem icon={Code2} label="AI Development" />
          </div>

          <p className="mt-6 mb-2 text-xs font-medium text-white/35">Previous Chat</p>
          <div className="space-y-2">
            <PreviousChatItem label="Describe the benefits for a..." />
            <PreviousChatItem label="Generate a list current we..." />
            <PreviousChatItem label="Condense the following se..." />
            <PreviousChatItem label="Describe what post moder..." />
          </div>

          <div className="mt-auto pt-6">
            <div className="rounded-2xl bg-gradient-to-r from-[#4c66ff] to-[#3b3fd8] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <div className="flex items-start gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-white/90">
                  <Sparkles size={16} className="text-[#3b3fd8]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Upgrade Plan</p>
                  <p className="mt-0.5 text-xs text-white/75">More access to the best models</p>
                </div>
              </div>

              <button className="mt-4 w-full rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#2d2d2d] hover:bg-white/90">
                Upgrade Plan
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl px-1 py-2">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white/85">Nutan Sai Nandam</p>
                  <p className="text-xs text-white/40">nutansainandam.com</p>
                </div>
              </div>
              <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-white/5">
                <MoreHorizontal size={18} className="text-white/55" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex flex-1 flex-col rounded-2xl bg-[#2a2a2b] ring-1 ring-white/5">
          {/* Top bar */}
          <div className="flex items-center justify-end gap-3 px-6 py-4">
            <button className="flex items-center gap-2 rounded-xl bg-black/25 px-4 py-2 text-sm text-white/85 ring-1 ring-white/10 hover:bg-black/35">
              <Sparkles size={16} className="text-white/75" />
              <span>SuperAI 2.0</span>
              <ChevronDown size={16} className="text-white/60" />
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90">
              <Plus size={16} />
              New Chat
            </button>
          </div>

          {/* Center */}
          <div className="flex flex-1 flex-col items-center justify-center px-6">
            <div className="mb-6">
              <Orb />
            </div>

            <p className="text-sm text-white/55">Good Morning, John</p>
            <h1 className="mt-2 text-2xl font-semibold text-white/90">
              How can i assist you today?
            </h1>

            <div className="mt-10 flex items-center justify-center gap-6">
              <PromptCard
                iconBg="bg-[#2f7cf7]"
                icon={FileText}
                text="Help Me To Create a Personal Branding And Web Page"
              />
              <PromptCard
                iconBg="bg-[#d428c0]"
                icon={StickyNote}
                text="Write A Report Based On My Website Data"
              />
              <PromptCard
                iconBg="bg-[#f59f0b]"
                icon={AlignLeft}
                text="Write A Tailored, Engaging Content, With A Focus Quality"
              />
            </div>
          </div>

          {/* Bottom prompt */}
          <div className="px-6 pb-6">
            <div className="rounded-2xl bg-[#1f1f20] px-5 py-4 ring-1 ring-white/10">
              <div className="flex items-start justify-between gap-3">
                <div className="min-h-[56px] flex-1">
                  <p className="text-sm text-white/60">Ask me anything...</p>
                </div>

                <button className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white/75 ring-1 ring-white/10 hover:bg-white/15">
                  <Globe size={14} className="text-white/70" />
                  All Web
                  <ChevronDown size={14} className="text-white/60" />
                </button>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div className="flex items-center gap-5 text-xs text-white/45">
                  <button className="flex items-center gap-2 hover:text-white/65">
                    <Paperclip size={14} />
                    Add Attachment
                  </button>
                  <button className="flex items-center gap-2 hover:text-white/65">
                    <ImageIcon size={14} />
                    Use Image
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-white/45">0/1500</span>
                  <button className="grid h-9 w-9 place-items-center rounded-lg bg-white text-black hover:bg-white/90">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-3 text-center text-[10px] text-white/35">
              Centra may display inaccurate info, so please double check the response.{" "}
              <span className="text-white/60 underline underline-offset-2">
                Your Privacy &amp; Centra AI
              </span>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}