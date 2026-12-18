import { useEffect, useState } from "react";

const repo = "saiteja00743/My-portfolio";
const issues = `https://github.com/${repo}/issues`;
const prefix = "[Portfolio feedback] ";

type Note = { number: number; author: string; project: string; message: string };

export function readNotes(data: unknown): Note[] {
  if (!Array.isArray(data)) throw new Error("Invalid response");
  return data.flatMap((item) => {
    if (!item || item.pull_request || item.state !== "open" ||
        typeof item.title !== "string" || !item.title.startsWith(prefix) ||
        typeof item.body !== "string" || !Number.isSafeInteger(item.number) ||
        item.user?.type !== "User" || typeof item.user.login !== "string") return [];
    const project = item.title.slice(prefix.length).trim();
    const message = item.body.trim();
    if (!project || project.length > 60 || message.length < 10 || message.length > 360) return [];
    return [{ number: item.number, author: item.user.login, project, message }];
  });
}

export function Feedback() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [refresh, setRefresh] = useState(0);
  const [all, setAll] = useState(false);
  const [project, setProject] = useState("");
  const [message, setMessage] = useState("");
  const [drafted, setDrafted] = useState(false);
  const [copied, setCopied] = useState(false);
  const formLink = new URL("#feedback", window.location.href).href;

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    let active = true;
    setStatus("loading");
    fetch(`https://api.github.com/repos/${repo}/issues?state=open&per_page=100`, {
      signal: controller.signal, cache: "no-cache",
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unavailable");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setNotes(readNotes(data));
        setStatus("ready");
      })
      .catch(() => { if (active) setStatus("error"); })
      .finally(() => window.clearTimeout(timer));
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [refresh]);

  useEffect(() => {
    if (!drafted) return;
    const reload = () => setRefresh((value) => value + 1);
    window.addEventListener("focus", reload);
    return () => window.removeEventListener("focus", reload);
  }, [drafted]);

  return (
    <div id="feedback" className="mt-6 space-y-4 border-t-2 border-black pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-retro font-bold">Collaborator feedback</h2>
        <button type="button" className="retro-btn" onClick={async () => {
          try {
            await navigator.clipboard.writeText(formLink);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
          } catch {
            window.prompt("Copy the feedback link", formLink);
          }
        }}>{copied ? "Link copied" : "Copy form link"}</button>
      </div>
      <div aria-live="polite" className="text-sm">
        {status === "loading" && <p>Checking GitHub for feedback…</p>}
        {status === "error" && (
          <p>Feedback couldn’t load. <a className="underline" href={issues}>View on GitHub ↗</a></p>
        )}
        {status === "ready" && !notes.length && <p>Worked with me? Be the first to share a note.</p>}
      </div>
      {notes.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {(all ? notes : notes.slice(0, 4)).map((note) => (
            <figure key={note.number} className="border border-black bg-[#fff9d7] p-4 text-sm [overflow-wrap:anywhere]">
              <blockquote className="whitespace-pre-wrap">{note.message}</blockquote>
              <figcaption className="mt-2 font-semibold">
                <a href={`${issues}/${note.number}`} className="underline" target="_blank" rel="noreferrer">
                  @{note.author}
                </a> · {note.project}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      {notes.length > 4 && (
        <button className="retro-btn" onClick={() => setAll(!all)}>{all ? "Show fewer" : "All feedback"}</button>
      )}
      <form action={`${issues}/new`} method="get" target="_blank" rel="noreferrer"
        className="grid gap-3 bg-[#f3f3f3] p-4 text-sm"
        onSubmit={() => setDrafted(true)}>
        <input type="hidden" name="title" value={prefix + project.trim()} />
        <label className="grid gap-1 font-semibold">Project or team
          <input required maxLength={60} pattern=".*\S.*" className="retro-input w-full"
            placeholder="What did we work on together?" value={project}
            onChange={(event) => setProject(event.target.value)} />
        </label>
        <label className="grid gap-1 font-semibold">Your feedback
          <textarea required name="body" rows={3} minLength={10} maxLength={360}
            className="retro-input w-full" placeholder="What did I contribute, and how did it help?"
            value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <p className="text-xs leading-relaxed">
          Sign in to GitHub and create the prefilled issue to publish. Your GitHub username,
          project and note will be public here and on GitHub. Leave out private details.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={!project.trim() || message.trim().length < 10}
            className="retro-btn retro-btn-primary disabled:opacity-50">Continue to GitHub ↗</button>
          <button type="button" className="underline" disabled={status === "loading"}
            onClick={() => setRefresh(refresh + 1)}>Refresh feedback</button>
        </div>
        {drafted && <p role="status">Finish posting on GitHub, then refresh feedback here.</p>}
      </form>
    </div>
  );
}
