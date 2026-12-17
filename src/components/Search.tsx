"use client";

import { ArrowUpRight, CornerDownLeft, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { search } from "@/data/search";

/** Search button with a dialog. Also opens with "/", Ctrl+K or Cmd+K. */
export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = search(query);
  const groups = [...new Set(results.map((r) => r.group))];

  const open = () => {
    if (dialog.current?.open) return;
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, [contenteditable]");
      const shortcut = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
      if (shortcut || (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const option = (i: number) =>
    list.current?.querySelector<HTMLAnchorElement>(`[data-index="${i}"]`);
  const move = (i: number) => {
    if (!results.length) return;
    const next = (i + results.length) % results.length;
    setActive(next);
    option(next)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="/ Control+K Meta+K"
        className="flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-full text-sm transition-colors hover:bg-ink/10 lg:h-9 lg:border lg:border-rule lg:bg-soft lg:pr-2 lg:pl-3"
      >
        <SearchIcon aria-hidden className="size-5 lg:size-4" />
        <span className="max-lg:hidden">Search</span>
        <kbd className="rounded border border-rule px-1.5 font-sans text-xs text-muted max-lg:hidden">
          /
        </kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Search this site"
        // A click on the dialog itself, not its content, is a click on the backdrop.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="search m-auto mt-[max(1rem,12vh)] w-[min(40rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-rule bg-paper p-0 text-left text-ink shadow-2xl"
      >
        <div className="flex max-h-[min(34rem,76dvh)] flex-col">
          <div className="flex items-center gap-3 border-b border-rule pr-2 pl-4 sm:pl-5">
            <SearchIcon aria-hidden className="size-5 shrink-0 text-muted" />
            <input
              autoFocus
              role="combobox"
              aria-label="Search projects, skills and experience"
              aria-expanded={results.length > 0}
              aria-controls={`${id}list`}
              aria-activedescendant={results.length ? `${id}${active}` : undefined}
              aria-autocomplete="list"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="go"
              placeholder="Search projects, skills…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
                list.current?.scrollTo({ top: 0, behavior: "instant" });
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "ArrowDown") move(active + 1);
                else if (e.key === "ArrowUp") move(active - 1);
                else if (e.key === "Enter") option(active)?.click();
                else return;
                e.preventDefault();
              }}
              className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted sm:text-lg"
            />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close search"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-ink/10 hover:text-ink"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div
            ref={list}
            id={`${id}list`}
            role="listbox"
            aria-label="Results"
            className="overflow-y-auto overscroll-contain p-2"
          >
            {groups.map((group) => (
              <div key={group} role="group" aria-label={group}>
                <p aria-hidden className="px-3 pt-3 pb-1 text-[0.8125rem] font-semibold text-muted">
                  {group}
                </p>
                {results.map((r, i) => {
                  if (r.group !== group) return null;
                  const leaves = !r.href.startsWith("#");
                  const Hint = leaves ? ArrowUpRight : CornerDownLeft;
                  return (
                    <a
                      key={r.title}
                      id={`${id}${i}`}
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      tabIndex={-1}
                      href={r.href}
                      target={leaves ? "_blank" : undefined}
                      rel={leaves ? "noreferrer" : undefined}
                      onPointerMove={() => setActive(i)}
                      onClick={() => dialog.current?.close()}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                        i === active ? "bg-link/20" : ""
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block leading-snug font-semibold">{r.title}</span>
                        <span className="block truncate text-sm text-muted">{r.text}</span>
                      </span>
                      <Hint
                        aria-hidden
                        className={`size-4 shrink-0 ${i === active ? "" : "invisible"}`}
                      />
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
          <p role="status" className={results.length ? "sr-only" : "px-6 pt-4 pb-10 text-center"}>
            {results.length
              ? `${results.length} results`
              : `Nothing found for “${query.trim()}”. Try a skill such as Python, or a project name.`}
          </p>
        </div>
      </dialog>
    </>
  );
}
