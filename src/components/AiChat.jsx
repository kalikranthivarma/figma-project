
/* ================= PROMPT CARD ================= */
function PromptCard({ icon, iconBg, text }) {
  return (
    // <div className="w-[220px] md:w-[260px] lg:w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
    <div className="w-full max-w-[160px] md:max-w-[260px] lg:w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
      <div className={`mb-3 grid h-8 w-8 place-items-center rounded-lg ${iconBg}`}>
        <img src={icon} alt="icon" className="h-4 w-4 object-contain" />
      </div>
      <p className="text-[12px] leading-4.5 text-white/55">{text}</p>
    </div>
  );
}

/* ================= AI CHAT ================= */
export default function AIChat() {
  return (
    <div className="flex justify-center lg:h-[calc(100vh-72px)] lg:overflow-hidden">
      {/* FIGMA CONTAINER */}
      <div
        className="
          flex flex-col
          w-full
          max-w-[1920px]
          md:max-w-[768px]
          lg:max-w-[1920px]
          p-[30px]
          bg-[#2F2F2F]
          rounded-2xl
          lg:h-full
          lg:justify-between
        "
      >
        {/* ================= TOP CONTENT ================= */}
        <div>
          <div className="mt-40 flex flex-col items-center text-center">
            <div className="relative mb-4">
             <div className="absolute inset-0 rounded-full" />
              <img
                src="/IMG.png"
                alt="AI Orb"
                className="relative h-[160px] w-[160px] 2xl:h-[200px] 2xl:w-[200px] rounded-full object-cover"
              />
            </div>

            <p className="text-sm text-white/55">Good Morning, John</p>

            <h1 className="mt-10 text-2xl font-semibold text-white">
              How can i assist you today?
            </h1>

            {/* PROMPT CARDS */}
            <div className="mt-10 grid grid-cols-2 gap-4 place-items-center md:grid-cols-2 xl:grid-cols-3">
              <PromptCard
                icon="/tabler-icon.svg"
                iconBg="bg-blue-500"
                text="Help Me To Create A Personal Branding And Web Page"
              />
              <PromptCard
                icon="/Vector.svg"
                iconBg="bg-pink-500"
                text="Write A Report Based On My Website Data"
              />

              <div className="col-span-2 flex justify-center md:col-span-2 xl:col-span-1">
                <PromptCard
                  icon="/baseline.svg"
                  iconBg="bg-yellow-500"
                  text="Write A Tailored, Engaging Content, With A Focus Quality"
                />
              </div>
            </div>
          </div>

          {/* ================= INPUT ================= */}
          <div
            className="
              mt-30
              md:mt-16
              lg:mt-30
              2xl:mt-30
              w-full
              max-w-[1500px]
              rounded-xl
              bg-transparent md:bg-[#212121]
              p-5
             border-0 md:border md:border-white/10
              flex flex-col
              gap-16
            "
          >
            {/* ===== MOBILE INPUT ROW ===== */}
            <div className="flex items-center gap-3 md:hidden">
              {/* PLUS BUTTON */}
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-[#212121]">
                <img src="/circle-plus.svg" className="h-4 w-4" />
              </button>

              {/* INPUT PILL */}
              <div className="flex flex-1 items-center rounded-xl bg-[#212121] px-4 h-10">
                <input
                  placeholder="Ask me anything..."
                  className="
                    w-full
                    text-sm
                    text-white
                    placeholder:text-white/40
                    outline-none
                    text-center
                  "
                />
                <span className="ml-3 text-xs text-white/40 whitespace-nowrap">
                  0/1500
                </span>
             

              {/* SEND BUTTON */}
              <button className="ml-3 grid h-6 w-8 place-items-center rounded-md bg-white text-black">
                <img src="/SendButton.svg" className="h-4 w-4" />
              </button>
               </div>
            </div>

            {/* ===== DESKTOP / TABLET ===== */}
            <div className="hidden md:flex items-start justify-between gap-4">
              <input
                placeholder="Ask me anything..."
                className="
                  w-full
                  bg-transparent
                  text-sm
                  text-white
                  placeholder:text-white/40
                  outline-none
                "
              />

              <button
                className="
                  flex items-center gap-2
                  rounded-full
                  bg-white/5
                  h-[33px]
                  w-[122px]
                  px-3 py-1.5
                  text-xs
                  text-white/80
                  hover:bg-white/10
                  transition
                  whitespace-nowrap
                "
              >
                <img src="tabler-icon-world.svg" className="h-3 w-3" />
                <span>All Web</span>
                <img src="/arrow-down.svg" className="h-4 w-4 opacity-70" />
              </button>
            </div>

            <div className="hidden md:flex items-center justify-between text-xs text-white/50">
              <div className="flex gap-4">
                <button className="flex items-center gap-1 hover:text-white transition">
                  <img src="/circle-plus.svg" className="h-3.5 w-3.5" />
                  Add Attachment
                </button>

                <button className="flex items-center gap-1 hover:text-white transition">
                  <img src="/tabler-icon-photo.svg" className="h-3.5 w-3.5" />
                  Use image
                </button>
              </div>

              <div className="flex items-center gap-4">
                <span>0/1500</span>
                <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition">
                  <img src="/SendButton.svg" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <p className="text-xs text-white/30 text-center">
          Centra may display inaccurate info, so please double check the response.{" "}
          <span className="underline cursor-pointer">
            Your Privacy & Centra AI
          </span>
        </p>
      </div>
    </div>
  );
}

