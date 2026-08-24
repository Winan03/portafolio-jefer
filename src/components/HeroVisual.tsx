"use client";

import { motion } from "framer-motion";

export function HeroVisual() {
  // Valores pseudo-aleatorios fijos para evitar Hydration Error
  const offsets = [5, -8, 12, -4, 9, -11, 7, -6, 10];
  
  const nodes = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    x: (i % 3) * 100 + offsets[i],
    y: Math.floor(i / 3) * 100 + offsets[8 - i],
  }));

  const connections = [
    [0, 1], [1, 2],
    [3, 4], [4, 5],
    [6, 7], [7, 8],
    [0, 3], [1, 4], [2, 5],
    [3, 6], [4, 7], [5, 8],
    [0, 4], [2, 4], [6, 4], [8, 4]
  ];

  return (
    <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center opacity-80">
      <svg className="w-full h-full overflow-visible" viewBox="-50 -50 300 300">
        {/* Conexiones */}
        {connections.map(([start, end], idx) => {
          const n1 = nodes[start];
          const n2 = nodes[end];
          return (
            <motion.line
              key={`line-${idx}`}
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              stroke="currentColor"
              className="text-border"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 1.5,
                delay: idx * 0.1,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Nodos (Data points) */}
        {nodes.map((node, idx) => (
          <motion.circle
            key={`node-${idx}`}
            cx={node.x}
            cy={node.y}
            r="6"
            className={idx === 4 ? "fill-primary" : "fill-foreground"}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: 1,
            }}
            transition={{
              duration: 0.5,
              delay: idx * 0.1 + 0.5,
            }}
          />
        ))}

        {/* Pulso en el nodo central (representing RAG/AI processing) */}
        <motion.circle
          cx={nodes[4].x}
          cy={nodes[4].y}
          r="12"
          className="stroke-primary fill-none"
          strokeWidth="2"
          initial={{ scale: 0.8, opacity: 1 }}
          animate={{
            scale: 2.5,
            opacity: 0,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      </svg>
      
      {/* Sello técnico asimétrico */}
      <motion.div 
        className="absolute bottom-0 right-0 bg-background border border-border p-3 text-xs font-mono text-muted-foreground"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2 }}
      >
        SYS.STATE: ONLINE<br/>
        LATENCY: &lt;1.5s<br/>
        RAG: LOCAL
      </motion.div>
    </div>
  );
}
