import { Activity, Beaker, Compass, Rocket } from "lucide-react";

const experiments = [
  {
    title: "Projeto relâmpago em 48h",
    hypothesis:
      "Se eu priorizar automações de entrega e monitoramento desde o primeiro commit, consigo lançar features em menos tempo sem sacrificar qualidade.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Telemetry"],
    impact: "Release funcional com logs em tempo real e zero regressões reportadas na primeira semana.",
    icon: Rocket,
    status: "Validado",
  },
  {
    title: "UI guiada por dados",
    hypothesis:
      "Componentes que exibem micro-métricas (tempo de resposta, disponibilidade) reduzem dúvidas de stakeholders durante demos.",
    stack: ["Tailwind", "Charting", "Feature flags"],
    impact: "Equipe conseguiu decidir próximos passos em 15 minutos ao visualizar gargalos direto na UI.",
    icon: Compass,
    status: "Em evolução",
  },
  {
    title: "Serviços desacoplados",
    hypothesis:
      "Separar cálculo de regras de negócio em workers diminui 30% do custo de CPU em horários de pico.",
    stack: ["Queues", "Background jobs", "Edge"],
    impact: "Queda de 27% no uso médio com respostas 18% mais rápidas em endpoints críticos.",
    icon: Beaker,
    status: "Em teste",
  },
  {
    title: "Onboarding autoexplicativo",
    hypothesis:
      "Tooltips com passos curtos e gifs evitam tickets de dúvidas em novas telas.",
    stack: ["Design tokens", "Motion", "A/B testing"],
    impact: "Tickets de suporte caíram 32% e o tempo de adoção inicial reduziu para menos de 10 minutos.",
    icon: Activity,
    status: "Validado",
  },
];

export function ExperimentLab() {
  return (
    <section className="lab space-y-6" id="experiments">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Laboratório vivo
        </p>
        <h2 className="text-4xl font-bold">Experimentos em produção</h2>
        <p className="text-muted-foreground max-w-2xl">
          Um espaço para mostrar como testo ideias rápido, observo métricas e
          evoluo decisões técnicas. Cada card resume uma hipótese, a stack usada
          e o impacto medido.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {experiments.map((experiment) => {
          const Icon = experiment.icon;
          return (
            <article
              key={experiment.title}
              className="group rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-slate-900/20 p-6 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-cyan-400/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{experiment.title}</h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                      {experiment.status}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Insight rápido
                </span>
              </div>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200">
                <p className="text-base">
                  <span className="font-semibold text-cyan-200">Hipótese:</span>{" "}
                  {experiment.hypothesis}
                </p>
                <p>
                  <span className="font-semibold text-cyan-200">Impacto:</span> {""}
                  {experiment.impact}
                </p>
                <div className="flex flex-wrap gap-2">
                  {experiment.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
