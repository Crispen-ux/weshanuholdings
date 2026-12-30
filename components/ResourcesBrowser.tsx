"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type PostSummary = { slug: string; title: string; category: string; summary: string; ready: boolean; minutes: number };

function ArticleGrid({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {posts.map(p => (
        <Card key={p.slug} className="hover-lift group relative flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <Badge variant={p.ready ? "teal" : "outline"}>{p.category}</Badge>
              {p.ready
                ? <span className="inline-flex items-center gap-1 text-xs text-muted"><Clock3 className="size-3.5" /> {p.minutes} min read</span>
                : <span className="text-xs font-medium text-copper">Soon</span>}
            </div>
            <CardTitle className="mt-4 text-lg leading-snug">
              {p.ready
                ? <Link href={`/resources/${p.slug}`} className="before:absolute before:inset-0">{p.title}</Link>
                : p.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pb-4">
            <CardDescription>{p.summary}</CardDescription>
          </CardContent>
          {p.ready && (
            <CardFooter className="border-t border-line/70 pt-4">
              <span className="link-arrow">Read guide <ArrowUpRight className="size-4" /></span>
            </CardFooter>
          )}
        </Card>
      ))}
    </div>
  );
}

export default function ResourcesBrowser({ posts }: { posts: PostSummary[] }) {
  const categories = [...new Set(posts.map(p => p.category))];
  return (
    <Tabs defaultValue="All" className="w-full">
      <TabsList>
        <TabsTrigger value="All">All guides ({posts.filter(p => p.ready).length})</TabsTrigger>
        {categories.map(c => <TabsTrigger key={c} value={c}>{c}</TabsTrigger>)}
      </TabsList>
      <TabsContent value="All">
        <div className="space-y-12">
          {categories.map(c => (
            <section key={c}>
              <h2 className="mb-5 flex items-center gap-2 text-2xl font-semibold text-ink"><BookOpen className="size-5 text-teal" />{c}</h2>
              <ArticleGrid posts={posts.filter(p => p.category === c)} />
            </section>
          ))}
        </div>
      </TabsContent>
      {categories.map(c => (
        <TabsContent key={c} value={c}>
          <ArticleGrid posts={posts.filter(p => p.category === c)} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
