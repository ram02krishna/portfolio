import { Code2, Trophy } from "lucide-react";
import { Github, Linkedin } from "./icons/BrandIcons";
import Window from "./Window";
import TypewriterText from "./TypewriterText";
import LastLogin from "./LastLogin";
import { links } from "@/lib/data";

const Prompt = ({ cmd }: { cmd: string }) => (
  <p className="font-mono text-sm">
    <span className="text-emerald">ramkrishna@portfolio</span><span className="text-muted">:</span><span className="text-cyan">~</span>
    <span className="text-muted">$ </span>{cmd}
  </p>
);

export default function Hero() {
  return (
    <section id="top">
      <Window title="ramkrishna — ~/portfolio — zsh — 80×24">
        <div className="space-y-5">
          <LastLogin />
          <div><Prompt cmd="whoami" /><p className="mt-1 font-mono text-sm text-ink"><span className="text-emerald">→</span> Backend · DevOps · Full-Stack Software Engineer | CSE @ IIIT Nagpur</p></div>
          <div>
            <Prompt cmd="cat welcome.txt" />
            <h1 className="mt-2 min-h-[5rem] bg-gradient-to-r from-emerald to-cyan bg-clip-text text-2xl font-extrabold leading-tight text-transparent sm:min-h-[4.75rem] sm:text-3xl md:min-h-[7.5rem] md:text-5xl">
              <TypewriterText
                text={"Hi, I'm Ram Krishna.\nEngineering fast, resilient systems."}
                speed={35}
                delay={200}
                className="whitespace-pre-line"
              />
            </h1>
            <p className="cmt mt-2">
              {"// Building concurrency-safe backends, real-time apps, and AWS cloud infrastructure."}
            </p>
          </div>
          <div>
            <Prompt cmd="./explore" />
            <div className="mt-3 flex flex-wrap gap-2.5 font-mono text-xs sm:text-sm">
              <a href="#projects" className="rounded bg-emerald px-3.5 py-2 font-semibold text-bg transition hover:brightness-110 sm:px-4">[view_projects]</a>
              <a href={links.resume} target="_blank" rel="noopener noreferrer" className="rounded border border-cyan px-3.5 py-2 text-cyan transition hover:bg-cyan/10 sm:px-4">[view_resume]</a>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a className="pill inline-flex items-center gap-1.5 transition-colors hover:border-cyan/50 hover:bg-cyan/5" href={links.github} target="_blank" rel="noopener noreferrer"><Github size={12} />github.com/ram02krishna</a>
              <a className="pill inline-flex items-center gap-1.5 transition-colors hover:border-cyan/50 hover:bg-cyan/5" href={links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={12} />linkedin</a>
              <a className="pill inline-flex items-center gap-1.5 transition-colors hover:border-cyan/50 hover:bg-cyan/5" href={links.twitter} target="_blank" rel="noopener noreferrer">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                x.com/krishnarammhd
              </a>
              <a className="pill inline-flex items-center gap-1.5 transition-colors hover:border-cyan/50 hover:bg-cyan/5" href={links.leetcode} target="_blank" rel="noopener noreferrer"><Code2 size={12} />leetcode (1725)</a>
              <a className="pill inline-flex items-center gap-1.5 transition-colors hover:border-cyan/50 hover:bg-cyan/5" href={links.codeforces} target="_blank" rel="noopener noreferrer"><Trophy size={12} />codeforces (1201)</a>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-3 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald" />online · open to Backend, DevOps &amp; Full-Stack SDE roles</span>
          <span className="truncate">zsh · 120x40 | Gwalior / Nagpur, IN</span>
        </div>
      </Window>
    </section>
  );
}
