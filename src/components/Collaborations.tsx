import { MacWindowFrame } from "./MacWindowFrame";
import { Feedback } from "./Feedback";

const contributions = [
  {
    name: "Med Shakthi",
    work: "Added medicine and device search, dark mode and supplier pages.",
    link: "krishlanjewar/med_shakthi/pulls?q=is%3Apr+author%3Asaiteja00743+is%3Amerged",
    count: 10,
  },
  {
    name: "PulseMap",
    work: "Added Rust fuzz tests for sequences of inserts, lookups and removals.",
    link: "ddsha441981/pulse_map/pull/13",
    count: 1,
  },
  {
    name: "Email to Telebot",
    work: "Fixed silent failures in AI summaries and Telegram delivery.",
    link: "Rahul-pamula/Email_to_telebot/pull/4",
    count: 1,
  },
  {
    name: "GitPick",
    work: "Built notification settings for responses, assignments and reviews.",
    link: "Rahul-pamula/gitpick/pull/123",
    count: 1,
  },
];

export function Collaborations() {
  return (
    <section id="contributions" className="py-2">
      <MacWindowFrame title="Contributions">
        <div className="grid gap-3 sm:grid-cols-2">
          {contributions.map(({ name, work, link, count }) => (
            <a key={name} href={`https://github.com/${link}`} target="_blank" rel="noreferrer"
              className="border border-black p-3 shadow-[2px_2px_0_black] hover:bg-teal-50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-retro text-xs font-bold">{name}</h3>
                <span className="bg-[#adf5dc] px-2 py-1 text-xs font-bold">
                  {count} merged {count === 1 ? "PR" : "PRs"} ↗
                </span>
              </div>
              <p className="mt-2 text-sm">{work}</p>
            </a>
          ))}
        </div>
        <Feedback />
      </MacWindowFrame>
    </section>
  );
}
