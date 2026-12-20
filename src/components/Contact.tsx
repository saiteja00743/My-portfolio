import { FormEvent } from "react";
import { MacWindowFrame } from "./MacWindowFrame";

const WA_NUMBER = "8465996338";

export function Contact() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
  }

  return (
    <section id="contact" className="py-2">
      <MacWindowFrame title="Contact">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          {/* Left: Contact Info */}
          <div className="min-w-0 space-y-4 border-2 border-black bg-[#FAFAFA] p-3 shadow-[2px_2px_0_#000] sm:p-5">
            <div>
              <span className="font-retro text-xs font-bold uppercase text-black">
                Get in touch
              </span>
              <p className="mt-2 font-sans text-xs text-black/80 leading-relaxed">
                Open to full-time roles, internships and freelance work.
              </p>
            </div>

            <div className="space-y-2 border-t border-black/20 pt-3">
              {[
                {
                  label: "Email",
                  value: "gajavellisaiteja123@gmail.com",
                  href: "mailto:gajavellisaiteja123@gmail.com",
                  icon: "✉️",
                },
                {
                  label: "LinkedIn",
                  value: "linkedin.com/in/gajavelli-sai-teja-509266246",
                  href: "https://www.linkedin.com/in/gajavelli-sai-teja-509266246",
                  icon: "💼",
                },
                {
                  label: "GitHub",
                  value: "github.com/saiteja00743",
                  href: "https://github.com/saiteja00743",
                  icon: "⌨️",
                },
                {
                  label: "WhatsApp",
                  value: "+91 8465996338",
                  href: `https://wa.me/${WA_NUMBER}`,
                  icon: "💬",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 border border-black/10 bg-white p-2 font-sans text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="flex shrink-0 items-center gap-2 font-retro text-[10px] font-bold text-black">
                    <span>{item.icon}</span> {item.label}:
                  </span>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="min-w-0 font-medium text-[#000080] underline [overflow-wrap:anywhere] hover:text-black sm:text-right"
                  >
                    {item.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Retro Message Form */}
          <form
            onSubmit={handleSubmit}
            className="min-w-0 space-y-4 border-2 border-black bg-white p-3 shadow-[2px_2px_0_#000] sm:p-5"
          >
            <div>
              <span className="font-retro text-xs font-bold uppercase text-black">
                Message me
              </span>
            </div>

            <div>
              <label className="block font-retro text-[10px] font-bold uppercase text-black mb-1">
                Your Name:
              </label>
              <input
                name="name"
                required
                className="retro-input w-full text-xs"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block font-retro text-[10px] font-bold uppercase text-black mb-1">
                Your Email:
              </label>
              <input
                name="email"
                type="email"
                required
                className="retro-input w-full text-xs"
                placeholder="name@company.com"
              />
            </div>

            <div>
              <label className="block font-retro text-[10px] font-bold uppercase text-black mb-1">
                Message:
              </label>
              <textarea
                name="message"
                required
                rows={3}
                className="retro-input w-full resize-y text-xs"
                placeholder="I would like to discuss an opportunity or project..."
              />
            </div>

            <button
              type="submit"
              className="retro-btn retro-btn-primary min-h-10 w-full !whitespace-normal text-center text-xs"
            >
              Continue to WhatsApp
            </button>
          </form>
        </div>
      </MacWindowFrame>
    </section>
  );
}
