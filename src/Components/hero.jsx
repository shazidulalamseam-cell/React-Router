import { useContext } from "react";
import { AppContext } from "../Context/AppContext";
import ThemeButton from "./ThemeButton";

export default function Hero({ 
}) {

    const {title} = useContext(AppContext)
    
    



   return (

      <>
      <section aria-labelledby="hero-product-title" className="relative isolate overflow-hidden  px-4 pt-16 md:px-8 md:pt-24 dark:bg-neutral-950 ">
         <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [mask-image:radial-gradient(70%_80%_at_top,black_20%,transparent_100%)] bg-[size:40px_40px] text-neutral-950 opacity-5 dark:text-neutral-50 dark:opacity-10"></div>
         </div>
         <div className="mx-auto max-w-7xl text-center">
            <a href="#" className="group inline-flex max-w-full items-center gap-2 rounded-full  py-1 pr-3 pl-1 text-xs font-medium text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-shadow duration-150 hover:ring-neutral-950/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-800 dark:hover:ring-neutral-700 dark:focus-visible:outline-zinc-50"><span className="shrink-0 rounded-full bg-zinc-950 px-2 py-0.5 text-white dark:bg-zinc-50 dark:text-zinc-950">New</span><span className="truncate">Shared inboxes for every team</span><svg className="size-3.5 shrink-0 text-neutral-600 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
            <h1 id="hero-product-title" className="mx-auto mt-6 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tighter text-balance text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-neutral-50">
            {title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg/7 text-pretty text-neutral-600 dark:text-neutral-400">Halcyon brings email, chat and WhatsApp into one queue, sends each conversation to the right person, and tells you before a reply runs late.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
               <a href="#" className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 text-[15px] font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px disabled:cursor-not-allowed dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50">Start free trial<svg className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
               <a href="#" className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-100 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-950 transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 dark:focus-visible:outline-zinc-50"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></svg>Book a demo</a>
            </div>
            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
               <span className="flex items-center gap-0.5" aria-hidden="true"><svg className="size-4 fill-[#ffc107] text-[#ffc107]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg><svg className="size-4 fill-[#ffc107] text-[#ffc107]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg><svg className="size-4 fill-[#ffc107] text-[#ffc107]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg><svg className="size-4 fill-[#ffc107] text-[#ffc107]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg><svg className="size-4 fill-[#ffc107] text-[#ffc107]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></span>
               <span><span className="font-medium text-neutral-950 dark:text-neutral-50">4.8 out of 5</span> from 1,900 support teams</span>
            </p>

            <div className="relative mx-auto mt-16 max-w-5xl">
               <div className="rounded-3xl bg-neutral-100 p-2 shadow-2xl ring-1 shadow-neutral-950/10 ring-neutral-950/5 dark:bg-neutral-900 dark:shadow-black/40 dark:ring-neutral-800">
                  <div role="img" aria-label="The Halcyon inbox: open conversations, first reply time, satisfaction, and a queue of customer messages with their status" className="flex h-80 text-left sm:h-96">
                     <div className="hidden w-48 shrink-0 p-3 sm:block">
                        <div className="flex items-center gap-2 px-1.5 py-1">
                           <span className="flex size-5 items-center justify-center rounded-md bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"><svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" /><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" /><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" /></svg></span>
                           <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50">Halcyon</span>
                        </div>
                        <div className="mt-4 space-y-0.5 text-xs font-medium">
                           <div className="flex h-7 items-center gap-2 rounded-md bg-white px-2 text-neutral-950 shadow-xs ring-1 ring-neutral-950/5 dark:bg-neutral-800 dark:text-neutral-50 dark:ring-white/5"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></svg>Inbox<span className="ml-auto text-[10px] tabular-nums">24</span></div>
                           <div className="flex h-7 items-center gap-2 px-2 text-neutral-600 dark:text-neutral-400"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>Assigned to me<span className="ml-auto text-[10px] tabular-nums">8</span></div>
                           <div className="flex h-7 items-center gap-2 px-2 text-neutral-600 dark:text-neutral-400"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.1 2.182a10 10 0 0 1 3.8 0" /><path d="M13.9 21.818a10 10 0 0 1-3.8 0" /><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" /><path d="M2.182 13.9a10 10 0 0 1 0-3.8" /><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" /><path d="M21.818 10.1a10 10 0 0 1 0 3.8" /><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" /></svg>Unassigned<span className="ml-auto text-[10px] tabular-nums">5</span></div>
                           <div className="flex h-7 items-center gap-2 px-2 text-neutral-600 dark:text-neutral-400"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" /></svg>Mentions</div>
                           <div className="flex h-7 items-center gap-2 px-2 text-neutral-600 dark:text-neutral-400"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>Reports</div>
                        </div>
                     </div>
                     <div className="min-w-0 grow overflow-hidden rounded-2xl bg-white p-4 shadow-xs ring-1 ring-neutral-950/5 sm:p-5 dark:bg-neutral-950 dark:ring-neutral-800">
                        <div className="flex items-center justify-between gap-3">
                           <p className="truncate text-sm font-semibold text-neutral-950 dark:text-neutral-50">Good morning, Priya</p>
                           <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-neutral-950 ring-1 ring-neutral-500/15 ring-inset dark:bg-neutral-800 dark:text-neutral-300">24 open</span>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                           <div className="rounded-xl bg-neutral-100 p-3 dark:bg-neutral-900">
                              <p className="truncate text-[11px] text-neutral-600 dark:text-neutral-400">First reply, median</p>
                              <p className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">4m 12s</p>
                              <p className="flex items-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-400"><svg className="size-3 shrink-0 text-green-700 dark:text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>38s faster</p>
                           </div>
                           <div className="rounded-xl bg-neutral-100 p-3 dark:bg-neutral-900">
                              <p className="truncate text-[11px] text-neutral-600 dark:text-neutral-400">Satisfaction</p>
                              <p className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">96.4%</p>
                              <p className="flex items-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-400"><svg className="size-3 shrink-0 text-green-700 dark:text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>1.2 pts up</p>
                           </div>
                           <div className="hidden rounded-xl bg-neutral-100 p-3 sm:block dark:bg-neutral-900">
                              <p className="truncate text-[11px] text-neutral-600 dark:text-neutral-400">Close to a deadline</p>
                              <p className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">3</p>
                              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-400">Due within 15 min</p>
                           </div>
                        </div>
                        <div className="mt-3 divide-y divide-neutral-200 rounded-xl text-xs ring-1 ring-neutral-950/10 dark:divide-neutral-800 dark:ring-neutral-800">
                           <div className="flex items-center gap-3 px-3 py-2.5">
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-950 dark:bg-neutral-800 dark:text-neutral-300">AO</span>
                              <div className="min-w-0 grow"><p className="truncate font-medium text-neutral-950 dark:text-neutral-50">Amara Okafor</p><p className="truncate text-neutral-600 dark:text-neutral-400">Can I move my delivery to Friday?</p></div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-amber-800 ring-1 ring-amber-600/20 ring-inset dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20"><span className="size-1 rounded-full bg-amber-500"></span>Waiting</span>
                              <span className="hidden w-8 shrink-0 text-right text-neutral-600 tabular-nums sm:block dark:text-neutral-400">2m</span>
                           </div>
                           <div className="flex items-center gap-3 px-3 py-2.5">
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-950 dark:bg-neutral-800 dark:text-neutral-300">LM</span>
                              <div className="min-w-0 grow"><p className="truncate font-medium text-neutral-950 dark:text-neutral-50">Lucas Moreau</p><p className="truncate text-neutral-600 dark:text-neutral-400">Refund for order <span className="font-mono">#48213</span></p></div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-green-700 ring-1 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20"><span className="size-1 rounded-full bg-green-500"></span>Replied</span>
                              <span className="hidden w-8 shrink-0 text-right text-neutral-600 tabular-nums sm:block dark:text-neutral-400">9m</span>
                           </div>
                           <div className="flex items-center gap-3 px-3 py-2.5">
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-950 dark:bg-neutral-800 dark:text-neutral-300">KW</span>
                              <div className="min-w-0 grow"><p className="truncate font-medium text-neutral-950 dark:text-neutral-50">Kenji Watanabe</p><p className="truncate text-neutral-600 dark:text-neutral-400">The reset link in my email has expired</p></div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-50 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-red-700 ring-1 ring-red-600/20 ring-inset dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20"><span className="size-1 rounded-full bg-red-500"></span>Late</span>
                              <span className="hidden w-8 shrink-0 text-right text-neutral-600 tabular-nums sm:block dark:text-neutral-400">26m</span>
                           </div>
                           <div className="flex items-center gap-3 px-3 py-2.5">
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-950 dark:bg-neutral-800 dark:text-neutral-300">LF</span>
                              <div className="min-w-0 grow"><p className="truncate font-medium text-neutral-950 dark:text-neutral-50">Lena Fischer</p><p className="truncate text-neutral-600 dark:text-neutral-400">New billing address for our invoices</p></div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-neutral-950 ring-1 ring-neutral-500/15 ring-inset dark:bg-neutral-800 dark:text-neutral-300"><span className="size-1 rounded-full bg-neutral-400"></span>New</span>
                              <span className="hidden w-8 shrink-0 text-right text-neutral-600 tabular-nums sm:block dark:text-neutral-400">41m</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent dark:from-neutral-950"></div>
            </div>
         </div>
      </section>
     
      </>
   );
}