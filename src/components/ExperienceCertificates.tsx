import { MacWindowFrame } from "./MacWindowFrame";

/* ── UptoSkills internship ─────────────────────────────────────────────── */
const experience = {
  role: "Android Development Intern — Captain of Domain",
  org: "UptoSkills",
  period: "January 2026 – April 2026",
  duration: "3 months",
  status: "Completed",
  summary: "Led Android development, reviewed code and mentored teammates.",
};

const documentActions = [
  {
    id: "experience-letter",
    label: "Experience Letter",
    href: "/android dev2.jpg",
    downloadName:
      "UptoSkills_Android_Internship_Experience_Letter_Sai_Teja_Gajavelli.jpg",
  },
  {
    id: "certificate",
    label: "Completion Certificate",
    href: "/android dev1.jpg",
    downloadName:
      "UptoSkills_Android_Internship_Certificate_Sai_Teja_Gajavelli.jpg",
  },
] as const;

/* ── Zidio Development internship ─────────────────────────────────────── */
const zidioExperience = {
  role: "Web Development Intern",
  org: "Zidio Development",
  period: "2026",
  duration: "2 months",
  status: "Completed",
  summary: "Built and deployed responsive websites for clients.",
};

const zidioDocuments = [
  {
    id: "zidio-certificate",
    label: "Completion Certificate",
    href: "/zidio-completion-certificate.png",
    downloadName:
      "Zidio_Development_Web_Internship_Completion_Certificate_Sai_Teja_Gajavelli.png",
  },
  {
    id: "zidio-experience",
    label: "Experience Letter",
    href: "/zidio-experience-letter.png",
    downloadName:
      "Zidio_Development_Web_Internship_Experience_Letter_Sai_Teja_Gajavelli.png",
  },
] as const;

/* ── IBM SkillsBuild × Edunet × AICTE internship ──────────────────────── */
const ibmExperience = {
  role: "AI & Full Stack Development Intern",
  org: "IBM SkillsBuild × Edunet Foundation × AICTE",
  period: "June 2026 – Present",
  status: "Ongoing",
  summary: "Built and evaluated ML models and developed APIs with Python and FastAPI.",
};


const internships = [
  { ...experience, documents: documentActions },
  { ...zidioExperience, documents: zidioDocuments },
  {
    ...ibmExperience,
    documents: [{
      id: "ibm-certificate",
      label: "Certificate",
      href: "/ibm-completion-certificate.jpg",
      downloadName: "IBM_SkillsBuild_Sai_Teja_Gajavelli.jpg",
    }],
  },
];

export function ExperienceCertificates() {
  return (
    <section id="experience" className="py-2">
      <MacWindowFrame title="Experience">
        <div className="divide-y divide-black/20">
          {internships.map((job) => (
            <article key={job.org} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <h3 className="font-retro text-sm font-bold">{job.role}</h3>
                <span className="text-xs">{job.period}</span>
              </div>
              <p className="mt-1 text-sm font-semibold">{job.org}</p>
              <p className="mt-1 text-sm">{job.summary}</p>
              <details className="mt-2 text-xs">
                <summary className="cursor-pointer font-semibold text-[#000080]">Documents</summary>
                {job.documents.map((doc) => (
                  <div key={doc.id} className="mt-2 flex flex-wrap gap-4 underline">
                    <a href={encodeURI(doc.href)} target="_blank" rel="noreferrer">{doc.label} ↗</a>
                    <a href={encodeURI(doc.href)} download={doc.downloadName}>Download ↓</a>
                  </div>
                ))}
                {job.org === ibmExperience.org && (
                  <a href="https://skillsbuild.org" target="_blank" rel="noreferrer"
                    className="mt-2 inline-block underline">IBM SkillsBuild ↗</a>
                )}
              </details>
            </article>
          ))}
        </div>
      </MacWindowFrame>
    </section>
  );
}
