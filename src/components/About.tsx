import { MacWindowFrame } from "./MacWindowFrame";

export function About() {
  return (
    <section id="about" className="py-2">
      <MacWindowFrame title="About me">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm leading-relaxed">
            I’m a final-year B.Sc. (Hons) Computer Science student at Kakatiya Government College
            in Telangana, India. I’m open to remote work and relocation.
          </p>
          <a href="#contact" className="retro-btn retro-btn-primary">Get in touch</a>
        </div>
      </MacWindowFrame>
    </section>
  );
}
