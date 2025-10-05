import Link from "next/link";

const steps = [
  {
    title: "Cadastro inteligente",
    description:
      "Crie sua conta em minutos e centralize currículos, portfolios e preferências em um só lugar.",
  },
  {
    title: "Questionário dinâmico",
    description:
      "Entendemos seu momento profissional para ajustar candidaturas, alertas e recomendações.",
  },
  {
    title: "Candidaturas automáticas",
    description:
      "Aplicamos para você em plataformas externas reaproveitando todos os seus dados.",
  },
  {
    title: "Resultados mensuráveis",
    description:
      "Acompanhe entrevistas, taxas de resposta e compare ofertas com sua pretensão salarial.",
  },
];

const benefits = [
  {
    title: "Automação completa",
    description:
      "Integrações com LinkedIn, Gupy, Glassdoor e comunidades selecionadas para não perder nenhuma vaga relevante.",
  },
  {
    title: "Currículos sob medida",
    description:
      "Gere versões otimizadas por IA para cada candidatura e destaque seus resultados com precisão.",
  },
  {
    title: "Kits de aplicação",
    description:
      "Modelos de cover letters, e-mails e respostas prontas para acelerar follow-ups e entrevistas.",
  },
  {
    title: "Insights acionáveis",
    description:
      "Compare pretensão e propostas, visualize o funil e descubra os pontos que merecem foco.",
  },
];

const testimonials = [
  {
    name: "Ana Ribeiro",
    role: "Gerente de Produto",
    quote:
      "Em duas semanas com a Prenta eu já tinha entrevistas marcadas. As automações me poupam horas toda semana.",
  },
  {
    name: "Diego Martins",
    role: "Analista de Dados",
    quote:
      "O questionário inicial foi certeiro para entender minha senioridade e ajustar o foco das candidaturas.",
  },
  {
    name: "Luiza Souza",
    role: "UX Researcher",
    quote:
      "Os relatórios me ajudaram a negociar salário com segurança. Finalmente tenho visibilidade real do funil.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 -top-[480px] h-[960px] bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.18),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-[-40%] w-[60%] bg-[radial-gradient(circle,_rgba(236,233,254,0.6),_transparent_60%)] blur-3xl" />

      <header className="relative border-b border-white/60 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
            Prenta
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="#como-funciona" className="transition hover:text-slate-900">
              Como funciona
            </Link>
            <Link href="#beneficios" className="transition hover:text-slate-900">
              Benefícios
            </Link>
            <Link href="#depoimentos" className="transition hover:text-slate-900">
              Depoimentos
            </Link>
          </nav>
          <div className="flex items-center gap-3 text-sm font-medium">
            <Link
              href="/register"
              className="rounded-full border border-indigo-200/80 bg-white/70 px-4 py-2 text-indigo-600 shadow-sm transition hover:border-indigo-300 hover:bg-white"
            >
              Criar conta
            </Link>
            <Link
              href="/login"
              className="hidden rounded-full bg-indigo-500 px-4 py-2 text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400 md:inline-block"
            >
              Entrar
            </Link>
          </div>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 lg:flex-row lg:items-center">
          <div className="flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm">
              Sua nova assistente de carreira
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Candidaturas automáticas, currículos inteligentes e insights para acelerar sua próxima contratação.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-600">
              A Prenta combina IA, automação e dados para conectar você às vagas certas, reduzir o tempo de busca e aumentar sua taxa de respostas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
              >
                Começar agora
              </Link>
              <Link
                href="#como-funciona"
                className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600"
              >
                Ver como funciona
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 text-sm text-slate-600 sm:grid-cols-4">
              <div className="rounded-xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <dt className="font-semibold text-slate-900">Automação</dt>
                <dd>Candidaturas em múltiplas plataformas</dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <dt className="font-semibold text-slate-900">Currículos IA</dt>
                <dd>Versões personalizadas para cada vaga</dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <dt className="font-semibold text-slate-900">Analytics</dt>
                <dd>Funil completo de resultados</dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <dt className="font-semibold text-slate-900">Segurança</dt>
                <dd>Armazenamento seguro de dados e arquivos</dd>
              </div>
            </dl>
          </div>
          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute inset-0 -top-8 rounded-full bg-indigo-100/70 blur-3xl" />
            <div className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-sm text-slate-700 shadow-xl shadow-indigo-100/70 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-indigo-500">
                  Dashboard Prenta
                </span>
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Preview
                </span>
              </div>
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.3em] text-indigo-400">
                    Candidaturas
                  </p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-4xl font-semibold text-slate-900">27</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-600">
                      +6 esta semana
                    </span>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Taxa de resposta
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">38%</p>
                    <p className="mt-1 text-xs text-slate-500">
                      +12% vs. mês anterior
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Pretensão x ofertas
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      Faixa desejada de R$ 8k - R$ 11k
                    </p>
                    <p className="mt-1 text-xs text-emerald-500">
                      4 ofertas alinhadas na última semana
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo-500">
                    Próxima ação
                  </p>
                  <p className="mt-2 text-sm text-slate-700">
                    Atualize o currículo "Produto" com resultados da sua última entrega para turbinar a próxima candidatura.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="border-t border-white/70 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Como funciona
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Um fluxo guiado do cadastro aos resultados.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-md shadow-indigo-100/60 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-indigo-500/10 text-lg font-semibold text-indigo-600">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="border-t border-white/70 bg-slate-50/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Benefícios
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Diferenciais que elevam sua busca por vagas.
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-md shadow-indigo-100/40 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                >
                  <h3 className="text-xl font-semibold text-slate-900">{benefit.title}</h3>
                  <p className="mt-3 text-sm text-slate-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="depoimentos" className="border-t border-white/70 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Prova social
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Profissionais reais, resultados concretos.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-indigo-100/50"
                >
                  <blockquote className="text-sm text-slate-600">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-semibold text-slate-900">
                    {testimonial.name}
                    <span className="block text-xs font-medium text-indigo-500">
                      {testimonial.role}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/70 bg-gradient-to-r from-indigo-100/70 via-white/80 to-sky-100/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Pronto para destravar sua busca por vagas?
            </h2>
            <p className="max-w-2xl text-sm text-slate-600">
              Comece grátis e evolua para o plano premium quando quiser candidaturas automáticas ilimitadas, currículos gerados por IA e alertas personalizados.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
              >
                Criar conta gratuita
              </Link>
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:border-indigo-200 hover:text-indigo-500"
              >
                Já tenho conta
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Prenta. Todos os direitos reservados.</span>
          <div className="flex gap-4">
            <Link href="#beneficios" className="transition hover:text-indigo-600">
              Recursos
            </Link>
            <Link href="#depoimentos" className="transition hover:text-indigo-600">
              Stories
            </Link>
            <Link href="mailto:contato@prenta.com" className="transition hover:text-indigo-600">
              contato@prenta.com
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
