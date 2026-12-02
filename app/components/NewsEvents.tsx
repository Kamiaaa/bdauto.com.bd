"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type ItemType = "news" | "event";

export interface NewsEventItem {
  id: string;
  type: ItemType | string;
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
  items?: NewsEventItem[];
  title?: string;
  subtitle?: string;
}

const DEFAULT_ITEMS: NewsEventItem[] = [
  {
    id: "1",
    type: "news",
    title: "এ মাসেই উৎপাদনে যাচ্ছে দেশের প্রথম বৈদ্যুতিক গাড়ির কারখানা",
    slug: "https://dailynayadiganta.com/post/other/1074377",
    excerpt:
      "চট্টগ্রামের মিরসরাইয়ে অবস্থিত জাতীয় বিশেষ অর্থনৈতিক অঞ্চলে (এনএসইজেড) চলতি ডিসেম্বর মাসের শেষ দিকে বৈদ্যুতিক গাড়ি উৎপাদনে যাচ্ছে বাংলাদেশ অটো ইন্ডাস্ট্রিজ। কারখানার অবকাঠামো ও যন্ত্রপাতি স্থাপনসহ প্রায় সব প্রস্তুতি সম্পন্ন হয়েছে।",
    date: "Dec 01, 2026",
    readTime: "4 min read",
    image: "/img/news-01.webp",
  },
  {
    id: "2",
    type: "event",
    title: "Next-Gen Telecommunications & Cloud Infrastructure Summit 2026",
    slug: "telecom-cloud-summit-2026",
    excerpt:
      "Join industry leaders and interconnect experts to discuss the future of carrier billing, enterprise networks, and automated routing.",
    date: "Dec 18, 2026",
    time: "10:00 AM - 04:30 PM",
    location: "Gulshan-1, Dhaka",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "3",
    type: "news",
    title: "Optimizing Enterprise Interconnection & Switch Billing Protocols",
    slug: "optimizing-interconnection-switch-billing",
    excerpt:
      "Best practices for Call Detail Record (CDR) reconciliation, partner settlement transparency, and automated dispute resolution workflows.",
    date: "Nov 24, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "4",
    type: "event",
    title: "Workshop: Building Scalable Next.js & Microservices Architecture",
    slug: "workshop-nextjs-microservices",
    excerpt:
      "A hands-on technical session on modern App Router patterns, TypeScript type safety, and real-time backend API integration.",
    date: "Jan 12, 2027",
    time: "02:00 PM - 06:00 PM",
    location: "Uttara, Dhaka",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
  },
];

const TABS: { key: "all" | "news" | "event"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "news", label: "News" },
  { key: "event", label: "Events" },
];

function normalizeType(rawType: string): "news" | "event" | "other" {
  const cleaned = rawType.trim().toLowerCase();
  if (cleaned === "news" || cleaned === "article") return "news";
  if (cleaned === "event" || cleaned === "events") return "event";
  return "other";
}

function getItemHref(itemKind: "news" | "event", slug: string): {
  href: string;
  isExternal: boolean;
} {
  const trimmed = slug.trim();
  const isExternal = /^https?:\/\//i.test(trimmed);
  if (isExternal) {
    return { href: trimmed, isExternal: true };
  }
  const cleanSlug = trimmed.replace(/^\/+/, "");
  return { href: `/${itemKind}s/${cleanSlug}`, isExternal: false };
}

export default function NewsEvents({
  items = DEFAULT_ITEMS,
  title = "Latest News & Events",
  subtitle = "Stay updated with our latest announcements, tech releases, and upcoming industry events.",
}: NewsEventsProps) {
  const [activeTab, setActiveTab] = useState<"all" | "news" | "event">("all");

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return items;
    return items.filter((item) => normalizeType(item.type) === activeTab);
  }, [items, activeTab]);

  return (
    <section className="w-full bg-slate-950 py-16 text-slate-100 antialiased">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          <div
            role="tablist"
            aria-label="Filter by News or Events"
            className="inline-flex rounded-xl bg-slate-900 p-1 ring-1 ring-slate-800"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`cursor-pointer rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-800 p-12 text-center">
            <p className="text-slate-400">No items found for {activeTab}.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const itemKind = normalizeType(item.type) === "event" ? "event" : "news";
              const { href, isExternal } = getItemHref(itemKind, item.slug);

              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl bg-slate-900/70 ring-1 ring-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900 hover:ring-slate-700 hover:shadow-xl hover:shadow-cyan-950/20"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-800">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm ${
                          itemKind === "news"
                            ? "bg-blue-500 text-white"
                            : "bg-emerald-500 text-white"
                        }`}
                      >
                        {itemKind}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                        
                      </div>

                      <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-100 transition-colors group-hover:text-cyan-400">
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="absolute inset-0" aria-hidden="true" />
                            {item.title}
                          </a>
                        ) : (
                          <Link href={href}>
                            <span className="absolute inset-0" aria-hidden="true" />
                            {item.title}
                          </Link>
                        )}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}