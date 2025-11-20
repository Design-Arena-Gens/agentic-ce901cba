"use client";

import { useMemo, useState } from "react";
import { categories, tagCloud, type Tool } from "@/data/tools";
import { rankTools, type AgentFilters } from "@/lib/scoring";
import { ToolCard } from "@/components/ToolCard";

const defaultFilters: AgentFilters = {
  query: "",
  selectedCategories: [],
  mustHaveTags: [],
  setupPreference: "any",
  verification: "any",
};

const setupOptions: Array<{ label: string; value: AgentFilters["setupPreference"] }> = [
  { label: "Any setup speed", value: "any" },
  { label: "Instant (no sign-up)", value: "instant" },
  { label: "Quick (<5 min)", value: "short" },
  { label: "Deeper setup ok", value: "moderate" },
];

const verificationOptions: Array<{
  label: string;
  value: AgentFilters["verification"];
}> = [
  { label: "All sources", value: "any" },
  { label: "Verified only", value: "verified" },
];

const suggestionPrompts = [
  "Need GPT-4 level coding help without paying",
  "Looking for AI that can summarize academic papers",
  "Want a Claude-class assistant available in Slack",
  "Find premium AI image generator that is currently free",
];

type AgentFormState = {
  filters: AgentFilters;
  results: Tool[];
  suggested: Tool[];
};

export const AgentForm = () => {
  const [state, setState] = useState<AgentFormState>(() => {
    const initialResults = rankTools(defaultFilters);
    return { filters: defaultFilters, results: initialResults, suggested: initialResults.slice(0, 3) };
  });

  const handleUpdate = (updater: (prev: AgentFormState) => AgentFormState) => {
    setState((prev) => {
      const next = updater(prev);
      const ranked = rankTools(next.filters);
      return {
        ...next,
        results: ranked,
        suggested: ranked.slice(0, 3),
      };
    });
  };

  const toggleCategory = (category: string) => {
    handleUpdate((prev) => {
      const exists = prev.filters.selectedCategories.includes(category);
      return {
        ...prev,
        filters: {
          ...prev.filters,
          selectedCategories: exists
            ? prev.filters.selectedCategories.filter((c) => c !== category)
            : [...prev.filters.selectedCategories, category],
        },
      };
    });
  };

  const toggleTag = (tag: string) => {
    handleUpdate((prev) => {
      const exists = prev.filters.mustHaveTags.includes(tag);
      return {
        ...prev,
        filters: {
          ...prev.filters,
          mustHaveTags: exists
            ? prev.filters.mustHaveTags.filter((t) => t !== tag)
            : [...prev.filters.mustHaveTags, tag],
        },
      };
    });
  };

  const popularTags = useMemo(() => tagCloud.slice(0, 12), []);

  return (
    <section className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="space-y-4">
            <label htmlFor="query" className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Describe what you are trying to unlock
            </label>
            <textarea
              id="query"
              className="min-h-[120px] w-full resize-y rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base leading-relaxed text-zinc-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:ring-sky-500/30"
              placeholder="e.g. A GPT-4 level assistant for system design interviews with free daily usage"
              value={state.filters.query}
              onChange={(event) =>
                handleUpdate((prev) => ({
                  ...prev,
                  filters: { ...prev.filters, query: event.target.value },
                }))
              }
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Focus areas
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = state.filters.selectedCategories.includes(category);
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => toggleCategory(category)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        active
                          ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                          : "border-zinc-300 bg-white text-zinc-700 hover:border-blue-400 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-sky-500 dark:hover:text-sky-400"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Must-have tags
              </span>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => {
                  const active = state.filters.mustHaveTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        active
                          ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                          : "border-zinc-300 bg-white text-zinc-700 hover:border-emerald-400 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Setup comfort level
              </span>
              <div className="flex flex-col gap-2">
                {setupOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition ${
                      state.filters.setupPreference === option.value
                        ? "border-purple-500 bg-purple-50 text-purple-700 shadow-sm dark:border-purple-500 dark:bg-purple-500/10 dark:text-purple-200"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-purple-400 hover:text-purple-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-purple-400 dark:hover:text-purple-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="setup"
                      className="h-4 w-4 accent-purple-500"
                      checked={state.filters.setupPreference === option.value}
                      onChange={() =>
                        handleUpdate((prev) => ({
                          ...prev,
                          filters: { ...prev.filters, setupPreference: option.value },
                        }))
                      }
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Source trust level
              </span>
              <div className="flex flex-col gap-2">
                {verificationOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition ${
                      state.filters.verification === option.value
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-200"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="verification"
                      className="h-4 w-4 accent-indigo-500"
                      checked={state.filters.verification === option.value}
                      onChange={() =>
                        handleUpdate((prev) => ({
                          ...prev,
                          filters: { ...prev.filters, verification: option.value },
                        }))
                      }
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Jumpstart ideas
            </span>
            <div className="flex flex-wrap gap-3">
              {suggestionPrompts.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() =>
                    handleUpdate((prev) => ({
                      ...prev,
                      filters: { ...prev.filters, query: prompt },
                    }))
                  }
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-left text-sm text-zinc-700 shadow-sm transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-sky-500 dark:hover:bg-sky-500/10"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 shadow-sm dark:border-cyan-900 dark:from-cyan-950 dark:via-zinc-950 dark:to-indigo-950">
          <div className="space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-200">
              Agent picks
            </span>
            <ul className="space-y-4">
              {state.suggested.map((tool) => (
                <li key={tool.id} className="rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-white/60 backdrop-blur dark:bg-zinc-900/80 dark:ring-white/10">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-200">
                    {tool.name}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{tool.headline}</p>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                  >
                    Launch →
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-blue-200 bg-white/70 p-4 text-xs leading-relaxed text-blue-900 shadow-sm dark:border-white/10 dark:bg-zinc-900/70 dark:text-blue-100">
            <p className="font-semibold uppercase tracking-wide text-[10px] text-blue-600 dark:text-blue-300">
              Discovery protocol
            </p>
            <ul className="mt-2 space-y-1">
              <li>• Prioritize trusted channels (official mirrors, education unlocks)</li>
              <li>• Verify no upfront payment or card needed</li>
              <li>• Surface current workarounds (daily keys, regional access)</li>
              <li>• Highlight setup friction so you can plan ahead</li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Top matches
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {state.results.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
};
