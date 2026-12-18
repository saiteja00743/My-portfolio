import { MacWindowFrame } from "./MacWindowFrame";

const downloads = [
  {
    label: "Resume (PDF)",
    href: "/Sai Teja Gajavelli 2026.pdf",
    filename: "Sai_Teja_Gajavelli_Resume_2026.pdf",
  },
  {
    label: "CV (PDF)",
    href: "/CV 2026.pdf",
    filename: "Sai_Teja_Gajavelli_CV_2026.pdf",
  },
  {
    label: "Resume (DOCX)",
    href: "/Sai Teja Gajavelli resume creating.docx",
    filename: "Sai_Teja_Gajavelli_Resume.docx",
  },
];

export function ResumeSection() {
  return (
    <section id="resume" className="py-2">
      <MacWindowFrame title="Resume & CV">
        <div className="flex flex-wrap gap-3">
          {downloads.map((doc) => (
            <a key={doc.filename} href={encodeURI(doc.href)} download={doc.filename}
              className="retro-btn">
              {doc.label} ↓
            </a>
          ))}
          <a href={encodeURI(downloads[0].href)} target="_blank" rel="noreferrer"
            className="retro-btn retro-btn-primary">
            Preview resume ↗
          </a>
        </div>
      </MacWindowFrame>
    </section>
  );
}
