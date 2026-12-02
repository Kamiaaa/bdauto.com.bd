"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

export interface Item {
  id: string;
  type: "news" | "event";
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  image: string;
  location?: string;
  time?: string;
  readTime?: string;
}

interface NewsEventsProps {
  items?: Item[];
  title?: string;
  subtitle?: string;
}

const DEFAULT_ITEMS: Item[] = [
  {
    id: "1",
    type: "news",
    title: "Purple Telecom Expands High-Speed Fiber Backbone Across Dhaka",
    slug: "purple-telecom-expands-fiber-dhaka",
    excerpt: "New infrastructure rollout improves network redundancy, bandwidth availability, and ultra-low latency connection options across commercial hubs.",
    date: "Dec 01, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "2",
    type: "event",
    title: "Next-Gen Telecommunications & Cloud Infrastructure Summit 2026",
    slug: "telecom-cloud-summit-2026",
    excerpt: "Join industry leaders and interconnect experts to discuss the future of carrier billing, enterprise networks, and automated routing.",
    date: "Dec 18, 2026",
    time: "10:00 AM - 04:30 PM",
    location: "Gulshan-1, Dhaka",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "3",
    type: "news",
    title: "Optimizing Enterprise Interconnection & Switch Billing Protocols",
    slug: "optimizing-interconnection-switch-billing",
    excerpt: "Best practices for Call Detail Record (CDR) reconciliation, partner settlement transparency, and automated dispute resolution workflows.",
    date: "Nov 24, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "4",
    type: "event",
    title: "Workshop: Building Scalable Next.js & Microservices Architecture",
    slug: "workshop-nextjs-microservices",
    excerpt: "A hands-on technical session on modern App Router patterns, TypeScript type safety, and real-time backend API integration.",
    date: "Jan 12, 2027",
    time: "02:00 PM - 06:00 PM",
    location: "Uttara, Dhaka",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function NewsEvents({
  items = DEFAULT_ITEMS,
  title = "Latest News & Events",
  subtitle = "Stay updated with our latest announcements, tech releases, and upcoming industry events.",
}: NewsEventsProps) {
  const [activeTab, setActiveTab] = useState<"all" | "news" | "event">("all");

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return items;
    return items.filter((item) => item.type === activeTab);
  }, [items, activeTab]);

  return (
    <section className="w-full bg-slate-950 py-16 text-slate-100 antialiased">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400 ring-1 ring-inset ring-cyan-500/20">
              Updates & Insights
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-400">
              {subtitle}
            </p>
          </div>

          {/* Only 3 Tabs: All, News, Events */}
          <div className="inline-flex rounded-xl bg-slate-900 p-1 ring-1 ring-slate-800">
            {(["all", "news", "event"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200 capitalize ${
                  activeTab === tab
                    ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab === "all" ? "All" : tab === "news" ? "News" : "Events"}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-800 p-12 text-center">
            <p className="text-slate-400">No items available for this filter.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-slate-900/70 ring-1 ring-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900 hover:ring-slate-700 hover:shadow-xl hover:shadow-cyan-950/20"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-800">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute left-4 top-4">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm ${
                        item.type === "news"
                          ? "bg-blue-500 text-white"
                          : "bg-emerald-500 text-white"
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <svg
                          className="h-4 w-4 text-slate-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {item.date}
                      </span>
                      {item.readTime && <span>• {item.readTime}</span>}
                      {item.time && <span>• {item.time}</span>}
                    </div>

                    <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-100 transition-colors group-hover:text-cyan-400">
                      <Link href={`/${item.type}s/${item.slug}`}>
                        <span className="absolute inset-0" aria-hidden="true" />
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4 flex items-center justify-between">
                    {item.location ? (
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <svg
                          className="h-3.5 w-3.5 text-cyan-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {item.location}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-cyan-400 group-hover:underline">
                        Read Article &rarr;
                      </span>
                    )}

                    {item.type === "event" && (
                      <span className="text-xs font-medium text-cyan-400 group-hover:underline">
                        Register Now &rarr;
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}