"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type WorkModel = "remoto" | "hibrido" | "presencial";
type Status = "desempregado" | "empregado" | "subutilizado" | "transicao";
type Experience = "estagio" | "junior" | "pleno" | "senior" | "executivo";

type FormState = {
  name: string;
  email: string;
  password: string;
  status: Status | "";
  roles: string[];
  experience: Experience | "";
  salaryMin: number;
  salaryIdeal: number;
  salaryMax: number;
  benefits: string[];
  workModel: WorkModel[];
  locationCity: string;
  locationState: string;
  locationCountry: string;
};

const statusOptions: { value: Status; label: string; helper: string }[] = [
  {
    value: "desempregado",
    label: "Estou em transição",
    helper: "Vamos priorizar velocidade e automação para abrir portas.",
  },
  {
    value: "empregado",
    label: "Empregado(a), mas buscando",
    helper: "Ideal para candidaturas discretas e alertas seletivos.",
  },
  {
    value: "subutilizado",
    label: "Mal aproveitado(a)",
    helper: "Vamos mirar vagas com impacto e faixa salarial superior.",
  },
  {
    value: "transicao",
    label: "Mudando de área",
    helper: "Kits de aplicação vão destacar suas sinergias na nova trilha.",
  },
];

const rolesOptions = [
  "Gestão de Produto",
  "Product Operations",
  "Product Marketing",
  "Analytics / Dados",
  "UX / Design",
  "Growth / Marketing",
  "Operações / CX",
];

const benefitsOptions = [
  "Plano de saúde completo",
  "Auxílio home office",
  "Bônus anual",
  "PLR",
  "Flexibilidade de horário",
  "Apoio educacional",
];

const workModelOptions: { value: WorkModel; label: string }[] = [
  { value: "remoto", label: "Remoto" },
  { value: "hibrido", label: "Híbrido" },
  { value: "presencial", label: "Presencial" },
];

const experienceLabels: Record<Experience, string> = {
  estagio: "Estagiário(a)",
  junior: "Júnior",
  pleno: "Pleno",
  senior: "Sênior",
  executivo: "Liderança / Executivo",
};

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    status: "",
    roles: [],
    experience: "",
    salaryMin: 8000,
    salaryIdeal: 10000,
    salaryMax: 12000,
    benefits: [],
    workModel: ["remoto"],
    locationCity: "São Paulo",
    locationState: "SP",
    locationCountry: "Brasil",
  });

  const statusFeedback = useMemo(() => {
    const current = statusOptions.find((option) => option.value === formData.status);
    return current?.helper ?? "Conte-nos sobre seu momento profissional para ativarmos os fluxos corretos.";
  }, [formData.status]);

  const workFeedback = useMemo(() => {
    if (formData.workModel.includes("remoto")) {
      return "Encontraremos vagas com flexibilidade geográfica e ajustes de fuso.";
    }
    if (formData.workModel.includes("hibrido")) {
      return "Vamos priorizar híbridos com cultura forte de colaboração e equilíbrio.";
    }
    if (formData.workModel.includes("presencial")) {
      return "Destacaremos oportunidades presenciais com benefícios atrativos.";
    }
    return "Escolha ao menos um modelo de trabalho para personalizar recomendações.";
  }, [formData.workModel]);

  const summary = useMemo(
    () => [
      {
        label: "Cargos",
        value: formData.roles.length ? formData.roles.join(", ") : "Não informado",
      },
      {
        label: "Experiência",
        value: formData.experience ? experienceLabels[formData.experience as Experience] : "Não informado",
      },
      {
        label: "Pretensão salarial",
        value: `R$ ${formData.salaryMin.toLocaleString("pt-BR")} - R$ ${formData.salaryMax.toLocaleString("pt-BR")} (ideal R$ ${formData.salaryIdeal.toLocaleString("pt-BR")})`,
      },
      {
        label: "Modelo de trabalho",
        value: formData.workModel.length ? formData.workModel.map((item) => workModelOptions.find((opt) => opt.value === item)?.label ?? item).join(", ") : "Não informado",
      },
      {
        label: "Benefícios prioritários",
        value: formData.benefits.length ? formData.benefits.join(", ") : "Não informado",
      },
    ],
    [formData],
  );

  const toggleArrayValue = <T,>(key: keyof FormState, value: T) => {
    setFormData((prev) => {
      const current = Array.isArray(prev[key]) ? (prev[key] as unknown as T[]) : [];
      const exists = current.includes(value);
      const next = exists ? current.filter((item) => item !== value) : [...current, value];
      return {
        ...prev,
        [key]: next,
      };
    });
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="flex flex-1 flex-col gap-10">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-slate-900">Crie sua conta</h2>
        <p className="text-sm text-slate-600">
          Vamos configurar seu perfil para destravar automações, currículos dinâmicos e alertas certeiros.
        </p>
      </div>

      <form className="space-y-10" onSubmit={(event) => event.preventDefault()}>
        <section className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Dados pessoais
            </h3>
            <p className="text-sm text-slate-500">
              Preencha suas informações básicas. Você poderá conectar redes e currículos depois.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                Nome completo
              </label>
              <input
                id="name"
                value={formData.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Maria Ferreira"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="maria@exemplo.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(event) => updateField("password", event.target.value)}
                placeholder="No mínimo 8 caracteres"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Momento profissional
            </h3>
            <p className="text-sm text-slate-500">
              Use essas escolhas para calibrar automações, linguagem dos currículos e sugestões de vagas.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {statusOptions.map((option) => {
              const selected = formData.status === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateField("status", option.value)}
                  className={cn(
                    "h-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition",
                    selected && "border-indigo-300 bg-indigo-50 shadow-md"
                  )}
                >
                  <span className="text-sm font-semibold text-slate-900">{option.label}</span>
                  <span className="mt-2 block text-xs text-slate-500">{option.helper}</span>
                </button>
              );
            })}
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-sm text-indigo-700 shadow-sm">
            {statusFeedback}
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Preferências de atuação
            </h3>
            <p className="text-sm text-slate-500">
              Escolha cargos, experiência, faixa salarial e benefícios que são prioridade para você.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              Cargos desejados
            </span>
            <div className="flex flex-wrap gap-3">
              {rolesOptions.map((role) => {
                const selected = formData.roles.includes(role);
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => toggleArrayValue("roles", role)}
                    className={cn(
                      "rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition",
                      selected && "border-indigo-300 bg-indigo-50 text-indigo-600"
                    )}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              Nível de experiência
            </span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(experienceLabels) as Experience[]).map((experience) => {
                const selected = formData.experience === experience;
                return (
                  <button
                    key={experience}
                    type="button"
                    onClick={() => updateField("experience", experience)}
                    className={cn(
                      "rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition",
                      selected && "border-indigo-300 bg-indigo-50 text-indigo-600"
                    )}
                  >
                    {experienceLabels[experience]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="salaryMin">
                Pretensão mínima (R$)
              </label>
              <input
                id="salaryMin"
                type="number"
                min={0}
                value={formData.salaryMin}
                onChange={(event) => updateField("salaryMin", Number(event.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="salaryIdeal">
                Pretensão ideal (R$)
              </label>
              <input
                id="salaryIdeal"
                type="number"
                min={formData.salaryMin}
                value={formData.salaryIdeal}
                onChange={(event) => updateField("salaryIdeal", Number(event.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="salaryMax">
                Pretensão máxima (R$)
              </label>
              <input
                id="salaryMax"
                type="number"
                min={formData.salaryIdeal}
                value={formData.salaryMax}
                onChange={(event) => updateField("salaryMax", Number(event.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              Benefícios desejados
            </span>
            <div className="flex flex-wrap gap-3">
              {benefitsOptions.map((benefit) => {
                const selected = formData.benefits.includes(benefit);
                return (
                  <button
                    key={benefit}
                    type="button"
                    onClick={() => toggleArrayValue("benefits", benefit)}
                    className={cn(
                      "rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition",
                      selected && "border-indigo-300 bg-indigo-50 text-indigo-600"
                    )}
                  >
                    {benefit}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Onde e como você quer trabalhar?
            </h3>
            <p className="text-sm text-slate-500">
              Defina o modelo ideal e nos conte onde está hoje para personalizarmos alertas.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {workModelOptions.map((option) => {
              const selected = formData.workModel.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleArrayValue("workModel", option.value)}
                  className={cn(
                    "rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition",
                    selected && "border-indigo-300 bg-indigo-50 text-indigo-600"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-sm text-indigo-700 shadow-sm">
            {workFeedback}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="city">
                Cidade
              </label>
              <input
                id="city"
                value={formData.locationCity}
                onChange={(event) => updateField("locationCity", event.target.value)}
                placeholder="São Paulo"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="state">
                Estado
              </label>
              <input
                id="state"
                value={formData.locationState}
                onChange={(event) => updateField("locationState", event.target.value)}
                placeholder="SP"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" htmlFor="country">
                País
              </label>
              <input
                id="country"
                value={formData.locationCountry}
                onChange={(event) => updateField("locationCountry", event.target.value)}
                placeholder="Brasil"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
            Pré-visualização do seu perfil
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {summary.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {item.label}
                </p>
                <p className="text-sm text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <button
          type="submit"
          className="w-full rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
        >
          Criar conta e continuar onboarding
        </button>
      </form>

      <p className="text-xs text-slate-500">
        Já possui conta?{" "}
        <Link href="/login" className="font-semibold text-indigo-500 transition hover:text-indigo-400">
          Entrar
        </Link>
      </p>
    </div>
  );
}
