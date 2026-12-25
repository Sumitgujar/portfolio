import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, GitBranch } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, workflow } from "./content";
function Case({
  project: p,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [open, toggle] = useState(false);
  const [active, select] = useState<number | null>(null);
  const selected = active === null ? null : p.nodes[active];
  return (
    <motion.article
      className="project panel"
      style={{ "--tint": p.color } as React.CSSProperties}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-center gap-3 type">
        <p.icon aria-hidden size={27} />
        {p.category}
      </div>
      <h3>{p.title}</h3>
      <p>
        {p.problem} {p.solution}
      </p>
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
        {selected && <p aria-live="polite">{selected[2]}</p>}
      </div>
      <div className="tags">
        {p.stack.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      {open && (
        <motion.div
          className="details"
          id={"case" + index}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
        >
          <h4>{index === 2 ? "Design scope" : "My contribution"}</h4>
          <p>{p.detail}</p>
          <h4>Technical challenge</h4>
          <p>{p.challenge}</p>
          {p.command && <code>{p.command}</code>}
          <h4>{index === 1 ? "Attribution" : "Scope & limitations"}</h4>
          <p>{p.limit}</p>
        </motion.div>
      )}
      <div className="casefooter">
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {open ? <Minus size={17} /> : <Plus size={17} />}
          {(open ? "Close " : "View ") +
            (index === 2 ? "design" : "case study")}
        </button>
        {p.url && (
          <a href={p.url} aria-label={p.link} title={p.link}>
            <FaGithub size={19} />
            {index === 1 ? "Upstream" : index === 0 ? "App source" : "Source"}
          </a>
        )}
      </div>
    </motion.article>
  );
}
export function Cases() {
  return (
    <div className="grid gap-5 lg:grid-cols-2 items-start">
      {projects.map((p, i) => (
        <Case project={p} key={p.title} index={i} />
      ))}
    </div>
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
