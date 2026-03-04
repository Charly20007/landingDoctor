import React from 'react';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-secondary/10 pristine-bg">

      {/* Formal Header */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="relative w-48 h-10 md:w-64 md:h-14">
              <Image
                src="/logo-dark.jpg"
                alt="Dr. Juan Carlos Marcos"
                fill
                className="object-contain hidden dark:block"
              />
              <Image
                src="/logo-light.jpg"
                alt="Dr. Juan Carlos Marcos"
                fill
                className="object-contain dark:hidden"
              />
            </div>
            <div className="hidden lg:flex items-center gap-8 border-l border-border/60 pl-8 ml-4 h-8">
              <a href="#inicio" className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">Inicio</a>
              <a href="#especialidades" className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">Especialidades</a>
              <a href="#trayectoria" className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">Trayectoria</a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <ThemeToggle />
            <a href="#contacto" className="bg-primary text-white px-10 py-3.5 rounded-sm text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-secondary transition-all shadow-sm">
              Agendar Consulta
            </a>
          </div>
        </div>
      </nav>

      {/* Hero: The Professional Commitment */}
      <section id="inicio" className="relative h-screen flex items-center overflow-hidden pt-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 z-10">
            <div className="space-y-4">
              <span className="text-secondary font-bold text-[11px] uppercase tracking-[0.4em] block">Excelencia en Cirugía General</span>
              <h1 className="text-6xl md:text-8xl serif-heading leading-[1.1] text-primary">
                La <span className="italic font-light">Elegancia</span> de la <br /> Precisión Quirúrgica.
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-xl">
              Brindando atención quirúrgica de primer nivel con un enfoque en la seguridad del paciente y las técnicas de mínima invasión.
            </p>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-primary">20+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Años de Peritaje</span>
              </div>
              <div className="h-10 w-[1px] bg-border" />
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-primary">5,000+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Cirugías Realizadas</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-[700px] group">
            <div className="absolute inset-0 bg-secondary/5 -translate-x-6 translate-y-6 rounded-sm z-0" />
            <div className="relative w-full h-full overflow-hidden image-frame">
              <Image
                src="/professional-banner.jpg"
                alt="Dr. Juan Carlos Marcos"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Specialties */}
      <section id="especialidades" className="section-spacing bg-white dark:bg-card/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-32 space-y-6">
            <h2 className="text-5xl md:text-6xl serif-heading text-primary">Especialidades Médicas</h2>
            <div className="h-[1px] w-20 bg-secondary mx-auto" />
            <p className="text-lg text-muted-foreground font-light">
              Abordaje integral respaldado por la ciencia y enfocado en la pronta recuperación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-border/40">
            {[
              { title: 'Cirugía Laparoscópica', desc: 'Técnicas mínimamente invasivas para una recuperación más rápida y menor dolor postoperatorio.' },
              { title: 'Pared Abdominal', desc: 'Tratamiento especializado de hernias con tecnología de malla avanzada.' },
              { title: 'Aparato Digestivo', desc: 'Diagnóstico y tratamiento quirúrgico de patologías gástricas e intestinales.' },
              { title: 'Cirugía de Vesícula', desc: 'Abordaje laparoscópico experto para patología biliar aguda y crónica.' },
              { title: 'Urgencias Quirúrgicas', desc: 'Atención inmediata con los más altos estándares de seguridad clínica.' },
              { title: 'Cirugía Oncológica', desc: 'Procedimientos oncológicos integrales con enfoque multidisciplinario.' },
            ].map((s, i) => (
              <div key={i} className="p-12 border-r border-b border-border/40 hover:bg-muted/30 transition-colors group">
                <span className="text-xs font-bold text-secondary/30 mb-8 block font-sans">0{i + 1}</span>
                <h3 className="text-2xl serif-heading text-primary mb-6 group-hover:text-secondary transition-colors">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light mb-8">
                  {s.desc}
                </p>
                <div className="h-px w-0 group-hover:w-12 bg-secondary transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trayectoria: Professional Depth */}
      <section id="trayectoria" className="section-spacing">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-5 relative">
            <div className="image-frame aspect-[4/5] relative overflow-hidden">
              <Image
                src="/surgery-1.jpg"
                alt="Dr. Marcos en intervención"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 bg-primary p-10 text-white shadow-2xl z-20">
              <div className="text-xl serif-heading italic">"La seguridad del paciente es el pilar de cada incisión académica."</div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <span className="text-secondary font-bold text-[11px] uppercase tracking-[0.3em]">Sobre el Doctor</span>
              <h2 className="text-5xl md:text-7xl serif-heading text-primary">Dr. Juan Carlos Marcos</h2>
              <div className="h-px w-32 bg-secondary/30" />
            </div>

            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              Con una trayectoria distinguida en la cirugía general y digestiva, el Dr. Marcos combina el rigor académico con una práctica clínica humanizada y técnica.
            </p>

            <div className="space-y-8">
              <div className="flex gap-8 items-start">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Formación Especializada</h4>
                  <p className="text-muted-foreground font-light">Egresado de las instituciones médicas más prestigiosas, con certificaciones nacionales e internacionales vigentes.</p>
                </div>
              </div>
              <div className="flex gap-8 items-start">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Innovación Constante</h4>
                  <p className="text-muted-foreground font-light">Pionero en la implementación de protocolos de recuperación acelerada tras cirugía mayor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Contact */}
      <section id="contacto" className="section-spacing bg-muted/40 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-20 relative z-10">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl serif-heading text-primary">Contacto Profesional</h2>
            <div className="h-px w-24 bg-secondary mx-auto" />
            <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
              Estamos a su disposición para coordinar una valoración quirúrgica detallada en nuestras instalaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
            <div className="space-y-6">
              <div className="p-12 formal-border bg-white dark:bg-card/50 soft-shadow">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary mb-4 block">Ubicación de Consulta</span>
                <div className="text-2xl serif-heading text-primary">Torre Médica de Especialidades, Suite 405.</div>
                <div className="mt-4 text-sm text-muted-foreground font-light">Lunes a Viernes | 9:00 AM - 6:00 PM</div>
              </div>
              <div className="p-12 formal-border bg-white dark:bg-card/50 soft-shadow">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary mb-4 block">Contacto de Urgencias</span>
                <div className="text-2xl serif-heading text-primary">Atención 24 Horas: +1 (555) 900-MARCOS</div>
              </div>
            </div>

            <form className="p-12 md:p-16 bg-white dark:bg-card/80 formal-border soft-shadow space-y-10">
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Nombre Completo</label>
                  <input type="text" className="w-full bg-transparent border-b border-border py-2 focus:border-secondary outline-none transition-all font-light" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Correo Electrónico</label>
                  <input type="email" className="w-full bg-transparent border-b border-border py-2 focus:border-secondary outline-none transition-all font-light" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Mensaje / Consulta</label>
                  <textarea rows={3} className="w-full bg-transparent border-b border-border py-2 focus:border-secondary outline-none transition-all font-light resize-none" />
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-secondary transition-all shadow-md">
                Enviar Solicitud de Cita
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-16 px-6 border-t border-border/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-2xl serif-heading text-primary">Dr. Juan Carlos Marcos</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary opacity-60">Cirujano General & Digestivo</span>
          </div>

          <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
            <a href="#" className="hover:text-primary transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
          </div>

          <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">
            © 2026 Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </main>
  );
}
