import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const faqs = [
  {
    question: "Can my restaurant use StaffFlow today?",
    answer: "StaffFlow is in early access. It is not a self-serve online service yet. Contact me to see it running and talk about setting it up.",
  },
  {
    question: "What is included to start with?",
    answer: "Sample training covering onboarding, food safety, customer service, menu knowledge and operations, with quiz questions. It is written for a sample restaurant, so it needs to be changed to fit yours.",
  },
  {
    question: "Can I change the training?",
    answer: "Managers can add, edit and delete modules and lessons. Editing quiz questions from the manager screens is not available yet.",
  },
  {
    question: "Do different roles get different training?",
    answer: "Not yet. Employees choose cashier, cook, server or manager during onboarding, but everyone sees the same training modules.",
  },
  {
    question: "What does the AI assistant know?",
    answer: "It is set up in advance with information about the restaurant. It does not yet learn from lessons you edit, and like any AI it can be wrong, so check anything important with a manager.",
  },
  {
    question: "Does it handle tax forms or food handler certificates?",
    answer: "No. It does not collect tax or work eligibility forms, store certificates or send expiry reminders.",
  },
  {
    question: "Does StaffFlow work for multiple locations?",
    answer: "It does not separate employees or training by location yet.",
  },
  {
    question: "How much does StaffFlow cost?",
    answer: "Pricing is being finalized during early access. Contact me and we'll discuss it.",
  },
];

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl bg-white shadow-soft ring-1 ring-gray-100 transition-shadow hover:shadow-lift dark:bg-[#1c1c1e] dark:ring-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-base font-semibold text-gray-900 dark:text-white">
          {faq.question}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 dark:text-gray-500 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#f5f5f7] py-20 transition-colors sm:py-28 dark:bg-[#101012]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything restaurant owners usually want to know before booking a demo."
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 60}>
              <FaqItem
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
