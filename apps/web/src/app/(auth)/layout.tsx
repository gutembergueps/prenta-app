import type { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-slate-50 to-indigo-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.15),_transparent_60%)]" />
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-xl backdrop-blur">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="hidden flex-col gap-6 bg-gradient-to-br from-indigo-500 via-indigo-400 to-sky-400 p-10 text-white lg:flex">
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                Plataforma Prenta
              </span>
              <h1 className="text-3xl font-semibold leading-tight lg:text-4xl">
                Transforme sua busca por vagas com automação inteligente.
              </h1>
              <p className="text-sm text-white/80">
                Crie alertas personalizados, gere currículos por IA e acompanhe o funil completo de candidaturas em um único lugar.
              </p>
              <div className="mt-auto space-y-4 text-sm text-white/90">
                <p>
                  <strong className="font-semibold">✓</strong> Candidaturas automáticas nas principais plataformas.
                </p>
                <p>
                  <strong className="font-semibold">✓</strong> Currículos sob medida para cada vaga.
                </p>
                <p>
                  <strong className="font-semibold">✓</strong> Analytics para planejar próximas ações.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-8 p-8 sm:p-12">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-tight text-indigo-600">Prenta</span>
                <a
                  href="/"
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 transition hover:text-indigo-500"
                >
                  Voltar para o site
                </a>
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
