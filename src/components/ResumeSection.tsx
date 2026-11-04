import { MacWindowFrame } from "./MacWindowFrame";

const downloads = [
  {
    label: "Resume (PDF)",
    sub: "One-page clean engineering resume (2026)",
    href: "/Sai Teja Gajavelli 2026.pdf",
    filename: "Sai_Teja_Gajavelli_Resume_2026.pdf",
    tag: "Recommended",
  },
  {
    label: "Curriculum Vitae (PDF)",
    sub: "Extended academic & project documentation (2026)",
    href: "/CV 2026.pdf",
    filename: "Sai_Teja_Gajavelli_CV_2026.pdf",
    tag: "Comprehensive",
  },
  {
    label: "Resume (Word DOCX)",
    sub: "Editable Microsoft Word document source",
    href: "/Sai Teja Gajavelli resume creating.docx",
    filename: "Sai_Teja_Gajavelli_Resume.docx",
    tag: "Editable",
  },
];

export function ResumeSection() {
  return (
    <section id="resume" className="py-2">
      <MacWindowFrame title="Download Documents — Resume & Curriculum Vitae">
        <div className="space-y-6">
          <p className="font-sans text-xs text-black/80">
            Available in PDF and Word formats for technical recruiters, mentors, and hiring managers.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {downloads.map((doc) => (
              <div
                key={doc.filename}
                className="flex flex-col justify-between border-2 border-black bg-white p-5 shadow-[2px_2px_0_#000]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-black pb-2">
                    <span className="font-retro text-[9px] font-bold text-black/60">
                      FILE
                    </span>
                    <span className="retro-badge retro-badge-cyan">
                      {doc.tag}
                    </span>
                  </div>

                  <h3 className="font-retro text-sm font-bold text-black">
                    {doc.label}
                  </h3>
                  <p className="font-sans text-xs text-black/70">
                    {doc.sub}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-black/20 pt-3">
                  <a
                    href={encodeURI(doc.href)}
                    download={doc.filename}
                    className="retro-btn retro-btn-primary w-full text-center"
                  >
                    Download File 💾
                  </a>
                  <a
                    href={encodeURI(doc.href)}
                    target="_blank"
                    rel="noreferrer"
                    className="retro-btn w-full text-center"
                  >
                    Preview in Browser ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MacWindowFrame>
    </section>
  );
}
