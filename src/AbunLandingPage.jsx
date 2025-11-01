// import React, { useEffect } from "react";

// /**
//  * ✅ FINAL UPDATED UI VERSION (S1 scroll-trigger animations)
//  * -----------------------------------------------------------
//  * ✔ Subtle, professional animations on scroll (IntersectionObserver)
//  * ✔ Premium gradient buttons (purple → blue) for visibility
//  * ✔ Soft depth (shadows) + slight hover float on cards/buttons
//  * ✔ Fully responsive across breakpoints
//  * ✔ Layout/content unchanged from your original — only visual polish
//  */

// // --- Inline global CSS helpers for animations (drop-in, no Tailwind config needed)
// const GlobalStyles = () => (
//   <style>{`
//     /* Scroll-trigger reveal */
//     .reveal { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
//     .reveal-visible { opacity: 1; transform: none; }

//     /* Gentle hover scale */
//     .scale-hover { transition: transform .2s ease, opacity .2s ease, box-shadow .2s ease; }
//     .scale-hover:hover { transform: translateY(-2px) scale(1.02); }

//     /* Reduce motion preference */
//     @media (prefers-reduced-motion: reduce) {
//       .reveal { opacity: 1; transform: none; }
//       .scale-hover, .scale-hover:hover { transform:none !important; }
//     }
//   `}</style>
// );

// // Icons
// const CheckIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
//     <path d="M20 6L9 17l-5-5" />
//   </svg>
// );

// const StarIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
//     <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
//   </svg>
// );

// const ArrowRightIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
//     <path d="M5 12h14"/>
//     <path d="M12 5l7 7-7 7"/>
//   </svg>
// );

// const Sparkles = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
//     <path d="M5 3v4M3 5h4M7 13v4M5 15h4M17 3l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z"/>
//   </svg>
// );

// const Logo = () => (
//   <div className="flex items-center gap-2 select-none">
//     <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 grid place-items-center text-white font-bold shadow-md">A</div>
//     <span className="font-semibold tracking-tight text-slate-900">abun</span>
//   </div>
// );

// const Nav = () => (
//   <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200 shadow-sm reveal">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex h-16 items-center justify-between">
//         <Logo />
//         <nav className="hidden md:flex items-center gap-8 text-sm text-slate-700">
//           <a href="#features" className="hover:text-purple-600 transition">Features</a>
//           <a href="#how" className="hover:text-purple-600 transition">How it works</a>
//           <a href="#pricing" className="hover:text-purple-600 transition">Pricing</a>
//           <a href="#faq" className="hover:text-purple-600 transition">FAQ</a>
//           <a href="#contact" className="hover:text-purple-600 transition">Contact</a>
//         </nav>
//         <div className="flex items-center gap-3">
//           <a href="/login" className="hidden sm:inline text-sm text-slate-700 hover:text-slate-900">Log in</a>
//           <a href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-white text-sm font-medium shadow-md hover:opacity-90 scale-hover">
//             Get Started <ArrowRightIcon className="h-4 w-4"/>
//           </a>
//         </div>
//       </div>
//     </div>
//   </header>
// );

// const Hero = () => (
//   <section className="relative overflow-hidden">
//     <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white"/>
//     <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl bg-purple-500/10"/>
//     <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full blur-3xl bg-blue-500/10"/>

//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
//       <div className="grid lg:grid-cols-2 gap-12 items-center">
//         <div className="reveal">
//           <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs text-purple-700">
//             <Sparkles className="h-4 w-4"/> AI Content that audiences value
//           </div>
//           <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
//             Create <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Valuable Content</span> — Faster.
//           </h1>
//           <p className="mt-4 text-lg text-slate-600 max-w-xl">
//             Abun is an AI content writer with built‑in keyword research. Generate human‑like, SEO‑ready articles your readers (and Google) will love — in seconds.
//           </p>

//           <div className="mt-8 flex flex-col sm:flex-row gap-3">
//             <a href="/signup" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium shadow-md hover:opacity-90 scale-hover">
//               Start Free
//             </a>
//             <a href="/demo" className="inline-flex items-center justify-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">
//               Watch Demo
//             </a>
//           </div>

//           <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
//             <StarIcon className="h-5 w-5 text-yellow-400"/>
//             <span>Loved by marketers, founders & SEO teams</span>
//           </div>
//         </div>

//         {/* Mocked product preview */}
//         <div className="relative reveal">
//           <div className="absolute -inset-3 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-3xl blur"/>
//           <div className="relative rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden scale-hover">
//             <div className="flex items-center gap-1 px-4 py-3 border-b border-slate-100 bg-slate-50">
//               <span className="h-3 w-3 rounded-full bg-red-400"/>
//               <span className="h-3 w-3 rounded-full bg-yellow-400"/>
//               <span className="h-3 w-3 rounded-full bg-green-400"/>
//               <span className="ml-3 text-sm text-slate-600">Abun Editor — Blog Article</span>
//             </div>
//             <div className="p-6">
//               <div className="h-8 w-3/4 rounded-md bg-slate-100"/>
//               <div className="mt-3 h-4 w-2/3 rounded-md bg-slate-100"/>
//               <div className="mt-6 grid md:grid-cols-3 gap-4">
//                 <div className="md:col-span-2 space-y-3">
//                   {Array.from({length: 8}).map((_,i)=> (
//                     <div key={i} className="h-3 w-full rounded bg-slate-100"/>
//                   ))}
//                 </div>
//                 <div className="space-y-3">
//                   <div className="h-6 w-40 rounded bg-slate-100"/>
//                   {Array.from({length: 6}).map((_,i)=> (
//                     <div key={i} className="h-3 w-full rounded bg-slate-100"/>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const Logos = () => (
//   <section className="py-10 border-y border-slate-200 bg-white reveal">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <p className="text-center text-sm text-slate-500">Trusted by growth teams worldwide</p>
//       <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-90">
//         {['Microsoft','NVIDIA','Shopify','Webflow','Wix','GSC'].map((logo)=> (
//           <div key={logo} className="h-10 rounded bg-slate-100 grid place-items-center text-slate-400 text-xs shadow-sm scale-hover">
//             {logo}
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// const Feature = ({title, subtitle, icon}) => (
//   <div className="group rounded-2xl border border-slate-200 p-6 bg-white hover:shadow-md transition scale-hover reveal">
//     <div className="h-10 w-10 rounded-xl grid place-items-center bg-gradient-to-tr from-purple-600 to-blue-600 text-white shadow-sm">
//       {icon ?? <Sparkles className="h-5 w-5"/>}
//     </div>
//     <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
//     <p className="mt-1 text-slate-600 text-sm">{subtitle}</p>
//   </div>
// );

// const Features = () => (
//   <section id="features" className="py-20 bg-slate-50">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl reveal">
//         <h2 className="text-3xl font-bold text-slate-900">AI writing with built‑in SEO superpowers</h2>
//         <p className="mt-2 text-slate-600">Generate content that ranks. Research keywords, plan articles and publish with confidence — all in one place.</p>
//       </div>

//       <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         <Feature title="AI Articles" subtitle="Human‑like long & short‑form content that doesn’t suck."/>
//         <Feature title="Keyword Research" subtitle="Find long‑tail opportunities and competitor gaps instantly."/>
//         <Feature title="Blog Automation" subtitle="Plan and schedule months of content automatically."/>
//         <Feature title="Programmatic SEO" subtitle="Create 100s of pages at once for scalable growth."/>
//         <Feature title="Internal Links" subtitle="Auto‑add internal links where they matter most."/>
//         <Feature title="Article Updater" subtitle="Refresh existing posts to win back rankings."/>
//       </div>

//       <div className="mt-10 grid md:grid-cols-3 gap-6">
//         <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
//           <h4 className="text-sm font-semibold text-slate-900">What you get</h4>
//           <ul className="mt-3 space-y-2 text-sm text-slate-600">
//             {[
//               'Content Samples',
//               'AI + Manual Keyword Research',
//               'Schema & Technical SEO helpers',
//               'GSC Insights & Trackers',
//             ].map((t)=> (
//               <li key={t} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
//             ))}
//           </ul>
//         </div>
//         <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
//           <h4 className="text-sm font-semibold text-slate-900">Communication style</h4>
//           <p className="mt-3 text-sm text-slate-600">Easy, professional, sleek, modern and affordable. Abun removes complexity while keeping power at your fingertips.</p>
//         </div>
//         <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
//           <h4 className="text-sm font-semibold text-slate-900">Outcomes</h4>
//           <ul className="mt-3 space-y-2 text-sm text-slate-600">
//             {[
//               'Publish faster with higher quality',
//               'Rank for the right keywords',
//               'Scale content without scaling headcount',
//               'Win more traffic & leads',
//             ].map((t)=> (
//               <li key={t} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const How = () => (
//   <section id="how" className="py-20 bg-white">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl reveal">
//         <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
//         <p className="mt-2 text-slate-600">Three simple steps. No learning curve.</p>
//       </div>

//       <div className="mt-10 grid gap-6 md:grid-cols-3">
//         {[
//           {n:'01', t:'Enter your topic', d:'Describe your audience and goals. Add any reference links.'},
//           {n:'02', t:'Add keywords & tone', d:'Use built‑in research, pick tone (friendly, academic, sales, etc.).'},
//           {n:'03', t:'Generate & refine', d:'Get SEO‑ready content. Edit, optimize and publish in minutes.'},
//         ].map((s)=> (
//           <div key={s.n} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 reveal scale-hover">
//             <div className="absolute -top-3 -left-3 h-10 w-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white grid place-items-center font-semibold shadow">{s.n}</div>
//             <h3 className="mt-6 text-lg font-semibold text-slate-900">{s.t}</h3>
//             <p className="mt-2 text-sm text-slate-600">{s.d}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// const Preview = () => (
//   <section className="py-20 bg-slate-50">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid lg:grid-cols-2 gap-10 items-center">
//         <div className="reveal">
//           <h2 className="text-3xl font-bold text-slate-900">See Abun in action</h2>
//           <p className="mt-3 text-slate-600">Swap these placeholders with real screenshots: editor, keyword research, and content samples. Keep the clean chrome and soft shadows for a premium feel.</p>
//           <div className="mt-6 flex gap-3">
//             <a href="/signup" className="inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium shadow hover:opacity-90 scale-hover">Get Started Free</a>
//             <a href="/demo" className="inline-flex items-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">Open Interactive Demo</a>
//           </div>
//         </div>
//         <div className="relative reveal">
//           <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-blue-500/10 blur"/>
//           <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xl scale-hover">
//             <div className="h-10 bg-slate-50 border-b border-slate-100 flex items-center gap-2 px-3">
//               <span className="h-3 w-3 rounded-full bg-red-400"/>
//               <span className="h-3 w-3 rounded-full bg-yellow-400"/>
//               <span className="h-3 w-3 rounded-full bg-green-400"/>
//               <span className="ml-2 text-xs text-slate-500">Keyword Research</span>
//             </div>
//             <div className="p-6 grid md:grid-cols-3 gap-6">
//               <div className="md:col-span-1 space-y-3">
//                 <div className="h-8 w-40 rounded bg-slate-100"/>
//                 {Array.from({length:8}).map((_,i)=>(<div key={i} className="h-3 w-full rounded bg-slate-100"/>))}
//               </div>
//               <div className="md:col-span-2 space-y-3">
//                 <div className="h-8 w-64 rounded bg-slate-100"/>
//                 {Array.from({length:14}).map((_,i)=>(<div key={i} className="h-3 w-full rounded bg-slate-100"/>))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const Differentiators = () => (
//   <section className="py-20 bg-white">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid md:grid-cols-2 gap-10 items-start">
//         <div className="reveal">
//           <h2 className="text-3xl font-bold text-slate-900">Why Abun?</h2>
//           <p className="mt-2 text-slate-600">We combine AI writing with serious SEO tooling. No bloat. No steep learning curve. Just outcomes.</p>
//           <ul className="mt-6 space-y-3 text-slate-700">
//             {[
//               'Human‑like drafts with factual structure',
//               'SEO research built‑in (long‑tail & competitor gaps)',
//               'Internal linking & technical SEO helpers',
//               'Simple UI, modern, sleek and affordable',
//             ].map((t)=> (
//               <li key={t} className="flex items-start gap-3"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
//             ))}
//           </ul>
//         </div>
//         <div className="rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 p-1 shadow-xl reveal">
//           <div className="rounded-3xl bg-white p-8">
//             <h3 className="text-lg font-semibold text-slate-900">Use‑cases</h3>
//             <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
//               {[
//                 'Blogs & Thought Leadership',
//                 'Programmatic SEO Pages',
//                 'E‑commerce Collections',
//                 'SaaS Docs & Help Center',
//                 'Academic & Research Drafts',
//                 'Agency Production at Scale',
//               ].map((u)=> (
//                 <div key={u} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 scale-hover">{u}</div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const TestimonialCard = ({name, role, quote}) => (
//   <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm reveal scale-hover">
//     <div className="flex items-center gap-1 text-yellow-400" aria-label="5 stars">
//       {Array.from({length:5}).map((_,i)=> <StarIcon key={i} className="h-4 w-4"/>) }
//     </div>
//     <p className="mt-4 text-slate-700">“{quote}”</p>
//     <div className="mt-4 text-sm text-slate-500">{name} • {role}</div>
//   </div>
// );

// const Testimonials = () => (
//   <section className="py-20 bg-slate-50">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl reveal">
//         <h2 className="text-3xl font-bold text-slate-900">What teams say</h2>
//         <p className="mt-2 text-slate-600">Real results from marketers, founders and SEO practitioners.</p>
//       </div>
//       <div className="mt-10 grid md:grid-cols-3 gap-6">
//         <TestimonialCard name="Johnny V." role="Content Lead" quote="Best of the bunch. Detailed, well‑organized and factual articles. Keyword research saves hours."/>
//         <TestimonialCard name="Fiorenzomi" role="Founder" quote="Support is brilliant. Non‑English bugs fixed fast and quality is impressive."/>
//         <TestimonialCard name="Luke" role="SEO Manager" quote="Internal linking and publishing are time‑savers. Great tool with lots of potential."/>
//       </div>
//     </div>
//   </section>
// );

// const Tier = ({name, price, period, cta, features, highlighted}) => (
//   <div className={`relative rounded-2xl border ${highlighted ? 'border-purple-600 shadow-xl' : 'border-slate-200 shadow-sm'} bg-white p-6 flex flex-col reveal scale-hover`}>
//     {highlighted && (
//       <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-xs text-white shadow">Best Value</div>
//     )}
//     <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
//     <div className="mt-4 flex items-end gap-1">
//       <div className="text-4xl font-extrabold tracking-tight text-slate-900">{price}</div>
//       <div className="pb-1 text-slate-500">/{period}</div>
//     </div>
//     <a href="/signup" className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium ${highlighted ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90' : 'border border-slate-400 text-slate-900 hover:bg-purple-50'} scale-hover`}>{cta}</a>
//     <ul className="mt-6 space-y-2 text-sm text-slate-600">
//       {features.map((f)=> (
//         <li key={f} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{f}</span></li>
//       ))}
//     </ul>
//   </div>
// );

// const Pricing = () => (
//   <section id="pricing" className="py-20 bg-white">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl reveal">
//         <h2 className="text-3xl font-bold text-slate-900">Simple, affordable pricing</h2>
//         <p className="mt-2 text-slate-600">Start free. Upgrade when you need to scale.</p>
//       </div>
//       <div className="mt-10 grid gap-6 md:grid-cols-3">
//         <Tier name="Individual" price="$9" period="mo" cta="Start Free" highlighted={false} features={[
//           'AI Writer & Editor',
//           'Basic Keyword Research',
//           'Content Samples',
//           'Export to Markdown',
//         ]}/>
//         <Tier name="Team" price="$29" period="mo" cta="Choose Team" highlighted features={[
//           'Everything in Individual',
//           'Advanced Keyword Research',
//           'Internal Linking & Updater',
//           'Up to 5 seats',
//         ]}/>
//         <Tier name="Agency" price="$79" period="mo" cta="Scale with Agency" highlighted={false} features={[
//           'Programmatic SEO',
//           'GSC Insights & Trackers',
//           'Custom domains & SSO',
//           'Priority support',
//         ]}/>
//       </div>
//       <p className="mt-6 text-center text-sm text-slate-500">Annual billing saves 20%. Prices are placeholders — adjust to your plans.</p>
//     </div>
//   </section>
// );

// const FAQ = () => (
//   <section id="faq" className="py-20 bg-slate-50">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl reveal">
//         <h2 className="text-3xl font-bold text-slate-900">FAQs</h2>
//         <p className="mt-2 text-slate-600">Everything you need to know about Abun.</p>
//       </div>
//       <div className="mt-8 grid md:grid-cols-2 gap-6">
//         {[{
//           q:'Is the content unique?',
//           a:'Yes. Content is generated uniquely per prompt with options to regenerate and refine.'
//         },{
//           q:'How accurate is keyword research?',
//           a:'We support long‑tail discovery and competitor insights to guide your strategy.'
//         },{
//           q:'Do I need technical skills?',
//           a:'No. The interface is clean and simple with sensible defaults and guidance.'
//         },{
//           q:'Can I try before buying?',
//           a:'Yes. Start with a free plan and upgrade any time.'
//         }].map(({q,a})=> (
//           <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5 reveal">
//             <summary className="cursor-pointer list-none font-medium text-slate-900 flex items-center justify-between">
//               {q}
//               <span className="ml-4 text-slate-400 group-open:rotate-180 transition">▾</span>
//             </summary>
//             <p className="mt-3 text-sm text-slate-600">{a}</p>
//           </details>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// const FinalCTA = () => (
//   <section className="py-20 reveal">
//     <div className="max-w-5xl mx-auto px-4">
//       <div className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-r from-purple-600 to-blue-600 shadow-xl">
//         <div className="relative rounded-3xl bg-white p-10 md:p-14">
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-slate-900">Start creating better content today</h2>
//             <p className="mt-2 text-slate-600">Join teams using Abun to write, research and rank — faster.</p>
//             <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
//               <a href="/signup" className="inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium hover:opacity-90 scale-hover">
//                 Create Free Account
//               </a>
//               <a href="/contact" className="inline-flex items-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">
//                 Talk to Sales
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const Footer = () => (
//   <footer id="contact" className="pt-10 pb-16 border-t border-slate-200 bg-white reveal">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid md:grid-cols-4 gap-10">
//         <div>
//           <Logo />
//           <p className="mt-3 text-sm text-slate-600 max-w-xs">Abun is an AI content writer with built‑in keyword research. Easy, professional, sleek, modern and affordable.</p>
//           <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
//             <span>© {new Date().getFullYear()} Abun</span>
//           </div>
//         </div>
//         <div>
//           <h4 className="text-sm font-semibold text-slate-900">Product</h4>
//           <ul className="mt-3 space-y-2 text-sm text-slate-600">
//             <li><a className="hover:text-slate-900" href="#features">Features</a></li>
//             <li><a className="hover:text-slate-900" href="#how">How it works</a></li>
//             <li><a className="hover:text-slate-900" href="#pricing">Pricing</a></li>
//             <li><a className="hover:text-slate-900" href="#faq">FAQ</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="text-sm font-semibold text-slate-900">Resources</h4>
//           <ul className="mt-3 space-y-2 text-sm text-slate-600">
//             <li><a className="hover:text-slate-900" href="/blog">Blog</a></li>
//             <li><a className="hover:text-slate-900" href="/docs">Docs</a></li>
//             <li><a className="hover:text-slate-900" href="/privacy">Privacy</a></li>
//             <li><a className="hover:text-slate-900" href="/terms">Terms</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="text-sm font-semibold text-slate-900">Stay in the loop</h4>
//           <form className="mt-3 flex gap-2" onSubmit={(e)=> e.preventDefault()}>
//             <input type="email" required placeholder="Email address" className="flex-1 rounded-xl border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-purple-600"/>
//             <button className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-white font-medium hover:opacity-90 scale-hover">Subscribe</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   </footer>
// );

// export default function AbunLandingPage() {
//   // S1: Reveal-on-scroll using IntersectionObserver
//   useEffect(() => {
//     const els = Array.from(document.querySelectorAll('.reveal'));
//     const obs = new IntersectionObserver((entries) => {
//       entries.forEach((e) => {
//         if (e.isIntersecting) {
//           e.target.classList.add('reveal-visible');
//           // Uncomment next line to animate only once
//           // obs.unobserve(e.target);
//         }
//       });
//     }, { threshold: 0.15 });

//     els.forEach((el) => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white text-slate-900">
//       <GlobalStyles />
//       <Nav />
//       <main>
//         <Hero />
//         <Logos />
//         <Features />
//         <How />
//         <Preview />
//         <Differentiators />
//         <Testimonials />
//         <Pricing />
//         <FAQ />
//         <FinalCTA />
//       </main>
//       <Footer />
//     </div>
//   );
// }

import React, { useEffect } from "react";

/**
 * ABUN — Final Responsive Landing Page (UI/UX only)
 * - Subtle scroll-trigger animations (S1) via IntersectionObserver
 * - Premium gradient CTAs (purple → blue) with high-contrast text
 * - Soft shadows + gentle hover float
 * - Fully responsive from mobile → ultrawide
 * - Original layout/content preserved
 *
 * Tailwind v4 note: keep `@import "tailwindcss";` in your index.css
 */

/* Inline animation helpers (no Tailwind plugin required) */
const GlobalStyles = () => (
  <style>{`
    .reveal { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
    .reveal-visible { opacity: 1; transform: none; }
    .scale-hover { transition: transform .2s ease, opacity .2s ease, box-shadow .2s ease; }
    .scale-hover:hover { transform: translateY(-2px) scale(1.02); }
    @media (prefers-reduced-motion: reduce) {
      .reveal { opacity: 1; transform: none; }
      .scale-hover, .scale-hover:hover { transform:none !important; }
    }
  `}</style>
);

/* Icons */
const CheckIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const StarIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

const ArrowRightIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 12h14"/>
    <path d="M12 5l7 7-7 7"/>
  </svg>
);

const Sparkles = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 3v4M3 5h4M7 13v4M5 15h4M17 3l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z"/>
  </svg>
);

/* Logo */
const Logo = () => (
  <div className="flex items-center gap-2 select-none">
    <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 grid place-items-center text-white font-bold shadow-md">A</div>
    <span className="font-semibold tracking-tight text-slate-900">abun</span>
  </div>
);

/* Navigation (responsive, high-contrast CTA) */
const Nav = () => (
  <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200 shadow-sm reveal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-700">
          <a href="#features" className="hover:text-purple-600 transition">Features</a>
          <a href="#how" className="hover:text-purple-600 transition">How it works</a>
          <a href="#pricing" className="hover:text-purple-600 transition">Pricing</a>
          <a href="#faq" className="hover:text-purple-600 transition">FAQ</a>
          <a href="#contact" className="hover:text-purple-600 transition">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/login" className="hidden sm:inline text-sm text-slate-700 hover:text-slate-900">Log in</a>
          <a href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-white text-sm font-medium shadow-md hover:opacity-90 scale-hover">
            Get Started <ArrowRightIcon className="h-4 w-4"/>
          </a>
        </div>
      </div>
    </div>
  </header>
);

/* Hero (fits screen, no overflow, readable buttons) */
const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white"/>
    <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl bg-purple-500/10"/>
    <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full blur-3xl bg-blue-500/10"/>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs text-purple-700">
            <Sparkles className="h-4 w-4"/> AI Content that audiences value
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Create <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Valuable Content</span> — Faster.
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl">
            Abun is an AI content writer with built-in keyword research. Generate human-like, SEO-ready articles your readers (and Google) will love — in seconds.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="/signup" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium shadow-md hover:opacity-90 scale-hover">
              Start Free
            </a>
            <a href="/demo" className="inline-flex items-center justify-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">
              Watch Demo
            </a>
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
            <StarIcon className="h-5 w-5 text-yellow-400"/>
            <span>Loved by marketers, founders & SEO teams</span>
          </div>
        </div>

        {/* Mocked product preview (fully fluid) */}
        <div className="relative reveal">
          <div className="absolute -inset-3 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-3xl blur"/>
          <div className="relative rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden scale-hover w-full max-w-2xl ml-auto">
            <div className="flex items-center gap-1 px-4 py-3 border-b border-slate-100 bg-slate-50">
              <span className="h-3 w-3 rounded-full bg-red-400"/>
              <span className="h-3 w-3 rounded-full bg-yellow-400"/>
              <span className="h-3 w-3 rounded-full bg-green-400"/>
              <span className="ml-3 text-sm text-slate-600">Abun Editor — Blog Article</span>
            </div>
            <div className="p-6">
              <div className="h-8 w-3/4 rounded-md bg-slate-100"/>
              <div className="mt-3 h-4 w-2/3 rounded-md bg-slate-100"/>
              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  {Array.from({length: 8}).map((_,i)=> (
                    <div key={i} className="h-3 w-full rounded bg-slate-100"/>
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="h-6 w-40 rounded bg-slate-100"/>
                  {Array.from({length: 6}).map((_,i)=> (
                    <div key={i} className="h-3 w-full rounded bg-slate-100"/>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Logos */
const Logos = () => (
  <section className="py-10 border-y border-slate-200 bg-white reveal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-center text-sm text-slate-500">Trusted by growth teams worldwide</p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-90">
        {['Microsoft','NVIDIA','Shopify','Webflow','Wix','GSC'].map((logo)=> (
          <div key={logo} className="h-10 rounded bg-slate-100 grid place-items-center text-slate-400 text-xs shadow-sm scale-hover">
            {logo}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* Feature card */
const Feature = ({title, subtitle, icon}) => (
  <div className="group rounded-2xl border border-slate-200 p-6 bg-white hover:shadow-md transition scale-hover reveal">
    <div className="h-10 w-10 rounded-xl grid place-items-center bg-gradient-to-tr from-purple-600 to-blue-600 text-white shadow-sm">
      {icon ?? <Sparkles className="h-5 w-5"/>}
    </div>
    <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
    <p className="mt-1 text-slate-600 text-sm">{subtitle}</p>
  </div>
);

/* Features */
const Features = () => (
  <section id="features" className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl reveal">
        <h2 className="text-3xl font-bold text-slate-900">AI writing with built-in SEO superpowers</h2>
        <p className="mt-2 text-slate-600">Generate content that ranks. Research keywords, plan articles and publish with confidence — all in one place.</p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Feature title="AI Articles" subtitle="Human-like long & short-form content that doesn’t suck."/>
        <Feature title="Keyword Research" subtitle="Find long-tail opportunities and competitor gaps instantly."/>
        <Feature title="Blog Automation" subtitle="Plan and schedule months of content automatically."/>
        <Feature title="Programmatic SEO" subtitle="Create 100s of pages at once for scalable growth."/>
        <Feature title="Internal Links" subtitle="Auto-add internal links where they matter most."/>
        <Feature title="Article Updater" subtitle="Refresh existing posts to win back rankings."/>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
          <h4 className="text-sm font-semibold text-slate-900">What you get</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {[
              'Content Samples',
              'AI + Manual Keyword Research',
              'Schema & Technical SEO helpers',
              'GSC Insights & Trackers',
            ].map((t)=> (
              <li key={t} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
          <h4 className="text-sm font-semibold text-slate-900">Communication style</h4>
          <p className="mt-3 text-sm text-slate-600">Easy, professional, sleek, modern and affordable. Abun removes complexity while keeping power at your fingertips.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 reveal">
          <h4 className="text-sm font-semibold text-slate-900">Outcomes</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {[
              'Publish faster with higher quality',
              'Rank for the right keywords',
              'Scale content without scaling headcount',
              'Win more traffic & leads',
            ].map((t)=> (
              <li key={t} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

/* How it works */
const How = () => (
  <section id="how" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl reveal">
        <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
        <p className="mt-2 text-slate-600">Three simple steps. No learning curve.</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {n:'01', t:'Enter your topic', d:'Describe your audience and goals. Add any reference links.'},
          {n:'02', t:'Add keywords & tone', d:'Use built-in research, pick tone (friendly, academic, sales, etc.).'},
          {n:'03', t:'Generate & refine', d:'Get SEO-ready content. Edit, optimize and publish in minutes.'},
        ].map((s)=> (
          <div key={s.n} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 reveal scale-hover">
            <div className="absolute -top-3 -left-3 h-10 w-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white grid place-items-center font-semibold shadow">{s.n}</div>
            <h3 className="mt-6 text-lg font-semibold text-slate-900">{s.t}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* Preview section */
const Preview = () => (
  <section className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="reveal">
          <h2 className="text-3xl font-bold text-slate-900">See Abun in action</h2>
          <p className="mt-3 text-slate-600">Swap these placeholders with real screenshots: editor, keyword research, and content samples. Keep the clean chrome and soft shadows for a premium feel.</p>
          <div className="mt-6 flex gap-3">
            <a href="/signup" className="inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium shadow hover:opacity-90 scale-hover">Get Started Free</a>
            <a href="/demo" className="inline-flex items-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">Open Interactive Demo</a>
          </div>
        </div>
        <div className="relative reveal">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-blue-500/10 blur"/>
          <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xl scale-hover w-full">
            <div className="h-10 bg-slate-50 border-b border-slate-100 flex items-center gap-2 px-3">
              <span className="h-3 w-3 rounded-full bg-red-400"/>
              <span className="h-3 w-3 rounded-full bg-yellow-400"/>
              <span className="h-3 w-3 rounded-full bg-green-400"/>
              <span className="ml-2 text-xs text-slate-500">Keyword Research</span>
            </div>
            <div className="p-6 grid md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-3">
                <div className="h-8 w-40 rounded bg-slate-100"/>
                {Array.from({length:8}).map((_,i)=>(<div key={i} className="h-3 w-full rounded bg-slate-100"/>))}
              </div>
              <div className="md:col-span-2 space-y-3">
                <div className="h-8 w-64 rounded bg-slate-100"/>
                {Array.from({length:14}).map((_,i)=>(<div key={i} className="h-3 w-full rounded bg-slate-100"/>))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Differentiators */
const Differentiators = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="reveal">
          <h2 className="text-3xl font-bold text-slate-900">Why Abun?</h2>
          <p className="mt-2 text-slate-600">We combine AI writing with serious SEO tooling. No bloat. No steep learning curve. Just outcomes.</p>
          <ul className="mt-6 space-y-3 text-slate-700">
            {[
              'Human-like drafts with factual structure',
              'SEO research built-in (long-tail & competitor gaps)',
              'Internal linking & technical SEO helpers',
              'Simple UI, modern, sleek and affordable',
            ].map((t)=> (
              <li key={t} className="flex items-start gap-3"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{t}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 p-1 shadow-xl reveal">
          <div className="rounded-3xl bg-white p-8">
            <h3 className="text-lg font-semibold text-slate-900">Use-cases</h3>
            <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
              {[
                'Blogs & Thought Leadership',
                'Programmatic SEO Pages',
                'E-commerce Collections',
                'SaaS Docs & Help Center',
                'Academic & Research Drafts',
                'Agency Production at Scale',
              ].map((u)=> (
                <div key={u} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 scale-hover">{u}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Testimonials */
const TestimonialCard = ({name, role, quote}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm reveal scale-hover">
    <div className="flex items-center gap-1 text-yellow-400" aria-label="5 stars">
      {Array.from({length:5}).map((_,i)=> <StarIcon key={i} className="h-4 w-4"/>) }
    </div>
    <p className="mt-4 text-slate-700">“{quote}”</p>
    <div className="mt-4 text-sm text-slate-500">{name} • {role}</div>
  </div>
);

const Testimonials = () => (
  <section className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl reveal">
        <h2 className="text-3xl font-bold text-slate-900">What teams say</h2>
        <p className="mt-2 text-slate-600">Real results from marketers, founders and SEO practitioners.</p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <TestimonialCard name="Johnny V." role="Content Lead" quote="Best of the bunch. Detailed, well-organized and factual articles. Keyword research saves hours."/>
        <TestimonialCard name="Fiorenzomi" role="Founder" quote="Support is brilliant. Non-English bugs fixed fast and quality is impressive."/>
        <TestimonialCard name="Luke" role="SEO Manager" quote="Internal linking and publishing are time-savers. Great tool with lots of potential."/>
      </div>
    </div>
  </section>
);

/* Pricing */
const Tier = ({name, price, period, cta, features, highlighted}) => (
  <div className={`relative rounded-2xl border ${highlighted ? 'border-purple-600 shadow-xl' : 'border-slate-200 shadow-sm'} bg-white p-6 flex flex-col reveal scale-hover`}>
    {highlighted && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-xs text-white shadow">Best Value</div>
    )}
    <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
    <div className="mt-4 flex items-end gap-1">
      <div className="text-4xl font-extrabold tracking-tight text-slate-900">{price}</div>
      <div className="pb-1 text-slate-500">/{period}</div>
    </div>
    <a href="/signup" className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium ${highlighted ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90' : 'border border-slate-400 text-slate-900 hover:bg-purple-50'} scale-hover`}>{cta}</a>
    <ul className="mt-6 space-y-2 text-sm text-slate-600">
      {features.map((f)=> (
        <li key={f} className="flex items-start gap-2"><CheckIcon className="h-5 w-5 text-purple-600 mt-0.5"/> <span>{f}</span></li>
      ))}
    </ul>
  </div>
);

const Pricing = () => (
  <section id="pricing" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl reveal">
        <h2 className="text-3xl font-bold text-slate-900">Simple, affordable pricing</h2>
        <p className="mt-2 text-slate-600">Start free. Upgrade when you need to scale.</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Tier name="Individual" price="$9" period="mo" cta="Start Free" highlighted={false} features={[
          'AI Writer & Editor',
          'Basic Keyword Research',
          'Content Samples',
          'Export to Markdown',
        ]}/>
        <Tier name="Team" price="$29" period="mo" cta="Choose Team" highlighted features={[
          'Everything in Individual',
          'Advanced Keyword Research',
          'Internal Linking & Updater',
          'Up to 5 seats',
        ]}/>
        <Tier name="Agency" price="$79" period="mo" cta="Scale with Agency" highlighted={false} features={[
          'Programmatic SEO',
          'GSC Insights & Trackers',
          'Custom domains & SSO',
          'Priority support',
        ]}/>
      </div>
      <p className="mt-6 text-center text-sm text-slate-500">Annual billing saves 20%. Prices are placeholders — adjust to your plans.</p>
    </div>
  </section>
);

/* FAQ */
const FAQ = () => (
  <section id="faq" className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl reveal">
        <h2 className="text-3xl font-bold text-slate-900">FAQs</h2>
        <p className="mt-2 text-slate-600">Everything you need to know about Abun.</p>
      </div>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {[{
          q:'Is the content unique?',
          a:'Yes. Content is generated uniquely per prompt with options to regenerate and refine.'
        },{
          q:'How accurate is keyword research?',
          a:'We support long-tail discovery and competitor insights to guide your strategy.'
        },{
          q:'Do I need technical skills?',
          a:'No. The interface is clean and simple with sensible defaults and guidance.'
        },{
          q:'Can I try before buying?',
          a:'Yes. Start with a free plan and upgrade any time.'
        }].map(({q,a})=> (
          <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5 reveal">
            <summary className="cursor-pointer list-none font-medium text-slate-900 flex items-center justify-between">
              {q}
              <span className="ml-4 text-slate-400 group-open:rotate-180 transition">▾</span>
            </summary>
            <p className="mt-3 text-sm text-slate-600">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* Final CTA */
const FinalCTA = () => (
  <section className="py-20 reveal">
    <div className="max-w-5xl mx-auto px-4">
      <div className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-r from-purple-600 to-blue-600 shadow-xl">
        <div className="relative rounded-3xl bg-white p-10 md:p-14">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900">Start creating better content today</h2>
            <p className="mt-2 text-slate-600">Join teams using Abun to write, research and rank — faster.</p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="/signup" className="inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-white font-medium hover:opacity-90 scale-hover">
                Create Free Account
              </a>
              <a href="/contact" className="inline-flex items-center rounded-xl border border-slate-400 px-5 py-3 text-slate-900 font-medium hover:bg-purple-50 scale-hover">
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Footer */
const Footer = () => (
  <footer id="contact" className="pt-10 pb-16 border-t border-slate-200 bg-white reveal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-slate-600 max-w-xs">Abun is an AI content writer with built-in keyword research. Easy, professional, sleek, modern and affordable.</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <span>© {new Date().getFullYear()} Abun</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><a className="hover:text-slate-900" href="#features">Features</a></li>
            <li><a className="hover:text-slate-900" href="#how">How it works</a></li>
            <li><a className="hover:text-slate-900" href="#pricing">Pricing</a></li>
            <li><a className="hover:text-slate-900" href="#faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Resources</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><a className="hover:text-slate-900" href="/blog">Blog</a></li>
            <li><a className="hover:text-slate-900" href="/docs">Docs</a></li>
            <li><a className="hover:text-slate-900" href="/privacy">Privacy</a></li>
            <li><a className="hover:text-slate-900" href="/terms">Terms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Stay in the loop</h4>
          <form className="mt-3 flex gap-2" onSubmit={(e)=> e.preventDefault()}>
            <input type="email" required placeholder="Email address" className="flex-1 rounded-xl border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-purple-600"/>
            <button className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-white font-medium hover:opacity-90 scale-hover">Subscribe</button>
          </form>
        </div>
      </div>
    </div>
  </footer>
);

export default function AbunLandingPage() {
  // S1: Reveal-on-scroll
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('reveal-visible');
          // obs.unobserve(e.target); // uncomment to animate once
        }
      });
    }, { threshold: 0.15 });

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Features />
        <How />
        <Preview />
        <Differentiators />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
