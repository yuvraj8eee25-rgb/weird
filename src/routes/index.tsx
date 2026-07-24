import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { QuizSection } from "@/components/quiz-section";
import { HotTopics } from "@/components/hot-topics";
import { RefereeArena } from "@/components/referee-arena";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veritas — Train your debate mind, live-judged by AI" },
      {
        name: "description",
        content:
          "Veritas is a debate gym: spot fallacies, steelman opponents, and fight 1v1 rounds scored live by an AI referee. Real-world hot topics from GNews.",
      },
      { property: "og:title", content: "Veritas — AI-refereed debate arena" },
      {
        property: "og:description",
        content:
          "Spot fallacies, steelman opponents, and win 1v1 debates scored live by an AI referee.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Veritas — AI-refereed debate arena",
      },
      {
        name: "twitter:description",
        content:
          "Spot fallacies, steelman opponents, and win 1v1 debates scored live by an AI referee.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <QuizSection />
        <HotTopics />
        <RefereeArena />
      </main>
      <SiteFooter />
    </div>
  );
}
