"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, GitBranch, Star, AlertCircle } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { personalInfo } from "@/data/resumeData";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

const CACHE_KEY = "ak_github_repos_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

export function GitHubActivity() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadRepos = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { ts: number; data: GitHubRepo[] };
          if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data)) {
            if (active) {
              setRepos(cached.data);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        const res = await fetch(
          "https://api.github.com/users/aneeshkashyap/repos?sort=updated&per_page=6",
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) {
          throw new Error(`GitHub API returned HTTP ${res.status}`);
        }
        const data = (await res.json()) as GitHubRepo[];
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from GitHub API");
        }
        if (active) {
          setRepos(data);
          setErrorMsg(null);
        }
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
        } catch {
          // Ignore storage quota issues
        }
      } catch (err) {
        if (active) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : "Could not load public GitHub repositories right now."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
            <GitBranch size={12} />
            <span>Public GitHub Repositories</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-[var(--text-0)]">
            Live Open-Source Activity
          </h3>
        </div>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] font-mono text-xs text-[var(--text-1)] hover:text-[var(--accent)] transition-colors"
        >
          <span>github.com/aneeshkashyap</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-2xl border border-[var(--border)] bg-[var(--bg-1)] animate-pulse"
            />
          ))}
        </div>
      ) : errorMsg ? (
        <GlowCard>
          <div className="p-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[var(--text-1)]">
            <span className="inline-flex items-center gap-2">
              <AlertCircle size={14} className="text-[var(--accent)] shrink-0" />
              <span>{errorMsg}</span>
            </span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              Visit GitHub directly
              <ExternalLink size={11} />
            </a>
          </div>
        </GlowCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group block h-full"
            >
              <GlowCard className="h-full transition-transform duration-150 group-hover:-translate-y-0.5">
                <div className="p-4 h-full flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--text-0)] group-hover:text-[var(--accent)] transition-colors break-all">
                        {repo.name}
                      </span>
                      <ExternalLink
                        size={12}
                        className="text-[var(--text-2)] group-hover:text-[var(--accent)] shrink-0 mt-0.5"
                      />
                    </div>
                    <p className="text-xs text-[var(--text-1)] line-clamp-2 leading-relaxed">
                      {repo.description || "Public repository on GitHub."}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
                    <span className="text-[var(--accent)]">
                      {repo.language || "Repository"}
                    </span>
                    <span className="inline-flex items-center gap-3 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star size={10} />
                        {repo.stargazers_count}
                      </span>
                      <span>
                        {new Date(repo.updated_at).toLocaleDateString("en-IN", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </span>
                  </div>
                </div>
              </GlowCard>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
