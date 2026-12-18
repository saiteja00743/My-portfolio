import type { Project } from "../data/projects";

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="aspect-video overflow-hidden border border-black bg-[#EAEAEA]">
      {project.image.startsWith("/") ? (
        <img src={project.image} alt={project.imageAlt} loading="lazy"
          className="h-full w-full object-cover transition-transform hover:scale-105" />
      ) : (
        <svg viewBox="0 0 400 225" aria-hidden="true" className="h-full w-full">
          {project.image === "board" && (
            <>
              <rect width="400" height="225" fill="#272359" />
              <ellipse cx="53" cy="42" rx="28" ry="10" transform="rotate(-36 53 42)" fill="none" stroke="#8afce1" strokeWidth="3" />
              <circle cx="53" cy="42" r="11" fill="#8afce1" />
              <text x="91" y="51" fill="white" fontSize="28" fontWeight="bold">Orbit</text>
              {["To do", "In progress", "Review", "Done"].map((label, i) => (
                <g key={label} transform={`translate(${24 + i * 90} 78)`}>
                  <rect width="82" height="127" rx="5" fill="#403b76" />
                  <text x="7" y="18" fontSize="12" fill="white">{label}</text>
                  {Array.from({ length: [2, 1, 1, 2][i] }, (_, j) => (
                    <g key={j} transform={`translate(6 ${28 + j * 48})`}>
                      <rect width="70" height="41" rx="4" fill="white" />
                      <rect x="7" y="7" width="23" height="7" rx="3" fill={["#ff9678","#92aeff","#f8ce66","#35dbb4"][i]} />
                      <path d="M7 22h53 M7 30h33" stroke="#aaa7cb" strokeWidth="3" />
                    </g>
                  ))}
                </g>
              ))}
            </>
          )}
          {project.image === "rail" && (
            <>
              <rect width="400" height="225" fill="#173536" />
              <path d="M0 90L86 38L170 90L318 25L400 90V0H0Z" fill="#91ddd5" />
              <path d="M165 90L13 225H387L235 90Z" fill="#426463" />
              <path d="M193 90L97 225M207 90L303 225M81 210H319M115 177H285M141 153H259M164 132H236M178 115H222" stroke="#dbf4e7" strokeWidth="6" />
              <rect x="169" y="75" width="62" height="50" stroke="#ffb847" strokeWidth="3" fill="none" />
              <path d="M182 114V97L191 87H209L218 97V114Z" fill="#ffb847" />
              <rect x="167" y="53" width="96" height="22" fill="#ffb847" />
              <text x="176" y="69" fontWeight="bold" fontSize="14">OBSTACLE</text>
            </>
          )}
          {project.image === "contract" && (
            <>
              <rect width="400" height="225" fill="#f3d8ad" />
              <path d="M103 225V25H266L300 59V225" fill="white" stroke="#30251c" strokeWidth="3" />
              <text x="125" y="66" fontSize="21" fontWeight="bold">Agreement</text>
              <rect x="119" y="106" width="164" height="37" fill="#ffce62" />
              <path d="M125 87h143M125 99h91M125 117h144M125 130h112M125 157h144M125 171h118M125 185h86" stroke="#584739" strokeWidth="5" />
              <circle cx="260" cy="126" r="37" stroke="#183d53" strokeWidth="8" fill="none" />
              <path d="M286 152l43 43" stroke="#183d53" strokeWidth="14" />
            </>
          )}
        </svg>
      )}
    </div>
  );
}
