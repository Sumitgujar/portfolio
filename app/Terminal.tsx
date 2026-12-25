import { useState, useRef, useEffect } from "react";
import { animate } from "framer-motion";
import { Terminal as Prompt, Maximize2, Minimize2 } from "lucide-react";
const pods =
  "NAME                         READY   STATUS    RESTARTS\nonline-app-7cf4f78c6-rtdzd   1/1     Running   0\nonline-app-7cf4f78c6-xgdxc   1/1     Running   0";
const results: Record<string, string> = {
  whoami: "Sumit Gujar • Aspiring DevOps & Cloud Engineer",
  "cat interests.txt": "DevOps | Cloud | Automation | Linux",
  "docker ps":
    "NAME           IMAGE               STATUS\nautoclip-app   autoclip:local      Up\nfreellmapi     freellmapi:local    Up",
  "kubectl get deployments":
    "NAME         READY   UP-TO-DATE   AVAILABLE\nonline-app   2/2     2            2",
  "kubectl get pods": pods,
  "kubectl get svc":
    "NAME         TYPE        PORT(S)\nonline-app   ClusterIP   5173/TCP",
  pwd: "/home/sumit",
  ls: "interests.txt   projects/   skills.txt",
  "cat skills.txt": "Linux · Docker · Kubernetes · Git · AWS",
  "ls projects": "online_shop  autoclip  rift-rewind-study  odor-detection",
  help: "whoami  |  pwd  |  ls  |  ls projects\ncat interests.txt  |  cat skills.txt  |  docker ps\nkubectl get pods  |  kubectl get deployments\nkubectl get svc  |  clear  |  reset",
};
const initial = ["whoami", "kubectl get pods"];
function Prefix() {
  return (
    <span className="prefix" aria-hidden="true">
      ❯
    </span>
  );
}
function Output({ cmd }: { cmd: string }) {
  const key = cmd.replace(/ -n online-shop-app$/, "");
  const result = Object.hasOwn(results, key)
    ? results[key]
    : "Unknown command. Type help to see the command list.";
  const compact =
    key === "kubectl get pods"
      ? "NAME              READY   STATUS\nonline-app-rtdzd   1/1    Running\nonline-app-xgdxc   1/1    Running"
      : key === "kubectl get deployments"
        ? "NAME          READY   AVAILABLE\nonline-app    2/2     2"
        : key === "docker ps"
          ? "NAME              STATUS\nautoclip-app      Up\nfreellmapi        Up"
          : null;
  function format(result: string) {
    return result.split("Running").map((line, i) => (
      <span key={i}>
        {i > 0 && <span className="running">Running</span>}
        {line}
      </span>
    ));
  }
  return (
    <div className="result">
      {compact ? (
        <>
          <span className="wide-table">{format(result)}</span>
          <span className="short-table">{format(compact)}</span>
        </>
      ) : (
        format(result)
      )}
    </div>
  );
}
export default function Terminal({ still }: { still: boolean }) {
  const [lines, setLines] = useState(initial),
    [value, set] = useState(""),
    [size, resize] = useState(false);
  const [typed, type] = useState(16);
  const history = useRef<string[]>([]),
    index = useRef(0);
  const field = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still) return;
    const effect = animate(0, 16, {
      duration: 0.75,
      ease: "linear",
      onUpdate: (v) => type(Math.round(v)),
    });
    return () => effect.stop();
  }, [still]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines, typed]);
  return (
    <div
      className={"terminal " + (size ? "tall" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") resize(false);
      }}
    >
      <div className="bar">
        <div aria-hidden className="lights">
          <i />
          <i />
          <i />
        </div>
        <span>
          <Prompt size={15} />
          sumit@ubuntu: ~
        </span>
        <button
          aria-label={size ? "Shrink terminal" : "Expand terminal"}
          onClick={() => resize(!size)}
        >
          {size ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
      <div
        className="screen"
        ref={log}
        onClick={() => {
          if (!window.getSelection()?.toString()) field.current?.focus();
        }}
      >
        <div role="log" aria-label="Simulated output">
          {lines.map((cmd, i) => (
            <div key={i} className="command">
              <div>
                <Prefix />
                {lines === initial && i === 1 ? cmd.slice(0, typed) : cmd}
              </div>
              {(lines !== initial || i !== 1 || typed === 16) && (
                <Output cmd={cmd} />
              )}
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const cmd = value.trim();
            if (!cmd) return;
            history.current.push(cmd);
            index.current = history.current.length;
            setLines(
              cmd === "clear"
                ? []
                : cmd === "reset"
                  ? initial
                  : [...lines.slice(-29), cmd],
            );
            set("");
          }}
        >
          <Prefix />
          <input
            ref={field}
            aria-label="Simulated terminal command, type help for commands"
            spellCheck={false}
            autoCapitalize="none"
            autoComplete="off"
            maxLength={90}
            value={value}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                index.current = Math.max(
                  0,
                  Math.min(
                    history.current.length,
                    index.current + (e.key === "ArrowUp" ? -1 : 1),
                  ),
                );
                set(history.current[index.current] || "");
              }
            }}
          />
          {!value && <b aria-hidden />}
        </form>
      </div>
      <div className="hint">
        <span>Simulated terminal</span>
        <button
          onClick={() => {
            setLines([...lines.slice(-29), "help"]);
            field.current?.focus();
          }}
        >
          Try <strong>help</strong> for commands
        </button>
      </div>
    </div>
  );
}
