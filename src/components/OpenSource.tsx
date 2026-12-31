"use client";

import { motion } from "framer-motion";
import { GitPullRequest, ExternalLink, CheckCircle2 } from "lucide-react";

interface MergedPr {
  number: string;
  url: string;
  summary: string;
}

interface ProjectContributions {
  name: string;
  repo: string;
  repoUrl: string;
  prs: MergedPr[];
}

// Source of truth: 14 landed PRs across 7 projects
const mergedProjects: ProjectContributions[] = [
  {
    name: "Zalando Logbook",
    repo: "zalando/logbook",
    repoUrl: "https://github.com/zalando/logbook",
    prs: [
      {
        number: "#2442",
        url: "https://github.com/zalando/logbook/pull/2442",
        summary: "Bounds in-memory request and response buffering in servlet integrations.",
      },
      {
        number: "#2301",
        url: "https://github.com/zalando/logbook/pull/2301",
        summary: "Status-code-aware HTTP logging (2xx/3xx at TRACE, 4xx at WARN, 5xx at ERROR).",
      },
      {
        number: "#2326",
        url: "https://github.com/zalando/logbook/pull/2326",
        summary: "Stops the JSON formatter embedding non-JSON bodies as invalid JSON.",
      },
      {
        number: "#2327",
        url: "https://github.com/zalando/logbook/pull/2327",
        summary: "Fixes a startup crash when spring-web is missing (@ConditionalOnClass).",
      },
      {
        number: "#2328",
        url: "https://github.com/zalando/logbook/pull/2328",
        summary: "Fixes CachingHttpResponse dropping attributes on withoutBody().",
      },
    ],
  },
  {
    name: "Picnic Error Prone Support",
    repo: "PicnicSupermarket/error-prone-support",
    repoUrl: "https://github.com/PicnicSupermarket/error-prone-support",
    prs: [
      {
        number: "#2533",
        url: "https://github.com/PicnicSupermarket/error-prone-support/pull/2533",
        summary: "Fixes LexicographicalAnnotationListing crash on JDK 27 by skipping compiler-mandated declarations.",
      },
      {
        number: "#2291",
        url: "https://github.com/PicnicSupermarket/error-prone-support/pull/2291",
        summary: "CollectorMutability now suggests JDK unmodifiable collectors.",
      },
      {
        number: "#2275",
        url: "https://github.com/PicnicSupermarket/error-prone-support/pull/2275",
        summary: "Adds a rule for the Optional.of(x).orElse(y) pattern.",
      },
    ],
  },
  {
    name: "LINE Armeria",
    repo: "line/armeria",
    repoUrl: "https://github.com/line/armeria",
    prs: [
      {
        number: "#7126",
        url: "https://github.com/line/armeria/pull/7126",
        summary: "HTTP/2 error handling, so clients get a proper response instead of a stream reset when a service throws.",
      },
      {
        number: "#7120",
        url: "https://github.com/line/armeria/pull/7120",
        summary: "Fixes HTTP/2 cipher validation for TLS 1.3-only setups.",
      },
    ],
  },
  {
    name: "Adyen Java API Library",
    repo: "adyen/adyen-java-api-library",
    repoUrl: "https://github.com/adyen/adyen-java-api-library",
    prs: [
      {
        number: "#1952",
        url: "https://github.com/adyen/adyen-java-api-library/pull/1952",
        summary: "Fixed an unescaped regex dot in the URL builder, shipped in SDK v42.0.0.",
      },
    ],
  },
  {
    name: "Hazelcast",
    repo: "hazelcast/hazelcast",
    repoUrl: "https://github.com/hazelcast/hazelcast",
    prs: [
      {
        number: "#26654",
        url: "https://github.com/hazelcast/hazelcast/pull/26654",
        summary: "Fixes QueryCache recovery and recreation after event loss (landed in master as f1bb2f3).",
      },
    ],
  },
  {
    name: "Apache NullAway",
    repo: "apache/nullaway",
    repoUrl: "https://github.com/apache/nullaway",
    prs: [
      {
        number: "#1546",
        url: "https://github.com/apache/nullaway/pull/1546",
        summary: "Reports an error when @Initializer is used on a constructor.",
      },
    ],
  },
  {
    name: "AxonIQ Axon Framework",
    repo: "AxonIQ/AxonFramework",
    repoUrl: "https://github.com/AxonIQ/AxonFramework",
    prs: [
      {
        number: "#5405",
        url: "https://github.com/AxonIQ/AxonFramework/pull/5405",
        summary: "Allows registering ConfigurationEnhancer instances by name while preserving backward compatibility.",
      },
    ],
  },
];

export function OpenSource() {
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

          <p className="text-gray-400 mb-12 max-w-3xl text-lg leading-relaxed">
            14 landed PRs across 7 projects: Zalando Logbook, Picnic Error Prone Support, LINE Armeria, Adyen Java API Library, Hazelcast, Apache NullAway, and AxonIQ Axon Framework.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mergedProjects.map((project, index) => (
            <motion.div
              key={project.repo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-card border border-white/5 rounded-xl p-6 hover:border-accent/50 transition-all duration-300 group relative overflow-hidden flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="flex flex-wrap justify-between items-start gap-3 mb-4 relative z-10">
                <div className="p-2.5 bg-accent/10 rounded-lg text-accent">
                  <GitPullRequest className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  {project.prs.length} Merged {project.prs.length === 1 ? "PR" : "PRs"}
                </div>
              </div>

              <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-1">{project.name}</h3>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors mb-5 group/link font-mono break-all"
                >
                  {project.repo}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover/link:opacity-100 transition-opacity" />
                </a>

                <ul className="space-y-3 text-sm text-gray-400 leading-relaxed">
                  {project.prs.map((pr) => (
                    <li key={pr.number} className="flex items-start gap-2.5">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline font-mono shrink-0"
                      >
                        {pr.number}
                      </a>
                      <span>{pr.summary}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
