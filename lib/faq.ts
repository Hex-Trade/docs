export type FaqItem = {
  question: string;
  answer: string;
};

function mdxToPlainText(value: string) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractFaqItems(mdx: string): FaqItem[] {
  const items: FaqItem[] = [];
  const pattern = /<Accordion\s+title="([^"]+)">([\s\S]*?)<\/Accordion>/g;

  for (const match of mdx.matchAll(pattern)) {
    const question = match[1].trim();
    const answer = mdxToPlainText(match[2]);
    if (question && answer) items.push({ question, answer });
  }

  return items;
}

export function faqPageJsonLd(url: string, items: FaqItem[]) {
  if (!items.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
