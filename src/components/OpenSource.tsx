"use client";

import { motion } from "framer-motion";
import { GitPullRequest, ExternalLink, CheckCircle2, Clock, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const contributions = [
  {
    repo: "PicnicSupermarket/error-prone-support",
    repoUrl: "https://github.com/PicnicSupermarket/error-prone-support",
    prUrl: "https://github.com/PicnicSupermarket/error-prone-support/pull/2275",
    status: "Merged",
    description: "Wrote a Refaster rule rewriting Optional.of(x).orElse(y) to requireNonNull(x). Iterated with core maintainers Rickie and Stephan202 on suppression handling and Javadoc linkage until all 78 tests passed.",
  },
  {
    repo: "uber/NullAway",
    repoUrl: "https://github.com/uber/NullAway",
    prUrl: "https://github.com/uber/NullAway/pull/1546",
    status: "Merged",
    description: "Implemented error reporting when @Initializer annotation is incorrectly used on a constructor. Reviewed and merged by core maintainer Manu Sridharan.",
  },
  {
    repo: "zalando/logbook",
    repoUrl: "https://github.com/zalando/logbook",
    status: "Merged (4 PRs)",
    description: (
      <div className="flex flex-col gap-2">
        <span>Four merged PRs into Zalando&apos;s production HTTP logging library:</span>
        <ul className="space-y-1.5 mt-1 list-none">
          <li>
            <a href="https://github.com/zalando/logbook/pull/2301" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ PR #2301</a> — Implemented StatusCodeBasedSink and LevelBasedHttpLogWriter for HTTP status-code-aware log levels (2xx→TRACE, 4xx→WARN, 5xx→ERROR)
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2327" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ PR #2327</a> — Added ConditionalOnClass autoconfiguration guard for LogbookClientHttpRequestInterceptor
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2326" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ PR #2326</a> — Fixed JSON formatter incorrectly processing non-JSON response bodies
          </li>
          <li>
            <a href="https://github.com/zalando/logbook/pull/2328" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ PR #2328</a> — Fixed CachingHttpResponse dropping request attributes on cache hit
          </li>
        </ul>
        <span className="mt-1">All merged by Zalando core maintainers kasmarian and lukasniemeier-zalando in 2026.</span>
      </div>
    ),
  },
  {
    repo: "adyen/adyen-java-api-library",
    repoUrl: "https://github.com/Adyen/adyen-java-api-library",
    prUrl: "https://github.com/Adyen/adyen-java-api-library/pull/1952",
    status: "Merged",
    description: "Fixed unescaped regex dots in Service.createBaseURL — replaced replaceFirst() with String.replace() for literal URL matching.",
  },
  {
    repo: "debezium/debezium",
    repoUrl: "https://github.com/debezium/debezium",
    prUrl: "https://github.com/debezium/debezium/pull/7462",
    status: "Under Review",
    description: "Fix PostgreSQL connector slow startup with many custom types (DBZ-1683). Overall LGTM from core maintainer vjuranek.",
  },
  {
    repo: "SigNoz/examples",
    repoUrl: "https://github.com/SigNoz/examples",
    prUrl: "https://github.com/SigNoz/examples/pull/63",
    status: "Under Review",
    description: "Added two Spring Boot microservices with OpenTelemetry Java Agent auto-instrumentation. Distributed traces verified in SigNoz dashboard.",
  },
];

export function OpenSource() {
  return (
    <section id="opensource" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">
              <span className="text-accent">01.</span> Open Source
            </h2>
            <div className="h-px bg-white/10 flex-grow max-w-xs" />
          </div>
          
          <p className="text-gray-400 mb-12 max-w-2xl text-lg">
            Contributing to large-scale, enterprise-grade open source projects is what I do best. Here are some of my most impactful contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contributions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-xl p-6 hover:-translate-y-2 transition-all duration-300 hover:border-accent/50 group relative overflow-hidden flex flex-col"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <GitPullRequest className="w-6 h-6" />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border",
                    item.status.startsWith("Merged")
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  )}
                >
                  {item.status.startsWith("Merged") ? (
                    <CheckCircle2 className="w-3 h-3" />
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
                  className="inline-flex items-center gap-2 text-xl font-bold text-gray-200 hover:text-accent transition-colors mb-4 group/link"
                >
                  {item.repo}
                  <ExternalLink className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                </a>
                <div className="text-gray-400 text-sm leading-relaxed flex-1">
                  {item.description}
                </div>
                {item.prUrl && (
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-5 pt-4 border-t border-white/5 text-accent font-mono text-sm hover:gap-3 transition-all group/pr"
                  >
                    View PR
                    <ArrowUpRight className="w-4 h-4 group-hover/pr:translate-x-0.5 group-hover/pr:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
