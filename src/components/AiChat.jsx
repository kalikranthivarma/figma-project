
// function PromptCard({ icon, iconBg, text }) {
//   return (
//     <div className="w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
//       <div
//         className={`mb-3 grid h-8 w-8 place-items-center rounded-lg ${iconBg}`}
//       >
//         <img
//           src={icon}
//           alt="icon"
//           className="h-4 w-4 object-contain"
//         />
//       </div>

//       <p className="text-[12px] leading-4.5 text-white/55">
//         {text}
//       </p>
//     </div>
//   );
// }


// export default function AIChat() {
//     return (
//         <div className="flex justify-center">
//             {/* FIGMA CONTAINER */}
//             <div
//                 className="
//           flex flex-col
//           w-full max-w-[1140px]
//           h-full
//           p-[30px]
//           bg-[#2F2F2F]
//           rounded-2xl
//         "
//             >
//                 {/* TOP CONTENT */}
//                 <div className="mt-12 flex flex-col items-center text-center">
//                     <div className="relative mb-4">
//                         <div className="absolute -inset-6 rounded-full bg-black/40 blur-xl" />
//                         <img
//                             src="/IMG.png"
//                             alt="AI Orb"
//                             className="relative h-[140px] w-[140px] rounded-full object-cover"
    

//                         />
//                     </div>
//                     <p className="text-sm text-white/55">
//                         Good Morning, John
//                     </p>

//                     <h1 className="mt-1 text-2xl font-semibold text-white">
//                         How can i assist you today?
//                     </h1>
                  

//                     <div className="mt-5 flex gap-6">
//                         <PromptCard
//                             icon="/tabler-icon.svg"
//                             iconBg="bg-blue-500"
//                             text="Help Me To Create A Personal Branding And Web Page"
//                         />
//                         <PromptCard
//                             icon="/Vector.svg"
//                             iconBg="bg-pink-500"
//                             text="Write A Report Based On My Website Data"
//                         />
//                         <PromptCard
//                             icon="/baseline.svg"
//                             iconBg="bg-yellow-500"
//                             text="Write A Tailored, Engaging Content, With A Focus Quality"
//                         />
//                     </div>
//                 </div>


//                 <div
//                     className="
//     mt-10
//     w-full
//     max-w-[1080px]
//     rounded-xl
//     bg-[#212121]
//     p-5
//     border
//     border-white/10
//     flex
//     flex-col
//     gap-16
//   "
//                 >
//                     {/* ================= INPUT ================= */}
//                     <input
//                         placeholder="Ask me anything..."
//                         className="
//       w-full
//       bg-transparent
//       text-sm
//       text-white
//       placeholder:text-white/40
//       outline-none
//     "
//                     />

//                     {/* ================= FOOTER ROW ================= */}
//                     <div className="flex items-center justify-between text-xs text-white/50">
//                         {/* LEFT ACTIONS */}
//                         <div className="flex gap-4">
//                             <button className="flex items-center gap-1 hover:text-white transition">
//                                 <img src="/circle-plus.svg" alt="" className="h-3.5 w-3.5" />
//                                 Add Attachment
//                             </button>

//                             <button className="flex items-center gap-1 hover:text-white transition">
//                                 <img src="/tabler-icon-photo.svg" alt="" className="h-3.5 w-3.5" />
//                                 Use image
//                             </button>
//                         </div>

//                         {/* RIGHT ACTIONS */}
//                         <div className="flex items-center gap-4">
//                             <span>0/1500</span>

//                             <button
//                                 className="
//           grid
//           h-8
//           w-8
//           place-items-center
//           rounded-lg
//           bg-white
//           text-black
//           hover:bg-white/90
//           transition
//         "
//                             >
//                                 <img src="/SendButton.svg" alt="" className="h-3.5 w-3.5" />
//                             </button>
//                         </div>
//                     </div>
//                 </div>


//                 {/* FOOTER */}
//                 <p className="mt-5 text-xs text-white/30 text-center">
//                     Centra may display inaccurate info, so please double check the response.{" "}
//                     <span className="underline cursor-pointer">
//                         Your Privacy & Centra AI
//                     </span>
//                 </p>
//             </div>
//         </div>
//     );
// }

/* ================= PROMPT CARD ================= */
// function PromptCard({ icon, iconBg, text }) {
//   return (
//     <div className="w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
//       <div className={`mb-3 grid h-8 w-8 place-items-center rounded-lg ${iconBg}`}>
//         <img src={icon} alt="icon" className="h-4 w-4 object-contain" />
//       </div>
//       <p className="text-[12px] leading-4.5 text-white/55">{text}</p>
//     </div>
//   );
// }

// /* ================= AI CHAT ================= */
// export default function AIChat() {
//   return (
//     <div
//       className="
//         flex justify-center
//         lg:h-[calc(100vh-72px)]
//         lg:overflow-hidden
//       "
//     >
//       {/* FIGMA CONTAINER */}
//       <div
//         className="
//           flex flex-col
//           w-full max-w-[1920px]
//           p-[30px]
//           bg-[#2F2F2F]
//           rounded-2xl
//           lg:h-full
//           lg:justify-between
//         "
//       >
//         {/* ================= TOP CONTENT ================= */}
//         <div>
//           <div className="mt-40 flex flex-col items-center text-center">
//             <div className="relative mb-4">
//               <div className="absolute -inset-6 rounded-full bg-black/40 blur-xl" />
//               <img
//                 src="/IMG.png"
//                 alt="AI Orb"
//                 // className="relative h-[160px] w-[160px] rounded-full object-cover"
//                 className="relative h-[160px] w-[160px] 2xl:h-[200px] 2xl:w-[200px] rounded-full object-cover"

//               />
//             </div>

//             <p className="text-sm text-white/55">Good Morning, John</p>

//             <h1 className="mt-10 text-2xl font-semibold text-white">
//               How can i assist you today?
//             </h1>

//             <div className="mt-10 flex gap-6">
//               <PromptCard
//                 icon="/tabler-icon.svg"
//                 iconBg="bg-blue-500"
//                 text="Help Me To Create A Personal Branding And Web Page"
//               />
//               <PromptCard
//                 icon="/Vector.svg"
//                 iconBg="bg-pink-500"
//                 text="Write A Report Based On My Website Data"
//               />
//               <PromptCard
//                 icon="/baseline.svg"
//                 iconBg="bg-yellow-500"
//                 text="Write A Tailored, Engaging Content, With A Focus Quality"
//               />
//             </div>
//           </div>

//           {/* ================= INPUT ================= */}
//           <div
//             className="
//               mt-30 2xl:mt-30
//               w-full 
//               max-w-[1500x]
//               rounded-xl
//               bg-[#212121]
//               p-5
//               border border-white/10
//               flex flex-col
//               gap-16
//             "
//           >
//             <input
//               placeholder="Ask me anything..."
//               className="
//                 w-full
//                 bg-transparent
//                 text-sm
//                 text-white
//                 placeholder:text-white/40
//                 outline-none
//               "
//             />

//             <div className="flex items-center justify-between text-xs text-white/50">
//               <div className="flex gap-4">
//                 <button className="flex items-center gap-1 hover:text-white transition">
//                   <img src="/circle-plus.svg" className="h-3.5 w-3.5" />
//                   Add Attachment
//                 </button>

//                 <button className="flex items-center gap-1 hover:text-white transition">
//                   <img src="/tabler-icon-photo.svg" className="h-3.5 w-3.5" />
//                   Use image
//                 </button>
//               </div>

//               <div className="flex items-center gap-4">
//                 <span>0/1500</span>
//                 <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition">
//                   <img src="/SendButton.svg" className="h-3.5 w-3.5" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= FOOTER ================= */}
//         <p className="text-xs text-white/30 text-center">
//           Centra may display inaccurate info, so please double check the response.{" "}
//           <span className="underline cursor-pointer">
//             Your Privacy & Centra AI
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }
  

/* ================= PROMPT CARD ================= */
// function PromptCard({ icon, iconBg, text }) {
//   return (
//     // <div className="w-[220px] md:w-[260px] lg:w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
//     <div className="w-full max-w-[160px] md:max-w-[260px] lg:w-[220px] rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10">
//       <div className={`mb-3 grid h-8 w-8 place-items-center rounded-lg ${iconBg}`}>
//         <img src={icon} alt="icon" className="h-4 w-4 object-contain" />
//       </div>
//       <p className="text-[12px] leading-4.5 text-white/55">{text}</p>
//     </div>
//   );
// }

// /* ================= AI CHAT ================= */
// export default function AIChat() {
//   return (
//     <div
//       className="
//         flex justify-center
//         lg:h-[calc(100vh-72px)]
//         lg:overflow-hidden
//       "
//     >
//       {/* FIGMA CONTAINER */}
//       <div
//         className="
//           flex flex-col
//           w-full
//           max-w-[1920px]
//           md:max-w-[768px]
//           lg:max-w-[1920px]
//           p-[30px]
//           bg-[#2F2F2F]
//           rounded-2xl
//           lg:h-full
//           lg:justify-between
//         "
//       >
//         {/* ================= TOP CONTENT ================= */}
//         <div>
//           <div className="mt-40 flex flex-col items-center text-center">
//             <div className="relative mb-4">
//               <div className="absolute -inset-6 rounded-full bg-black/40 blur-xl" />
//               <img
//                 src="/IMG.png"
//                 alt="AI Orb"
//                 className="relative h-[160px] w-[160px] 2xl:h-[200px] 2xl:w-[200px] rounded-full object-cover"
//               />
//             </div>

//             <p className="text-sm text-white/55">Good Morning, John</p>

//             <h1 className="mt-10 text-2xl font-semibold text-white">
//               How can i assist you today?
//             </h1>

//             {/* PROMPT CARDS */}
//             {/* <div className="mt-10 flex gap-6 md:flex-col md:items-center lg:flex-row"> */}
//             {/* <div className="mt-10 grid gap-6 md:grid-cols-2 md:justify-items-center xl:grid-cols-3"> */}
//             <div className="mt-10 grid grid-cols-2 gap-4 place-items-center md:grid-cols-2 xl:grid-cols-3">
//               <PromptCard
//                 icon="/tabler-icon.svg"
//                 iconBg="bg-blue-500"
//                 text="Help Me To Create A Personal Branding And Web Page"
//               />
//               <PromptCard
//                 icon="/Vector.svg"
//                 iconBg="bg-pink-500"
//                 text="Write A Report Based On My Website Data"
//               />
//               {/* <PromptCard
//                 icon="/baseline.svg"
//                 iconBg="bg-yellow-500"
//                 text="Write A Tailored, Engaging Content, With A Focus Quality"
//               /> */}
//                {/* <div className="md:col-span-2 md:flex md:justify-center xl:col-span-1">
//   <PromptCard
//     icon="/baseline.svg"
//     iconBg="bg-yellow-500"
//     text="Write A Tailored, Engaging Content, With A Focus Quality"
//   />
// </div>   */}
// <div
//   className="
//     col-span-2
//     flex justify-center
//     md:col-span-2
//     xl:col-span-1

//     w-full
//     max-w-[335px]
//     sm:max-w-none

//     [&>div]:!w-full
//     [&>div]:min-h-[118px]
//     [&>div]:p-4
//     [&>div]:rounded-[16px]
//   "
// >
//   <PromptCard
//     icon="/baseline.svg"
//     iconBg="bg-yellow-500"
//     text="Write A Tailored, Engaging Content, With A Focus Quality"
//   />
// </div>


//             </div>
//           </div>

//           {/* ================= INPUT ================= */}
//           {/* <div
//             className="
//               mt-30
//               md:mt-16
//               lg:mt-30
//               2xl:mt-30
//               w-full
//               max-w-[1500px]
//               rounded-xl
//               bg-[#212121]
//               p-5
//               border border-white/10
//               flex flex-col
//               gap-16
//             "
//           >
//             <input
//               placeholder="Ask me anything..."
//               className="
//                 w-full
//                 bg-transparent
//                 text-sm
//                 text-white
//                 placeholder:text-white/40
//                 outline-none
//               "
//             />

//             <div className="flex items-center justify-between text-xs text-white/50">
//               <div className="flex gap-4">
//                 <button className="flex items-center gap-1 hover:text-white transition">
//                   <img src="/circle-plus.svg" className="h-3.5 w-3.5" />
//                   Add Attachment
//                 </button>

//                 <button className="flex items-center gap-1 hover:text-white transition">
//                   <img src="/tabler-icon-photo.svg" className="h-3.5 w-3.5" />
//                   Use image
//                 </button>
//               </div>

//               <div className="flex items-center gap-4">
//                 <span>0/1500</span>
//                 <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition">
//                   <img src="/SendButton.svg" className="h-3.5 w-3.5" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div> */}  

//         {/* ================= INPUT ================= */}
// <div
//   className="
//     mt-30

//     w-full
//     max-w-[1500px]
//     bg-[#212121]
//     border border-white/10

//     /* MOBILE (FIGMA MATCH) */
//     flex items-center
//     gap-5
//     p-4
//     rounded-[12px]
//     h-[60px]

//     /* TABLET & DESKTOP (UNCHANGED) */
//     md:flex-col
//     md:h-auto
//     md:gap-16
//     md:p-5
//     md:rounded-xl
//   "
// >
//   {/* MOBILE LEFT ICON */}
//   <button className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/5 md:hidden">
//     <img src="/circle-plus.svg" className="h-4 w-4" />
//   </button>

//   {/* INPUT */}
//   <input
//     placeholder="Ask me anything..."
//     className="
//       flex-1
//       bg-transparent
//       text-sm
//       text-white
//       placeholder:text-white/40
//       outline-none
//     "
//   />

//   {/* MOBILE RIGHT SEND */}
//   <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition md:hidden">
//     <img src="/SendButton.svg" className="h-3.5 w-3.5" />
//   </button>

//   {/* TABLET / DESKTOP FOOTER (UNCHANGED) */}
//   <div className="hidden md:flex items-center justify-between text-xs text-white/50 w-full">
//     <div className="flex gap-4">
//       <button className="flex items-center gap-1 hover:text-white transition">
//         <img src="/circle-plus.svg" className="h-3.5 w-3.5" />
//         Add Attachment
//       </button>

//       <button className="flex items-center gap-1 hover:text-white transition">
//         <img src="/tabler-icon-photo.svg" className="h-3.5 w-3.5" />
//         Use image
//       </button>
//     </div>

//     <div className="flex items-center gap-4">
//       <span>0/1500</span>
//       <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition">
//         <img src="/SendButton.svg" className="h-3.5 w-3.5" />
//       </button>
//     </div>
//   </div>
// </div>


//         {/* ================= FOOTER ================= */}
//         <p className="text-xs text-white/30 text-center">
//           Centra may display inaccurate info, so please double check the response.{" "}
//           <span className="underline cursor-pointer">
//             Your Privacy & Centra AI
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }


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
              <div className="absolute -inset-6 rounded-full bg-black/40 blur-xl" />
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
            {/* <div className="mt-10 flex gap-6 md:flex-col md:items-center lg:flex-row"> */}
            {/* <div className="mt-10 grid gap-6 md:grid-cols-2 md:justify-items-center xl:grid-cols-3"> */}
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

              {/* <PromptCard
                icon="/baseline.svg"
                iconBg="bg-yellow-500"
                text="Write A Tailored, Engaging Content, With A Focus Quality"
              /> */}

              {/* <div className="md:col-span-2 md:flex md:justify-center xl:col-span-1">
                <PromptCard
                  icon="/baseline.svg"
                  iconBg="bg-yellow-500"
                  text="Write A Tailored, Engaging Content, With A Focus Quality"
                />
              </div> */}

              <div
                className="
                  col-span-2
                  flex justify-center
                  md:col-span-2
                  xl:col-span-1
                  w-full
                  max-w-[335px]
                  sm:max-w-none
                  [&>div]:!w-full
                  [&>div]:min-h-[118px]
                  [&>div]:p-4
                  [&>div]:rounded-[16px]
                "
              >
                <PromptCard
                  icon="/baseline.svg"
                  iconBg="bg-yellow-500"
                  text="Write A Tailored, Engaging Content, With A Focus Quality"
                />
              </div>
            </div>
          </div>

          {/* ================= INPUT ================= */}
          {/* OLD INPUT (KEPT AS COMMENT) */}
          {/*
          <div className="mt-30 md:mt-16 lg:mt-30 2xl:mt-30 w-full max-w-[1500px] rounded-xl bg-[#212121] p-5 border border-white/10 flex flex-col gap-16">
            ...
          </div>
          */}

          {/* NEW INPUT (MOBILE FIGMA MATCH) */}
          <div
            className="
              mt-30
              w-full
              max-w-[1500px]
              bg-[#212121]
              border border-white/10
              flex items-center
              gap-5
              p-4
              rounded-[12px]
              h-[60px]
              md:flex-col
              md:h-auto
              md:gap-16
              md:p-5
              md:rounded-xl
            "
          >
            {/* MOBILE LEFT ICON */}
            <button className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/5 md:hidden">
              <img src="/circle-plus.svg" className="h-4 w-4" />
            </button>

            {/* INPUT */}
            <input
              placeholder="Ask me anything..."
              className="bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
            />

            {/* MOBILE RIGHT SEND */}
            <button className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black hover:bg-white/90 transition md:hidden">
              <img src="/SendButton.svg" className="h-3.5 w-3.5" />
            </button>

            {/* TABLET / DESKTOP FOOTER */}
            <div className="hidden md:flex items-center justify-between text-xs text-white/50 w-full">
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
