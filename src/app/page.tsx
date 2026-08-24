import { db } from "@/lib/db";
import ProjectCarousel from "@/components/ProjectCarousel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { A11yMenu } from "@/components/A11yMenu";
import { HeroVisual } from "@/components/HeroVisual";

export const revalidate = 0; // Para ver cambios en desarrollo inmediatamente

export default async function Home() {
  const result = await db.execute("SELECT * FROM projects");
  const projects = result.rows.map((row) => ({
    id: row.id as string,
    title: row.title as string,
    type: row.type as string,
    summary: row.summary as string,
    stack: JSON.parse(row.stack as string) as string[],
    image_url: row.image_url as string,
    category: row.category as string,
    applied: JSON.parse(row.applied as string) as string[],
    results: JSON.parse(row.results as string) as string[],
  }));

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b-2 border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-2 border-primary bg-foreground text-background flex items-center justify-center font-black text-lg">
              JE
            </div>
            <div className="font-mono">
              <h1 className="text-sm font-bold tracking-tight uppercase">Jefferson Edwin</h1>
              <p className="text-xs text-primary mt-0.5">SysEng // Backend & AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <A11yMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-24">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-24 border-l-4 border-primary pl-6 md:pl-12 py-4">
          <div className="max-w-2xl flex-1">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 uppercase leading-tight">
              Ingeniería de <br/><span className="text-primary font-mono font-bold tracking-tight text-3xl md:text-5xl">Sistemas // Backend</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 border-l-2 border-border pl-4">
              Desarrollo APIs, arquitecturas escalables, modelos predictivos y pipelines RAG 100% locales. 
              Con tesis sustentada y perfil orientado a resolver problemas complejos de Inteligencia Artificial y Datos.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-semibold uppercase">
              <span className="px-3 py-1.5 bg-foreground text-background">
                {projects.length} Proyectos
              </span>
              <span className="px-3 py-1.5 border border-border bg-background">
                Backend Python
              </span>
              <span className="px-3 py-1.5 border border-border bg-background text-primary">
                Tesis Sustentada
              </span>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <HeroVisual />
          </div>
        </section>

        {/* Carousel Section */}
        <section id="proyectos" className="mb-24">
          <ProjectCarousel projects={projects} />
        </section>

        {/* Contact Section */}
        <section id="contacto" className="mb-12 border-t-2 border-border pt-12 flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Contacto & Redes</h3>
            <p className="text-muted-foreground max-w-md">
              Actualmente abierto a oportunidades laborales como Ingeniero Backend, Datos o roles afines. Si necesitas un perfil enfocado en arquitectura y código sólido, hablemos.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 font-mono text-sm w-full md:w-auto">
            <a href="https://github.com/Winan03" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-border hover:border-primary hover:text-primary transition-colors font-bold uppercase">
               GitHub
            </a>
            <a href="https://www.linkedin.com/in/jefferson-edwin-nacarino-anhuaman-8683863a7" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-border hover:border-primary hover:text-primary transition-colors font-bold uppercase">
               LinkedIn
            </a>
            <a href="mailto:jeferanhuaman@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-bold uppercase">
               jeferanhuaman@gmail.com
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER EXTENDIDO Y TÉCNICO */}
      <footer className="border-t-4 border-border bg-card mt-12 pt-16 pb-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-12 mb-12">
          
          <div className="max-w-sm">
            <h4 className="text-lg font-black uppercase tracking-tight mb-4">Jefferson Edwin Nacarino Anhuaman</h4>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Ingeniero de Sistemas. Construyendo arquitecturas escalables, integrando Inteligencia Artificial y procesando datos con enfoque local y de baja latencia.
            </p>
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-green-500 block animate-pulse"></span>
              <span className="text-xs font-mono font-bold">AVAILABLE FOR HIRE</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 font-mono text-sm">
            <div>
              <h5 className="text-primary font-bold mb-4 uppercase">Stack Principal</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>&gt; Python / Flask / FastAPI</li>
                <li>&gt; TensorFlow / OpenCV</li>
                <li>&gt; SQLite / Turso / PostgreSQL</li>
                <li>&gt; Next.js / TypeScript</li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-primary font-bold mb-4 uppercase">Contacto Directo</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="mailto:jeferanhuaman@gmail.com" className="hover:text-foreground hover:underline">Personal: jeferanhuaman@gmail.com</a>
                </li>
                <li>
                  <a href="mailto:jnacarinoa1@upao.edu.pe" className="hover:text-foreground hover:underline">Académico: jnacarinoa1@upao.edu.pe</a>
                </li>
                <li className="pt-2">
                  <a href="https://github.com/Winan03" target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">github.com/Winan03</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <p>SYSTEM_UPTIME: {new Date().getFullYear()} // BUILD_VERSION: 1.0.0</p>
          <p>
            © {new Date().getFullYear()} JEFFERSON EDWIN NACARINO.
          </p>
        </div>
      </footer>
    </div>
  );
}
