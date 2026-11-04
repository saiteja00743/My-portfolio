import { MacWindowFrame } from "./MacWindowFrame";

const groups = [
  {
    title: "Frontend Development",
    icon: "🖥️",
    items: ["React.js", "Next.js", "HTML5 · CSS3 · JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend Engineering",
    icon: "⚙️",
    items: ["Node.js", "Express.js", "FastAPI (Python)", "RESTful APIs"],
  },
  {
    title: "AI & Machine Learning",
    icon: "🤖",
    items: [
      "Python · TensorFlow",
      "Scikit-learn · XGBoost",
      "LangGraph · LLM Agents",
      "OpenCV · Computer Vision",
    ],
  },
  {
    title: "Databases & Cloud",
    icon: "☁️",
    items: [
      "MongoDB",
      "PostgreSQL · SQLite",
      "AWS (Cloud Practitioner)",
      "IBM Cloud · Vercel",
    ],
  },
  {
    title: "Languages",
    icon: "💻",
    items: ["Python", "JavaScript / TypeScript", "Java", "SQL"],
  },
  {
    title: "Tools & Practices",
    icon: "🛠️",
    items: [
      "Git · GitHub",
      "Docker",
      "DSA & Problem Solving",
      "Agile & Product Thinking",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-2">
      <MacWindowFrame title="Favorites — Technical Skills & Architecture Stack">
        <div className="space-y-6">
          <p className="font-sans text-xs text-black/80">
            Comprehensive full-stack engineering and artificial intelligence toolkit applied across production projects, hackathons, and internship deliveries.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <div
                key={group.title}
                className="border-2 border-black bg-white p-4 shadow-[2px_2px_0_#000]"
              >
                <div className="flex items-center gap-2 border-b border-black pb-2">
                  <span className="text-base" aria-hidden="true">
                    {group.icon}
                  </span>
                  <h3 className="font-retro text-xs font-bold text-black">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-3 space-y-1.5 font-sans text-xs">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-medium text-black/85"
                    >
                      <span className="h-1.5 w-1.5 border border-black bg-[#00D2C4]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </MacWindowFrame>
    </section>
  );
}
