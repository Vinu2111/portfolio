"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitPullRequest, ExternalLink, CheckCircle2, Clock, AlertCircle, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ContributionType = "all" | "merged" | "in-progress" | "bugs";

interface Contribution {
  repo: string;
  repoUrl: string;
  prUrl?: string;
  issueUrl?: string;
  status: string;
  category: "merged" | "in-progress" | "bugs";
  prNumber?: string;
  title?: string;
  comments?: number;
  description: React.ReactNode;
}

const contributions: Contribution[] = [
  // Merged
  {
    repo: "zalando/logbook",
    repoUrl: "https://github.com/zalando/logbook",
    status: "Merged (4 PRs)",
    category: "merged",
    description: (
      <div className="flex flex-col gap-2">
        <span>Four merged pull requests into Zalando&apos;s production HTTP logging engine:</span>
        <ul className="space-y-1.5 mt-1 list-none text-xs">
          <li>
            <a href="https://github.com/zalando/logbook/pull/2301" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-mono">→ #2301</a> — Status-aware log levels (<code className="text-gray-300">StatusCodeBasedSink</code> & <code className="text-gray-300">LevelBasedHttpLogWriter</code>)
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2326" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-mono">→ #2326</a> — Stops JSON formatter embedding non-JSON bodies as invalid JSON
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2327" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-mono">→ #2327</a> — <code className="text-gray-300">@ConditionalOnClass</code> guard fixing startup crash without spring-web
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2328" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-mono">→ #2328</a> — Fixes <code className="text-gray-300">CachingHttpResponse</code> dropping attributes on <code className="text-gray-300">withoutBody()</code>
          </li>
        </ul>
      </div>
    ),
  },
  {
    repo: "Adyen/adyen-java-api-library",
    repoUrl: "https://github.com/Adyen/adyen-java-api-library",
    prUrl: "https://github.com/Adyen/adyen-java-api-library/pull/1952",
    status: "Merged (shipped v42.0.0)",
    category: "merged",
    prNumber: "#1952",
    description: "Fixed unescaped regex dots in Service.createBaseURL — replaced replaceFirst() with String.replace() for literal URL matching. Shipped in production release v42.0.0.",
  },
  {
    repo: "PicnicSupermarket/error-prone-support",
    repoUrl: "https://github.com/PicnicSupermarket/error-prone-support",
    prUrl: "https://github.com/PicnicSupermarket/error-prone-support/pull/2275",
    status: "Merged",
    category: "merged",
    prNumber: "#2275",
    description: "Wrote a Refaster static analysis rule rewriting Optional.of(x).orElse(y) to requireNonNull(x). Iterated with Picnic core maintainers until all 78 tests passed.",
  },

  // In Progress
  {
    repo: "line/armeria",
    repoUrl: "https://github.com/line/armeria",
    prUrl: "https://github.com/line/armeria/pull/7120",
    status: "Under Review (35 comments)",
    category: "in-progress",
    prNumber: "#7120",
    comments: 35,
    description: "Takes TLS 1.3 into account when validating HTTP/2 cipher suites (fixes #7112). Wraps SslContext in Http2CipherValidatingSslContext when ALPN is configured.",
  },
  {
    repo: "line/armeria",
    repoUrl: "https://github.com/line/armeria",
    prUrl: "https://github.com/line/armeria/pull/7126",
    status: "Open (4 comments)",
    category: "in-progress",
    prNumber: "#7126",
    comments: 4,
    description: "Fixes HTTP/2 stream reset with INTERNAL_ERROR instead of 500 when a service in a serviceWorkerGroup throws (fixes #7061).",
  },
  {
    repo: "PicnicSupermarket/error-prone-support",
    repoUrl: "https://github.com/PicnicSupermarket/error-prone-support",
    prUrl: "https://github.com/PicnicSupermarket/error-prone-support/pull/2291",
    status: "Under Review (42 comments)",
    category: "in-progress",
    prNumber: "#2291",
    comments: 42,
    description: "Relaxes Guava requirement in CollectorMutability and suggests JDK-native unmodifiable collectors (toUnmodifiableList, toUnmodifiableSet, toUnmodifiableMap).",
  },
  {
    repo: "zalando/logbook",
    repoUrl: "https://github.com/zalando/logbook",
    prUrl: "https://github.com/zalando/logbook/pull/2442",
    status: "Under Review (14 comments)",
    category: "in-progress",
    prNumber: "#2442",
    comments: 14,
    description: "Bounds in-memory request and response body buffering in servlet integrations, preventing remote memory exhaustion and DoS attacks (fixes #2441).",
  },
  {
    repo: "zalando/logbook",
    repoUrl: "https://github.com/zalando/logbook",
    prUrl: "https://github.com/zalando/logbook/pull/2386",
    status: "In Progress",
    category: "in-progress",
    prNumber: "#2386",
    description: "Creating a dedicated logbook-jdkhttpclient module for java.net.http.HttpClient. Synchronous send() complete, sendAsync() in progress.",
  },
  {
    repo: "openrewrite/rewrite-testing-frameworks",
    repoUrl: "https://github.com/openrewrite/rewrite-testing-frameworks",
    prUrl: "https://github.com/openrewrite/rewrite-testing-frameworks/pull/1183",
    status: "Awaiting Review",
    category: "in-progress",
    prNumber: "#1183",
    description: "Implemented AddMissingTestAnnotation OpenRewrite recipe for #772 to flag or automatically add missing @Test annotations in test classes.",
  },
  {
    repo: "kestra-io/kestra",
    repoUrl: "https://github.com/kestra-io/kestra",
    prUrl: "https://github.com/kestra-io/kestra/pull/19219",
    status: "Awaiting Review (5 comments)",
    category: "in-progress",
    prNumber: "#19219",
    comments: 5,
    description: "Preserves title and description documentation attributes on the retry type discriminator field in Kestra's core schema.",
  },

  // Bugs Found & Reported
  {
    repo: "PicnicSupermarket/error-prone-support",
    repoUrl: "https://github.com/PicnicSupermarket/error-prone-support",
    issueUrl: "https://github.com/PicnicSupermarket/error-prone-support/issues/2336",
    status: "Bug Confirmed & Open",
    category: "bugs",
    prNumber: "Issue #2336",
    description: "FormatStringConcatenation copies literal % and {} fragments unescaped into rewritten format strings, causing runtime IllegalFormatConversionException for AssertJ targets. Reproduced with compiled-checker tests and direct JVM execution.",
  },
];

export function OpenSource() {
  const [filter, setFilter] = useState<ContributionType>("all");

  const filteredItems = contributions.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <section id="opensource" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">
              <span className="text-accent">01.</span> Open Source
            </h2>
            <div className="h-px bg-white/10 flex-grow max-w-xs" />
          </div>

          <p className="text-gray-400 mb-8 max-w-3xl text-lg leading-relaxed">
            Contributing to large-scale, enterprise-grade Java libraries. I reproduce the problem, verify test suites, and deliver clean, battle-tested changes.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-12">
            {[
              { id: "all", label: `All (${contributions.length})` },
              { id: "merged", label: "Merged (6)" },
              { id: "in-progress", label: "In Progress (6)" },
              { id: "bugs", label: "Bugs Found (1)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as ContributionType)}
                className={cn(
                  "px-4 py-2 rounded-lg font-mono text-xs transition-all border",
                  filter === tab.id
                    ? "bg-accent/15 text-accent border-accent/40 shadow-sm shadow-accent/10"
                    : "bg-card border-white/5 text-gray-400 hover:text-white hover:border-white/20"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={`${item.repo}-${item.prNumber || index}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-white/5 rounded-xl p-6 hover:-translate-y-1.5 transition-all duration-300 hover:border-accent/50 group relative overflow-hidden flex flex-col"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex justify-between items-start mb-5 relative z-10">
                  <div className="p-2.5 bg-accent/10 rounded-lg text-accent">
                    {item.category === "bugs" ? (
                      <AlertCircle className="w-5 h-5 text-amber-400" />
                    ) : (
                      <GitPullRequest className="w-5 h-5" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border",
                      item.category === "merged"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : item.category === "bugs"
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    )}
                  >
                    {item.category === "merged" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : item.category === "bugs" ? (
                      <AlertCircle className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    {item.status}
                  </div>
                </div>

                <div className="relative z-10 flex-1 flex flex-col">
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-lg font-bold text-gray-200 hover:text-accent transition-colors mb-3 group/link font-mono"
                  >
                    {item.repo}
                    <ExternalLink className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                  </a>

                  <div className="text-gray-400 text-sm leading-relaxed flex-1">
                    {item.description}
                  </div>

                  {(item.prUrl || item.issueUrl) && (
                    <a
                      href={item.prUrl || item.issueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-5 pt-4 border-t border-white/5 text-accent font-mono text-xs hover:gap-2.5 transition-all group/pr"
                    >
                      {item.prUrl ? `View PR ${item.prNumber || ""}` : `View Issue ${item.prNumber || ""}`}
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/pr:translate-x-0.5 group-hover/pr:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
