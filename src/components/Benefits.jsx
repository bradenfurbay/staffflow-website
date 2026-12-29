import {
  Clock,
  FolderKanban,
  FileSignature,
  Sparkles,
  LineChart,
  LayoutDashboard,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const benefits = [
  {
    icon: Clock,
    title: "Explain it once",
    description: "Put your training into lessons that every new hire can read, instead of repeating the same walkthrough.",
  },
  {
    icon: FolderKanban,
    title: "Organized onboarding",
    description: "New hires enter their details, an emergency contact, their role and start date in one guided flow.",
  },
  {
    icon: FileSignature,
    title: "Policy acknowledgment",
    description: "Employees confirm they have read your policies, and the app records the date and time.",
  },
  {
    icon: Sparkles,
    title: "AI answers questions",
    description: "Employees can ask about food safety, service, the menu and policies from your own training material.",
  },
  {
    icon: LineChart,
    title: "Track progress",
    description: "See which lessons each employee has completed and their average quiz score.",
  },
  {
    icon: LayoutDashboard,
    title: "Manager dashboard",
    description: "See your team's training in one place and export onboarding status to a spreadsheet.",
  },
  {
    icon: ShieldCheck,
    title: "Manager-controlled access",
    description: "Only managers can create employee accounts, and they can turn off sign-in when someone leaves.",
  },
  {
    icon: UserCog,
    title: "Editable training",
    description: "Managers can edit training modules, lessons and quiz questions.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-[#f5f5f7] py-20 transition-colors sm:py-28 dark:bg-[#101012]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Built to give restaurant managers their time back"
          subtitle="StaffFlow replaces repeated verbal walkthroughs with one simple, consistent system."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={(i % 4) * 80}>
                <div className="group h-full rounded-3xl bg-white p-6 shadow-soft ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(37_99_235_/_0.06),0_16px_40px_rgb(37_99_235_/_0.12)] hover:ring-brand-200 dark:bg-[#1c1c1e] dark:ring-white/10 dark:hover:ring-brand-500/40">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_2px_8px_rgb(37_99_235_/_0.35)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
