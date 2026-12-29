import { useState } from "react";
import { Send, CheckCircle2, Mail, MessageSquare, LoaderCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";

const WEB3FORMS_ACCESS_KEY = "2b3f74e3-66eb-4a2a-bb5f-6235693de61e";

const inputClasses =
  "w-full rounded-xl border-0 bg-white px-4 py-3 text-sm text-gray-900 shadow-soft ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 transition-shadow focus:outline-none focus:ring-2 focus:ring-brand-500 dark:bg-[#101012] dark:text-white dark:ring-white/10 dark:placeholder:text-gray-600";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const submitted = status === "sent";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      const formData = new FormData(form);
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("subject", "New StaffFlow demo request");
      formData.append("from_name", "StaffFlow Website");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              Let's talk about your restaurant
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              Interested in a demo, early access, or just have a question? Send
              a message and I'll get back to you personally.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Direct response</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Every message goes straight to the founder—no sales team.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Personalized demo</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    See exactly how StaffFlow would work for your restaurant.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-3xl bg-[#f5f5f7] p-6 shadow-soft ring-1 ring-gray-100 sm:p-8 dark:bg-[#1c1c1e] dark:ring-white/10">
              {submitted ? (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                    Message sent!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    Thanks for reaching out. I'll get back to you as soon as
                    possible—usually within a day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot field for spam bots — hidden from real visitors */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Name
                      </label>
                      <input
                        id="name"
                        maxLength={100}
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="restaurant" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Restaurant
                      </label>
                      <input
                        id="restaurant"
                        maxLength={120}
                        name="restaurant"
                        type="text"
                        required
                        placeholder="Restaurant name"
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email
                    </label>
                    <input
                      id="email"
                      maxLength={254}
                      name="email"
                      type="email"
                      required
                      placeholder="you@restaurant.com"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      maxLength={2000}
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your restaurant and what you're looking for..."
                      className={`${inputClasses} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-base font-medium text-white transition-all hover:bg-brand-500 hover:shadow-[0_8px_32px_rgb(37_99_235_/_0.4)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                    Your message is delivered by Web3Forms and used only to reply to you.
                  </p>
                  {status === "error" && (
                    <p className="text-center text-sm font-medium text-red-600">
                      Something went wrong sending your message. Please try
                      again in a moment.
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
