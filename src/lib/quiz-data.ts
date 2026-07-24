export type FallacyQuestion = {
  id: string;
  statement: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const fallacyQuestions: FallacyQuestion[] = [
  {
    id: "f1",
    statement:
      "You can't trust her climate research — she flies on private jets constantly.",
    options: ["Straw Man", "Ad Hominem", "False Dilemma", "Appeal to Authority"],
    answer: 1,
    explanation:
      "Attacks the person's character (private jets) instead of engaging with her research.",
  },
  {
    id: "f2",
    statement:
      "Either we ban all social media for teens, or we accept a generation of anxious kids.",
    options: ["False Dilemma", "Slippery Slope", "Ad Hominem", "Red Herring"],
    answer: 0,
    explanation:
      "Presents only two options when many nuanced policies exist between them.",
  },
  {
    id: "f3",
    statement:
      "If we allow flexible remote work, next thing people won't show up for anything.",
    options: ["Straw Man", "Slippery Slope", "Circular Reasoning", "Appeal to Nature"],
    answer: 1,
    explanation:
      "Assumes a small step inevitably leads to an extreme outcome without evidence.",
  },
  {
    id: "f4",
    statement:
      "This diet must work — a famous actor swears by it.",
    options: ["Appeal to Authority", "Bandwagon", "Anecdotal", "Post Hoc"],
    answer: 0,
    explanation:
      "Uses celebrity status, not domain expertise, as evidence of a nutritional claim.",
  },
  {
    id: "f5",
    statement:
      "Everyone I know uses this app, so it must be the best option.",
    options: ["Anecdotal", "Bandwagon", "Straw Man", "False Cause"],
    answer: 1,
    explanation:
      "Popularity within a small circle is treated as proof of quality.",
  },
  {
    id: "f6",
    statement:
      "We shouldn't fund the arts — hospitals need money more.",
    options: ["False Dilemma", "Red Herring", "Ad Hominem", "Straw Man"],
    answer: 0,
    explanation:
      "Frames funding as either/or when budgets can support multiple priorities.",
  },
];

export type RebuttalPrompt = {
  id: string;
  claim: string;
  hint: string;
};

export const rebuttalPrompts: RebuttalPrompt[] = [
  {
    id: "r1",
    claim: "Remote work has destroyed young workers' careers.",
    hint: "Ask for the measurable outcome and time window.",
  },
  {
    id: "r2",
    claim: "AI will replace all software engineers within five years.",
    hint: "Distinguish task automation from role elimination.",
  },
  {
    id: "r3",
    claim: "Nuclear energy is too dangerous to expand.",
    hint: "Compare deaths per terawatt-hour across energy sources.",
  },
];

export type SteelmanCase = {
  id: string;
  position: string;
  weakVersion: string;
};

export const steelmanCases: SteelmanCase[] = [
  {
    id: "s1",
    position: "A 4-day workweek across knowledge industries.",
    weakVersion: "People just want to be lazy and get paid the same.",
  },
  {
    id: "s2",
    position: "Universal basic income funded by automation taxes.",
    weakVersion: "It rewards people for doing nothing.",
  },
];
