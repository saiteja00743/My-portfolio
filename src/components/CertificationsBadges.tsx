import { useState, useEffect } from "react";
import { MacWindowFrame } from "./MacWindowFrame";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "ai-cloud" | "dev-systems" | "academic";
  image: string;
  description: string;
  verifyUrl?: string;
}

const certificatesData: Certificate[] = [
  {
    id: "anthropic-agent-skills",
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    date: "2026",
    category: "ai-cloud",
    image: "/certificates/Screenshot_2026-05-28-19-20-06-57_254de13a4bc8758c9908fff1f73e3725.jpg",
    description: "Completed training on Anthropic Agentic workflows, prompt chaining, tool use, and advanced agent skills.",
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "April 04, 2026",
    category: "ai-cloud",
    image: "/certificates/Screenshot_2026-05-28-19-20-19-14_254de13a4bc8758c9908fff1f73e3725.jpg",
    description: "Foundational understanding of AWS cloud services, architecture, security, compliance, and billing models.",
  },
  {
    id: "sap-ai-fundamentals",
    title: "Introducing AI Fundamentals",
    issuer: "SAP Learning",
    date: "May 11, 2026",
    category: "ai-cloud",
    image: "/certificates/Screenshot_2026-05-28-19-21-35-66_254de13a4bc8758c9908fff1f73e3725.jpg",
    description: "Verified badge for machine learning, deep learning, generative AI, and responsible AI implementation.",
  },
  {
    id: "google-prompt-pro",
    title: "Start Writing Prompts like a Pro",
    issuer: "Google (via Coursera)",
    date: "May 28, 2026",
    category: "ai-cloud",
    image: "/certificates/Screenshot_2026-05-28-19-22-40-91_e2d5b3f32b79de1d45acd1fad96fbb0f.jpg",
    description: "Advanced prompt engineering methodologies, structured inputs, and LLM text generation optimizations authorized by Google.",
  },
  {
    id: "google-intro-ai",
    title: "Introduction to AI",
    issuer: "Google (via Coursera)",
    date: "May 28, 2026",
    category: "ai-cloud",
    image: "/certificates/Screenshot_2026-05-28-19-29-40-66_e2d5b3f32b79de1d45acd1fad96fbb0f.jpg",
    description: "Foundational course exploring key artificial intelligence concepts, neural networks, and applications.",
  },
  {
    id: "cisco-python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "2026",
    category: "dev-systems",
    image: "/certificates/python essentials 1.png",
    description: "Cisco Networking Academy Python certification covering syntax, data types, control flow, functions, and core programming.",
  },
  {
    id: "cognitiveclass-sql-101",
    title: "SQL and Relational Databases 101",
    issuer: "CognitiveClass.ai · IBM Skills Network",
    date: "June 6, 2026",
    category: "dev-systems",
    image: "/certificates/cognitiveclass-sql-101.png",
    description: "SQL and Relational Databases 101 (DB0101EN), provided by IBM Skills Network. Powered by IBM Developer Skills Network.",
    verifyUrl: "https://courses.cognitiveclass.ai/certificates/e588e9fe64b444d292aa7d61441e8515",
  },
  {
    id: "iitb-linux-training",
    title: "Linux Training & Utilities",
    issuer: "EduPyramids & SINE, IIT Bombay",
    date: "April 15, 2026",
    category: "dev-systems",
    image: "/certificates/Screenshot_2026-05-28-19-20-34-31_254de13a4bc8758c9908fff1f73e3725.jpg",
    description: "Linux New test under SWAYAM Plus, covering Linux command-line, file permissions, and administration.",
  },
  {
    id: "bsc-degree",
    title: "B.Sc. (Hons) Computer Science",
    issuer: "Kakatiya University",
    date: "December 2024",
    category: "academic",
    image: "/certificates/bsc.png",
    description: "Undergraduate (CBCS) Semester results confirming strong grades in CS, Statistical Methods, and Labs.",
  },
  {
    id: "inter-memorandum",
    title: "Intermediate Pass Memorandum",
    issuer: "Telangana State Board of Intermediate Education",
    date: "May 2023",
    category: "academic",
    image: "/certificates/inter.jpg",
    description: "Passed with Grade A (893 marks/1000) with key subjects in Mathematics, Physics, Chemistry.",
  },
  {
    id: "ssc-certificate",
    title: "Secondary School Certificate",
    issuer: "Board of Secondary Education, Telangana State",
    date: "May 2021",
    category: "academic",
    image: "/certificates/ssctej.jpg",
    description: "Secondary School Certificate passed with a perfect 10.0 CGPA with Grade A1 in all subjects.",
  },
];

const categories = [
  { id: "all", label: "All Credentials" },
  { id: "ai-cloud", label: "AI & Cloud" },
  { id: "dev-systems", label: "Dev & Systems" },
  { id: "academic", label: "Academic" },
] as const;

export function CertificationsBadges() {
  const [activeTab, setActiveTab] = useState<"all" | "ai-cloud" | "dev-systems" | "academic">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredData = certificatesData.filter(
    (item) => activeTab === "all" || item.category === activeTab
  );

  const selectedCert = certificatesData.find((c) => c.id === selectedId) || null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    if (selectedId) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedId]);

  return (
    <section id="certificates" className="py-2">
      <MacWindowFrame
        title={`Verified Credentials & Badges (${filteredData.length})`}
        headerRight={
          <span className="font-retro text-[10px] text-black">
            {activeTab.toUpperCase()}
          </span>
        }
      >
        <div className="space-y-6">
          {/* Tab buttons */}
          <div className="flex flex-wrap items-center gap-1.5 border-b-2 border-black pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`retro-btn text-[10px] ${
                  activeTab === cat.id ? "retro-btn-primary" : ""
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredData.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedId(cert.id)}
                className="flex cursor-pointer flex-col justify-between border-2 border-black bg-white p-4 shadow-[2px_2px_0_#000] transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-black pb-2 select-none">
                    <span className="font-retro text-[9px] font-bold text-black/60">
                      {cert.issuer}
                    </span>
                    <span className="retro-badge retro-badge-cyan">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-retro text-xs font-bold text-black leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-black/70 line-clamp-2">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-2 font-retro text-[10px]">
                  <span className="text-black/60">{cert.date}</span>
                  <span className="text-[#000080] font-bold underline">
                    Preview ↗
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Retro Mac Dialog Lightbox */}
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs select-none"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="relative w-full max-w-2xl border-2 border-black bg-white shadow-[6px_6px_0_#000]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Titlebar */}
              <div className="flex h-6 items-center justify-between border-b-2 border-black bg-[#EAEAEA] px-2">
                <span className="font-retro text-xs font-bold text-black truncate">
                  {selectedCert.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="font-retro text-xs font-bold text-black px-1 border border-black bg-white hover:bg-black hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="p-4 space-y-4">
                <div className="max-h-[60vh] overflow-hidden border border-black bg-[#EAEAEA] flex items-center justify-center">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="max-h-[58vh] w-auto object-contain"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-retro text-xs font-bold text-black">
                      {selectedCert.issuer} · {selectedCert.date}
                    </span>
                    {selectedCert.verifyUrl && (
                      <a
                        href={selectedCert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="retro-btn text-[10px]"
                      >
                        Verify Credential ↗
                      </a>
                    )}
                  </div>
                  <p className="font-sans text-xs text-black/80">
                    {selectedCert.description}
                  </p>
                </div>

                <div className="flex justify-end gap-2 border-t border-black pt-3">
                  <a
                    href={selectedCert.image}
                    download={selectedCert.title.replace(/\s+/g, "_")}
                    className="retro-btn retro-btn-primary"
                  >
                    Download Certificate 💾
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="retro-btn"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </MacWindowFrame>
    </section>
  );
}
