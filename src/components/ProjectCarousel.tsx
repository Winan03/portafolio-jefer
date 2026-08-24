"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Server, BrainCircuit, Code2 } from "lucide-react";

type Project = {
  id: string;
  title: string;
  type: string;
  summary: string;
  stack: string[];
  image_url: string;
  category: string;
  applied: string[];
  results: string[];
};

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 15 : -15,
      z: -300
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      z: 0
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 800 : -800,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 15 : -15,
      z: -300
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = projects.length - 1;
      if (nextIndex >= projects.length) nextIndex = 0;
      return nextIndex;
    });
  };

  if (!projects || projects.length === 0) {
    return <div className="p-8 text-center border-2 border-border font-mono uppercase">System Empty.</div>;
  }

  const currentProject = projects[currentIndex];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "ai": return <BrainCircuit size={18} className="text-primary" />;
      case "iot": return <Server size={18} className="text-primary" />;
      default: return <Code2 size={18} className="text-primary" />;
    }
  };

  return (
    <div className="relative flex flex-col items-center w-full overflow-visible min-h-[600px] perspective-1000">
      
      {/* Controles técnicos superiores */}
      <div className="flex justify-between items-end w-full mb-6 border-b-2 border-border pb-4">
        <div>
          <h3 className="text-3xl font-black uppercase tracking-tighter">Proyectos Destacados</h3>
          <p className="text-muted-foreground font-mono text-sm mt-1">[{currentIndex + 1} / {projects.length}] // INTERACTIVE MODE</p>
        </div>
        <div className="flex gap-2">
          <button
            className="p-2 border-2 border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all focus:outline-none"
            onClick={() => paginate(-1)}
            aria-label="Proyecto anterior"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="p-2 border-2 border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all focus:outline-none"
            onClick={() => paginate(1)}
            aria-label="Siguiente proyecto"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="relative w-full h-full min-h-[500px] flex items-center justify-center transform-style-3d">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
              rotateY: { duration: 0.4 },
              z: { duration: 0.4 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute w-full flex flex-col lg:flex-row shadow-2xl bg-background border-l-4 border-t border-r border-b border-l-primary border-t-border border-r-border border-b-border cursor-grab active:cursor-grabbing"
          >
            {/* Lado Izquierdo: Contexto */}
            <div className="w-full lg:w-2/5 flex flex-col p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border bg-card">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest bg-foreground text-background flex items-center gap-2">
                  {getCategoryIcon(currentProject.category)}
                  {currentProject.type}
                </span>
              </div>
              <h4 className="text-4xl md:text-5xl font-black mb-6 leading-none uppercase tracking-tighter">
                {currentProject.title}
              </h4>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed border-l-2 border-primary pl-4">
                {currentProject.summary}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {currentProject.stack.map((tech, idx) => (
                  <span key={idx} className="px-2 py-1 text-xs font-mono uppercase bg-secondary text-secondary-foreground border border-border">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Lado Derecho: Detalles Técnicos */}
            <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-0">
              
              {/* Qué se aplicó */}
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border bg-background">
                <h5 className="text-sm font-mono text-primary font-bold mb-6 flex items-center gap-2 uppercase tracking-widest">
                  <Code2 size={16} /> // Core
                </h5>
                <ul className="space-y-4">
                  {currentProject.applied.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <span className="text-primary font-mono font-bold mt-0.5">{">"}</span>
                      <span className="text-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resultados / Métricas */}
              <div className="p-8 md:p-12 bg-secondary/30">
                <h5 className="text-sm font-mono text-primary font-bold mb-6 flex items-center gap-2 uppercase tracking-widest">
                  <Server size={16} /> // Output
                </h5>
                <ul className="space-y-4">
                  {currentProject.results.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <span className="text-primary font-mono font-bold mt-0.5">[+]</span>
                      <span className="text-foreground font-semibold leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
    </div>
  );
}
