import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site";

export function FaqList({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;

  return (
    <div className="faqList">
      {items.map((item, index) => (
        <details className="faqItem" key={item.question} open={index === 0}>
          <summary>
            <span>{item.question}</span>
            <ChevronDown aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
