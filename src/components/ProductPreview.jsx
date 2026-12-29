import { useState } from "react";
import {
  LayoutDashboard,
  User,
  ClipboardList,
  ListChecks,
  Sparkles,
  Users,
  BookOpen,
  Smartphone,
} from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Every image is an unedited screenshot of the app running with demo data.
const views = [
  { id: "admin-dashboard", label: "Manager Dashboard", icon: LayoutDashboard, caption: "Lesson progress, quiz averages and last activity for each employee." },
  { id: "employee-dashboard", label: "Employee Dashboard", icon: User, caption: "Each employee sees their own progress and where to continue." },
  { id: "onboarding-roles", label: "Onboarding", icon: ClipboardList, caption: "Personal details, emergency contact, role and policy acknowledgment." },
  { id: "onboarding-tracking", label: "Onboarding Tracking", icon: Users, caption: "Who has finished, who is partway and who has not started, with CSV export." },
  { id: "quiz", label: "Quizzes", icon: ListChecks, caption: "One question at a time, with a score and explanations at the end." },
  { id: "ai-assistant", label: "AI Assistant", icon: Sparkles, caption: "Employees can ask about food safety, service, the menu and policies." },
  { id: "edit-lessons", label: "Lesson Editor", icon: BookOpen, caption: "Managers edit lessons and their quizzes." },
  { id: "mobile", label: "On a Phone", icon: Smartphone, caption: "The same app in a phone-sized browser.", narrow: true },
];

export default function ProductPreview() {
  const [active, setActive] = useState(views[0].id);
  const view = views.find((v) => v.id === active);

  return (
    <section id="product" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product"
          title="One platform for your entire team"
          subtitle="Real screenshots from the app, set up for a sample restaurant called The Golden Fork with made-up demo data."
        />

        <Reveal delay={100} className="mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            {views.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gray-900 text-white shadow-soft dark:bg-white dark:text-gray-900"
                      : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-50 hover:text-gray-900 dark:bg-white/5 dark:text-gray-400 dark:ring-white/10 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={200} className="mx-auto mt-8 max-w-5xl">
          <figure>
            <div
              className={`mx-auto overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-gray-200 dark:ring-white/15 ${
                view.narrow ? "max-w-xs" : ""
              }`}
            >
              <img
                src={`/screenshots/${view.id}.jpg`}
                alt={`${view.label} screen. ${view.caption}`}
                className="block w-full"
              />
            </div>
            <figcaption className="mt-5 text-center text-sm text-gray-600 dark:text-gray-400">
              {view.caption}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
