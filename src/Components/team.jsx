export default function TeamPhotoGrid() {
   return (
      <section aria-labelledby="team-grid-title" className="bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-neutral-950">
         <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
               <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">Our team</p>
               <h2 id="team-grid-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance text-neutral-950 sm:text-4xl dark:text-neutral-50">The people behind Lumora</h2>
               <p className="mx-auto mt-4 max-w-2xl text-lg/7 text-pretty text-neutral-600 dark:text-neutral-400">Six of us in Berlin, Lisbon and Toronto, building product analytics a small team can read in five minutes.</p>
            </div>
            <ul role="list" className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 md:mt-16 lg:gap-x-8 lg:gap-y-14">
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-3.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Lena Fischer</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Co-founder and CEO</p>
               </li>
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-1.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Jonas Weber</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Co-founder and CTO</p>
               </li>
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-4.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Clara Dubois</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Head of design</p>
               </li>
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-2.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Mateo Ruiz</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Staff engineer</p>
               </li>
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-6.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Sofie Jensen</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Product analyst</p>
               </li>
               <li>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-black/5 after:ring-inset dark:bg-neutral-800 dark:after:ring-white/10"><img src="https://readymadeui.com/team-5.webp" alt="" className="size-full object-cover object-top" /></div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-950 dark:text-neutral-50">Ben Carter</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Customer success lead</p>
               </li>
            </ul>
         </div>
      </section>
   );
}