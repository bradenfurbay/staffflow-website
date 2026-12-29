import { UserPlus, ClipboardCheck, GraduationCap, BarChart3 } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const steps = [
  {
    icon: UserPlus,
    title: "Add Employee",
    description: "A manager creates the account with a name, email and temporary password.",
  },
  {
    icon: ClipboardCheck,
    title: "Employee Onboards",
    description: "The new hire fills in their details, picks a role and acknowledges the policies.",
  },
  {
    icon: GraduationCap,
    title: "Lessons and Quizzes",
    description: "They work through the training modules and take the quiz after each lesson.",
  },
  {
    icon: BarChart3,
    title: "Manager Tracks Progress",
    description: "Onboarding status, completed lessons and quiz averages show on the manager screens.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Four simple steps"
          subtitle="From a new account to a trained employee you can check on."
        />

        <div className="relative mt-16">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block dark:via-brand-500/30"
          />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 120}>
                  <div className="relative flex flex-col items-center text-center">
                    <div className="relative">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-soft ring-1 ring-gray-200 dark:bg-[#1c1c1e] dark:text-brand-400 dark:ring-white/10">
                        <Icon className="h-7 w-7" strokeWidth={1.75} />
                      </span>
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-soft">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-gray-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
