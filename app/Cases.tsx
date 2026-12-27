import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Drawer } from "./Drawer";
import { projects, workflow } from "./content";
function Case({
  project: p,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [active, select] = useState<number | null>(null);
  const selected = active === null ? null : p.nodes[active];
  return (
    <article
      className="project panel"
      style={{ "--tint": p.color } as React.CSSProperties}
    >
      <div className="summary">
        <div className="flex items-center gap-3 type">
          <p.icon aria-hidden size={27} />
          {p.category}
        </div>
        <h3>{p.title}</h3>
        <p>
          {p.problem} {p.solution}
        </p>
        <div className="tags">
          {p.stack.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="casefooter">
          <Drawer
            title={p.title}
            label={
              <>
                {index === 2 ? "View design" : "View case study"}
                <ArrowUpRight size={17} />
              </>
            }
          >
            <div className="details">
              <h4>{index === 2 ? "Design scope" : "My contribution"}</h4>
              <p>{p.detail}</p>
              <h4>Technical challenge</h4>
              <p>{p.challenge}</p>
              {p.command && <code>{p.command}</code>}
              <h4>{index === 1 ? "Attribution" : "Scope & limitations"}</h4>
              <p>{p.limit}</p>
            </div>
          </Drawer>
          {p.url && (
            <a href={p.url} aria-label={p.link} title={p.link}>
              <FaGithub size={19} />
              {index === 1 ? "Upstream" : index === 0 ? "App source" : "Source"}
            </a>
          )}
        </div>
      </div>
      <div className="diagram">
        <div className="nodes">
          {p.nodes.map(([name, Icon], i) => (
            <button
              className={
                (index === 0 && i === 3 ? "controller " : "") +
                (active === i ? "on" : "")
              }
              aria-pressed={active === i}
              key={name}
              onClick={() => select(active === i ? null : i)}
            >
              <Icon aria-hidden size={24} />
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {selected
            ? selected[2]
            : "Select a component to explore the architecture."}
        </p>
      </div>
    </article>
  );
}
export function Cases() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="switcher" aria-label="Choose a project" role="group">
        {projects.map((p, i) => (
          <button
            key={p.title}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <p.icon size={19} />
            {["Kubernetes", "Docker", "AWS", "AI & IoT"][i]}
          </button>
        ))}
      </div>
      {projects.map((p, i) => (
        <div key={p.title} hidden={active !== i} className="case-view">
          <Case project={p} index={i} />
        </div>
      ))}
    </>
  );
}
export function Pipeline() {
  const [active, select] = useState(2);
  return (
    <div className="panel pipeline">
      <div className="nodes">
        {workflow.map(([name, Icon], i) => (
          <button
            key={name}
            className={active === i ? "on" : ""}
            aria-pressed={active === i}
            onClick={() => select(i)}
          >
            <motion.span animate={{ scale: active === i ? 1.08 : 1 }}>
              <Icon aria-hidden size={26} />
            </motion.span>
            {name}
          </button>
        ))}
      </div>
      <div className="explain" aria-live="polite">
        <GitBranch />
        <div>
          <h3>{workflow[active][0]}</h3>
          <p>{workflow[active][2]}</p>
        </div>
      </div>
    </div>
  );
}
