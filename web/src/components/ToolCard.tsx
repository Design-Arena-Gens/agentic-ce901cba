import type { Tool } from "@/data/tools";

const setupCopy: Record<Tool["setupTime"], string> = {
  instant: "Instant access",
  short: "Setup < 5 min",
  moderate: "Setup 5–15 min",
};

const badgeColor: Record<Tool["verification"], string> = {
  verified:
    "text-emerald-700 bg-emerald-100 border border-emerald-200 dark:text-emerald-200 dark:bg-emerald-900/40 dark:border-emerald-800",
  community:
    "text-amber-700 bg-amber-100 border border-amber-200 dark:text-amber-200 dark:bg-amber-900/40 dark:border-amber-800",
};

export const ToolCard = ({ tool }: { tool: Tool }) => {
  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <header>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {tool.name}
            </h3>
            <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {tool.category}
            </p>
          </div>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${badgeColor[tool.verification]}`}>
            {tool.verification === "verified" ? "Trusted source" : "Community-sourced"}
          </span>
        </div>
        <p className="mt-3 text-sm font-medium text-blue-700 dark:text-blue-200">
          {tool.headline}
        </p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          {tool.description}
        </p>
      </header>

      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Unlock premium features
          </p>
          <ul className="mt-1 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
            {tool.freeAccess.map((access) => (
              <li key={access.summary}>
                <span className="font-medium text-emerald-600 dark:text-emerald-300">
                  {access.summary}
                </span>{" "}
                — {access.howToUnlock}
                {access.notes ? (
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {" "}
                    ({access.notes})
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Premium highlights
          </p>
          <ul className="mt-1 grid grid-cols-1 gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {tool.premiumFeatures.map((feature) => (
              <li
                key={feature}
                className="rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="flex items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-700 dark:bg-zinc-900">
            {setupCopy[tool.setupTime]}
          </span>
          {tool.bestFor.map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-blue-700 dark:border-blue-900 dark:bg-blue-900/30 dark:text-blue-200"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-col items-end gap-2 text-sm">
          <a
            href={tool.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-blue-500 dark:bg-sky-500 dark:hover:bg-sky-400"
          >
            Open tool →
          </a>
          {tool.alternativeLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-zinc-500 underline-offset-2 hover:text-blue-600 hover:underline dark:text-zinc-400 dark:hover:text-sky-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
};
