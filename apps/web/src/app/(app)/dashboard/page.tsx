import Link from "next/link";

const stats = [
  {
    title: "Candidaturas ativas",
    value: "12",
    trend: "+4 nesta semana",
    caption: "Automação ligada em 3 plataformas",
  },
  {
    title: "Entrevistas marcadas",
    value: "3",
    trend: "2 nas próximas 48h",
    caption: "27% das candidaturas geraram retorno",
  },
  {
    title: "Taxa de resposta",
    value: "32%",
    trend: "+9% vs. mês anterior",
    caption: "Meta de 35% até o fim do mês",
  },
];

const activity = [
  {
    title: "Atualizar currículo Produto",
    description: "Inclua resultados do lançamento Alfa para reforçar impacto de negócios.",
  },
  {
    title: "Responder follow-up Recruiter Tech",
    description: "Confirme disponibilidade para entrevista técnica até amanhã às 12h.",
  },
  {
    title: "Ajustar pretensão internacional",
    description: "Mercado remoto EUA sugerido entre US$ 4.8k e US$ 5.5k.",
  },
];

const resumeVersions = [
  {
    name: "Currículo Produto",
    updatedAt: "Atualizado há 2 dias",
    focus: "Discovery, roadmap e métricas de produto",
  },
  {
    name: "Currículo Dados",
    updatedAt: "Atualizado há 5 dias",
    focus: "Insights com BI, instrumentação e storytelling",
  },
];

const applicationKits = [
  {
    title: "Habilitar candidaturas automáticas",
    description: "Defina cadência, plataformas e critérios de ajuste fino.",
    cta: "Configurar agora",
  },
  {
    title: "Gerar currículo otimizado",
    description: "Use IA para alinhar o currículo à vaga favorita.",
    cta: "Gerar com IA",
  },
  {
    title: "Importar vaga externa",
    description: "Cole o link do LinkedIn, Gupy ou Glassdoor e gere um kit completo.",
    cta: "Importar vaga",
  },
];

const savedJobs = [
  {
    title: "Product Manager",
    company: "Nubank",
    location: "Remoto - Brasil",
    match: "92% de aderência",
    salary: "R$ 11k - 14k",
  },
  {
    title: "Product Operations Lead",
    company: "QuintoAndar",
    location: "São Paulo (híbrido)",
    match: "88% de aderência",
    salary: "R$ 13k - 15k",
  },
];

const jobAlerts = [
  {
    title: "Produto Sênior",
    frequency: "Diário",
    matches: 8,
  },
  {
    title: "Product Operations",
    frequency: "3x por semana",
    matches: 5,
  },
];

const subscription = {
  plan: "Premium",
  renewal: "Renova em 05 jan",
  highlights: [
    "Automação ilimitada em plataformas parceiras",
    "Currículos otimizados por IA sem limites",
    "Alertas diários de vagas alinhadas",
  ],
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-10 pb-16">
      <section
        id="analytics"
        className="grid gap-4 md:grid-cols-3"
      >
        {stats.map((stat) => (
          <article
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
              {stat.title}
            </p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{stat.value}</p>
            <p className="mt-2 text-sm text-emerald-600">{stat.trend}</p>
            <p className="mt-3 text-xs text-slate-500">{stat.caption}</p>
          </article>
        ))}
      </section>

      <section
        id="candidaturas"
        className="grid gap-6 lg:grid-cols-[1.6fr_1fr]"
      >
        <article className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
                Próximas ações
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">
                Ferramentas da Prenta priorizam suas entregas
              </h2>
            </div>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
              Ver pipeline completo
            </button>
          </div>
          <ul className="space-y-3 text-sm text-slate-600">
            {activity.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.description}</p>
              </li>
            ))}
          </ul>
        </article>
        <article
          id="assinatura"
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Assinatura ativa
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              Plano {subscription.plan}
            </h2>
            <p className="text-xs text-slate-500">{subscription.renewal}</p>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {subscription.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-2xl bg-slate-50/80 px-4 py-3"
              >
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="w-full rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400">
            Gerenciar assinatura
          </button>
        </article>
      </section>

      <section
        id="vagas"
        className="grid gap-6 lg:grid-cols-[1.4fr_1fr]"
      >
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
                Vagas salvas
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">
                Aplicações quentes desta semana
              </h2>
            </div>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
              Ver todas as vagas
            </button>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {savedJobs.map((job) => (
              <li
                key={job.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{job.title}</p>
                    <p className="text-xs text-slate-500">
                      {job.company} • {job.location}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">{job.match}</span>
                </div>
                <p className="mt-2 text-xs text-slate-500">{job.salary}</p>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
            Alertas inteligentes
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">
            Personalize sua prospecção
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {jobAlerts.map((alert) => (
              <li
                key={alert.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">{alert.title}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {alert.frequency} • {alert.matches} novas correspondências
                </p>
              </li>
            ))}
          </ul>
          <button className="mt-4 w-full rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
            Ajustar preferências
          </button>
        </article>
      </section>

      <section
        id="curriculos"
        className="grid gap-6 lg:grid-cols-[1.2fr_1fr]"
      >
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
                Currículos
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">
                Versionamento inteligente
              </h2>
            </div>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
              Novo currículo
            </button>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {resumeVersions.map((resume) => (
              <li
                key={resume.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{resume.name}</span>
                  <span className="text-xs text-slate-500">{resume.updatedAt}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{resume.focus}</p>
              </li>
            ))}
          </ul>
        </article>
        <article
          id="kits"
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
            Kits de aplicação
          </p>
          <h2 className="text-xl font-semibold text-slate-900">Ações rápidas</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {applicationKits.map((action) => (
              <li
                key={action.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                <p className="mt-1 text-xs text-slate-500">{action.description}</p>
                <button className="mt-3 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
                  {action.cta}
                </button>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm shadow-sm" id="preferencias">
        <div className="flex flex-col gap-4 text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Refinar perfil
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              Ajuste seu questionário para novas recomendações
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Pequenas mudanças de foco atualizam automações, alertas e currículos em segundos.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
          >
            Atualizar preferências
          </Link>
        </div>
      </section>
    </div>
  );
}
