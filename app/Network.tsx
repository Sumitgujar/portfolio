import { motion } from "framer-motion";
import { SiKubernetes, SiDocker } from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { Cloud } from "lucide-react";

function Rack({
  x,
  y,
  scale = 1,
  tone,
  layers = 3,
}: {
  x: number;
  y: number;
  scale?: number;
  tone: string;
  layers?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} color={tone}>
      {Array.from({ length: layers }, (_, i) => (
        <g key={i} transform={`translate(0 ${(layers - i - 1) * 24})`}>
          <path
            d="M-91 0v15q0 5 7 9l76 41q8 4 16 0l76-41q7-4 7-9V0Z"
            fill="url(#side)"
            stroke="currentColor"
            strokeOpacity=".65"
          />
          <path
            d="M-86 -5 -9 -46Q0 -51 9 -46L86 -5Q96 0 86 6L9 48Q0 53 -9 48L-86 6Q-96 0 -86 -5Z"
            fill="url(#face)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M-77 0 0 -41 77 0 0 42Z"
            fill="currentColor"
            fillOpacity=".055"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          <path
            d="M-83 11 -8 52Q0 56 8 52L83 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            filter="url(#glow)"
          />
          {[0, 1, 2].map((k) => (
            <circle
              key={k}
              cx={-75 + k * 8}
              cy={22 + k * 4.3}
              r="1.9"
              fill="currentColor"
            />
          ))}
          <path
            d="M20 52 64 28"
            stroke="currentColor"
            strokeOpacity=".8"
            strokeWidth="2.5"
            strokeDasharray="3 3"
          />
        </g>
      ))}
    </g>
  );
}
const paths = [
  "M320 189 154 96 94 130",
  "M320 189 486 96 546 130",
  "M320 140V89",
  "M320 227 187 301 32 214",
  "M320 227 453 301 608 214",
  "M94 148 16 104",
  "M546 148 624 104",
  "M320 274V380",
  "M94 170v22l138 76",
  "M546 170v22l-138 76",
];
export default function Network({ still }: { still: boolean }) {
  return (
    <svg
      viewBox="0 0 640 385"
      className="network"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="side">
          <stop stopColor="#133342" />
          <stop offset=".49" stopColor="#091720" />
          <stop offset=".52" stopColor="#143e46" />
          <stop offset="1" stopColor="#07111c" />
        </linearGradient>
        <linearGradient id="face" x2="0.35" y2="1">
          <stop stopColor="#113144" />
          <stop offset="1" stopColor="#06141e" />
        </linearGradient>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <pattern id="mesh" width="92" height="52" patternUnits="userSpaceOnUse">
          <path
            d="M0 0 92 52 M0 52 92 0"
            stroke="#38cce0"
            strokeWidth=".7"
            opacity=".34"
          />
          <circle cx="46" cy="26" r="1.6" fill="#6efbe4" opacity=".66" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".35" stopColor="white" />
          <stop offset="1" />
        </radialGradient>
        <mask id="edges">
          <ellipse cx="320" cy="212" rx="375" ry="220" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#edges)">
        <path fill="url(#mesh)" d="M0 0H640V385H0z" />
        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            stroke="#57cbea"
            opacity=".33"
            strokeDasharray="2 6"
            d={`M${46 * (i % 13) + 23} ${(i * 73) % 265}v-100`}
          />
        ))}
        {[
          [18, 215],
          [620, 215],
          [194, 32],
          [446, 32],
          [150, 252],
          [490, 252],
        ].map(([x, y], i) => (
          <g key={i} opacity=".31">
            <Rack
              x={x}
              y={y}
              scale={0.32}
              layers={(i % 3) + 2}
              tone="#45b2ce"
            />
          </g>
        ))}
      </g>
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#30ddea" opacity=".38" strokeWidth="1.3" />
          <motion.path
            d={d}
            stroke={i % 2 ? "#4bdff8" : "#49f6c1"}
            strokeWidth="2"
            strokeDasharray="4 6"
            animate={still ? {} : { strokeDashoffset: [0, -40] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "linear" }}
          />
        </g>
      ))}
      {[
        [154, 96],
        [486, 96],
        [187, 301],
        [453, 301],
        [94, 192],
        [546, 192],
        [32, 214],
        [608, 214],
        [320, 113],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={7} fill="#2ceded" filter="url(#glow)" />
          <circle cx={cx} cy={cy} r="2.8" fill="#bdffff" />
        </g>
      ))}
      <Rack x={94} y={130} scale={0.64} tone="#35befa" layers={2} />
      <Rack x={546} y={130} scale={0.64} tone="#36d5ea" layers={2} />
      <Rack x={320} y={184} scale={1.05} tone="#36f2bd" />
      {[
        <SiDocker key="docker" x="58" y="65" size="72" color="#39baff" />,
        <FaAws key="aws" x="505" y="65" size="81" color="#ffb457" />,
        <SiKubernetes key="k8s" x="268" y="80" size="104" color="#56dafa" />,
        <Cloud
          key="cloud"
          x="285"
          y="0"
          size="70"
          strokeWidth={1.45}
          color="#5ff4ce"
          fill="#0b2727"
        />,
      ].map((icon, i) => (
        <motion.g
          key={i}
          className={"symbol sym" + i}
          animate={still ? {} : { y: [0, -5, 0] }}
          transition={{
            duration: 4 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {icon}
        </motion.g>
      ))}
    </svg>
  );
}
