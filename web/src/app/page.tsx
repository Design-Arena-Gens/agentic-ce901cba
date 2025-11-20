import { AgentForm } from "@/components/AgentForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-6 py-16 font-sans text-zinc-900 dark:from-slate-950 dark:via-zinc-950 dark:to-slate-900 dark:text-zinc-100 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <header className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700 dark:bg-blue-500/10 dark:text-blue-200">
            Agentic unlocker
          </span>
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Find premium AI access routes without paying a cent
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              Describe what you want and this agent surfaces official mirrors, educational unlocks,
              community credit routes, and zero-cost loopholes to try premium AI models right now.
              All options avoid hidden paywalls and flag trustworthiness up front.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
              ✅ Verified + community sources
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
              🚀 Focus on free GPT-4 / Claude / Gemini tiers
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
              🧭 Filters for tags, setup effort, and trust level
            </span>
          </div>
        </header>

        <AgentForm />

        <section className="rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Strategy blueprint
              </p>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                How the agent finds legitimate premium access
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                We track official promotions, regional unlocks, referral loops, and credit refresh mechanics so you can responsibly explore premium AI experiences without surprise charges.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
              <li className="rounded-2xl border border-green-200 bg-green-50/60 px-4 py-3 dark:border-green-900 dark:bg-green-950/40">
                <strong className="text-green-700 dark:text-green-300">Verified unlocks:</strong>{" "}
                Official education programs, Slack/Teams connectors, and research partnerships delivering premium models for free.
              </li>
              <li className="rounded-2xl border border-blue-200 bg-blue-50/60 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/40">
                <strong className="text-blue-700 dark:text-blue-300">Credit refresh windows:</strong>{" "}
                Services that regenerate GPT-4 / Claude runs daily or weekly with no credit card required.
              </li>
              <li className="rounded-2xl border border-purple-200 bg-purple-50/60 px-4 py-3 dark:border-purple-900 dark:bg-purple-950/40">
                <strong className="text-purple-700 dark:text-purple-300">Community mirrors:</strong>{" "}
                Curated list of active mirrors with uptime monitoring and safety notes.
              </li>
            </ul>
            <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-800 shadow-sm dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <p className="text-xs font-semibold uppercase tracking-wide">
                Always stay safe
              </p>
              <p>Double-check availability in your region and avoid sharing payment details unless you fully trust the provider. The agent prioritizes official unlocks first.</p>
              <p className="text-xs text-amber-600 dark:text-amber-300">
                Tip: pair these routes with privacy tools (burner email, VPN) when exploring community mirrors.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
