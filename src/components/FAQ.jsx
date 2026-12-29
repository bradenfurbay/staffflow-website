import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const faqs = [
  {
    question: "Can my restaurant use StaffFlow today?",
    answer: "Yes. It is in early access: you can sign up online and start a 14-day free trial with no card. Contact me if you would like help setting it up.",
  },
  {
    question: "What is included to start with?",
    answer: "Sample training covering onboarding, food safety, customer service, menu knowledge and operations, with quiz questions. It is sample material, so change it to fit your restaurant.",
  },
  {
    question: "Can I change the training?",
    answer: "Yes. Managers can edit modules, lessons, quiz questions, job roles and policies.",
  },
  {
    question: "Do different roles get different training?",
    answer: "Not yet. New hires pick one of your job roles during onboarding, but everyone sees the same training modules.",
  },
  {
    question: "What does the AI assistant know?",
    answer: "Your restaurant's lessons, policies and any extra facts a manager adds, such as menu and allergen notes. Like any AI it can be wrong, so check anything important with a manager. There is a daily limit on questions.",
  },
  {
    question: "Does it handle tax forms or food handler certificates?",
    answer: "No. It does not collect tax or work eligibility forms, store certificates or send expiry reminders.",
  },
  {
    question: "Does StaffFlow work for multiple locations?",
    answer: "Each restaurant account is separate. There is no combined view across locations yet.",
  },
  {
    question: "How much does StaffFlow cost?",
    answer: "$49 a month per restaurant, after a 14-day free trial. No card is needed to start the trial, and you can cancel your subscription from the app.",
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
