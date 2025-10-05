"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type StepOption = {
  value: string;
  label: string;
  helper?: string;
};

type RangeValue = {
  min: number;
  max: number;
};

type AnswerValue = string | string[] | RangeValue;

type BaseStep = {
  id: string;
  title: string;
  description: string;
};

type Step =
  | (BaseStep & {
      type: "single";
      options: StepOption[];
    })
  | (BaseStep & {
      type: "multi";
      options: StepOption[];
      limit?: number;
    })
  | (BaseStep & {
      type: "range";
      min: number;
      max: number;
      step?: number;
      suffix?: string;
    });

const steps: Step[] = [
  {
    id: "status",
    type: "single",
    title: "Qual é o seu status atual?",
    description:
      "Conte para a gente em que momento da carreira você está. Vamos personalizar tudo a partir daqui.",
    options: [
      {
        value: "desempregado",
        label: "Desempregado(a)",
        helper: "Vamos acelerar suas candidaturas.",
      },
      {
        value: "empregado",
        label: "Empregado(a), mas buscando",
        helper: "Perfeito para candidaturas discretas.",
      },
      {
        value: "subutilizado",
        label: "Mal aproveitado(a)",
        helper: "Vamos mirar vagas compatíveis com seu potencial.",
      },
      {
        value: "transicao",
        label: "Em transição de carreira",
        helper: "Conte com kits e currículos específicos.",
      },
    ],
  },
  {
    id: "cargos",
    type: "multi",
    title: "Quais cargos você está buscando?",
    description:
      "Selecione todos os cargos que fazem sentido. Personalizaremos currículos e alertas para cada um.",
    options: [
      { value: "produto", label: "Gestão de Produto" },
      { value: "dados", label: "Analytics / Dados" },
      { value: "ux", label: "UX / Design" },
      { value: "tecnologia", label: "Engenharia / Tech" },
      { value: "marketing", label: "Marketing / Growth" },
      { value: "operacoes", label: "Operações / CX" },
    ],
  },
  {
    id: "experiencia",
    type: "single",
    title: "Qual é o seu nível de experiência?",
    description: "Isso nos ajuda a calibrar as vagas e a linguagem dos currículos.",
    options: [
      { value: "estagio", label: "Estagiário(a)" },
      { value: "junior", label: "Júnior" },
      { value: "pleno", label: "Pleno" },
      { value: "senior", label: "Sênior" },
      { value: "executivo", label: "Liderança / Executivo" },
    ],
  },
  {
    id: "pretensao",
    type: "range",
    title: "Qual é a sua faixa salarial desejada?",
    description:
      "Informe os valores mínimos e ideais para que possamos cruzar com as oportunidades disponíveis.",
    min: 2000,
    max: 30000,
    step: 500,
    suffix: "R$",
  },
  {
    id: "modelo",
    type: "multi",
    title: "Qual o modelo de trabalho ideal?",
    description:
      "Defina o formato preferido. Podemos sugerir combinações híbridas quando fizer sentido.",
    options: [
      { value: "remoto", label: "Remoto" },
      { value: "hibrido", label: "Híbrido" },
      { value: "presencial", label: "Presencial" },
    ],
    limit: 2,
  },
];

const feedbackMessages: Record<string, (value: AnswerValue) => string> = {
  status: (value) => {
    if (typeof value !== "string") return "Estamos juntos nessa jornada!";
    const map: Record<string, string> = {
      desempregado: "O desemprego é difícil, mas vamos destravar oportunidades com automação.",
      empregado: "Impressionante! Vamos encontrar a vaga perfeita sem perder discrição.",
      subutilizado: "Hora de mostrar todo o seu potencial em candidaturas certeiras.",
      transicao: "Transições exigem estratégia. Vamos montar um plano sob medida.",
    };
    return map[value] ?? "Vamos construir o próximo capítulo da sua carreira.";
  },
  experiencia: (value) => {
    if (typeof value !== "string") return "Ótimo!";
    const map: Record<string, string> = {
      estagio: "Vamos destacar seus aprendizados e projetos para o primeiro passo.",
      junior: "A jornada de crescimento merece vagas que acelerem sua evolução.",
      pleno: "Vamos conectar você a desafios com autonomia e impacto.",
      senior: "Preparado para liderar? A Prenta apresenta oportunidades estratégicas.",
      executivo: "Posições de liderança exigem precisão. Conte com nossos insights.",
    };
    return map[value] ?? "Vamos personalizar tudo para você.";
  },
  cargos: (value) => {
    if (!Array.isArray(value) || value.length === 0) return "Selecione ao menos um foco.";
    return "Perfeito! Personalizaremos currículos e alertas para esses cargos.";
  },
  modelo: (value) => {
    if (!Array.isArray(value) || value.length === 0) return "Estamos analisando as melhores combinações.";
    if (value.includes("remoto")) {
      return "Liberdade geográfica desbloqueada. Vamos priorizar vagas remotas.";
    }
    if (value.includes("hibrido")) {
      return "Equilíbrio é tudo. Buscaremos times com flexibilidade real.";
    }
    return "Anotado! Vamos priorizar oportunidades presenciais de alto valor.";
  },
  pretensao: (value) => {
    if (!isRangeValue(value)) return "Vamos alinhar expectativas e ofertas.";
    return `Ok! Vamos buscar vagas entre R$ ${value.min.toLocaleString("pt-BR")} e R$ ${value.max.toLocaleString("pt-BR")}.`;
  },
};

function isRangeValue(value: AnswerValue): value is RangeValue {
  return typeof value === "object" && value !== null && "min" in value && "max" in value;
}

function isStepComplete(step: Step, answer: AnswerValue) {
  if (step.type === "single") {
    return typeof answer === "string" && answer.length > 0;
  }
  if (step.type === "multi") {
    return Array.isArray(answer) && answer.length > 0;
  }
  if (step.type === "range") {
    return (
      isRangeValue(answer) &&
      answer.min >= step.min &&
      answer.max <= step.max &&
      answer.min <= answer.max
    );
  }
  return false;
}

function normalizeInitialAnswers() {
  return steps.reduce<Record<string, AnswerValue>>((acc, step) => {
    if (step.type === "single") {
      acc[step.id] = "";
    } else if (step.type === "multi") {
      acc[step.id] = [];
    } else if (step.type === "range") {
      const stepSize = step.step ?? 1;
      const defaultMin = Math.min(step.min + 2000, step.max);
      const defaultMax = Math.min(step.min + 8000, step.max);
      const roundToStep = (value: number) => Math.round(value / stepSize) * stepSize;
      const minValue = roundToStep(defaultMin);
      const maxValue = roundToStep(Math.max(defaultMax, defaultMin));
      acc[step.id] = { min: minValue, max: maxValue } as RangeValue;
    }
    return acc;
  }, {});
}

export default function OnboardingPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>(() => normalizeInitialAnswers());
  const [finished, setFinished] = useState(false);

  const currentStep = steps[currentStepIndex];
  const progressValue = useMemo(() => {
    const divisor = steps.length;
    const completed = finished ? divisor : currentStepIndex + 1;
    return Math.round((completed / divisor) * 100);
  }, [currentStepIndex, finished]);

  const summary = useMemo(() => {
    return steps.map((step) => {
      const answer = answers[step.id];
      if (step.type === "range" && isRangeValue(answer)) {
        return {
          id: step.id,
          label: step.title,
          value: `R$ ${answer.min.toLocaleString("pt-BR")} - R$ ${answer.max.toLocaleString("pt-BR")}`,
        };
      }
      if (step.type === "multi" && Array.isArray(answer)) {
        const labels = step.options
          .filter((option) => answer.includes(option.value))
          .map((option) => option.label)
          .join(", ");
        return {
          id: step.id,
          label: step.title,
          value: labels || "Não informado",
        };
      }
      if (step.type === "single" && typeof answer === "string") {
        const option = step.options.find((opt) => opt.value === answer);
        return {
          id: step.id,
          label: step.title,
          value: option?.label ?? "Não informado",
        };
      }
      return {
        id: step.id,
        label: step.title,
        value: "Não informado",
      };
    });
  }, [answers]);

  const feedback = !finished
    ? feedbackMessages[currentStep.id]?.(answers[currentStep.id])
    : "Resumo pronto! Esses dados alimentarão suas candidaturas automáticas.";

  const handleOptionClick = (step: Step, option: StepOption) => {
    setAnswers((prev) => {
      const answer = prev[step.id];
      if (step.type === "single") {
        return { ...prev, [step.id]: option.value };
      }
      if (step.type === "multi") {
        const currentValues = Array.isArray(answer) ? [...answer] : [];
        const alreadySelected = currentValues.includes(option.value);

        if (alreadySelected) {
          return {
            ...prev,
            [step.id]: currentValues.filter((value) => value !== option.value),
          };
        }

        if (step.limit && currentValues.length >= step.limit) {
          currentValues.shift();
        }

        return {
          ...prev,
          [step.id]: [...currentValues, option.value],
        };
      }
      return prev;
    });
  };

  const handleRangeChange = (
    step: Extract<Step, { type: "range" }>,
    field: "min" | "max",
    rawValue: number,
  ) => {
    setAnswers((prev) => {
      const current = prev[step.id];
      const parsed = isRangeValue(current)
        ? { ...current }
        : ({ min: step.min, max: step.max } as RangeValue);
      parsed[field] = rawValue;
      if (parsed.min < step.min) parsed.min = step.min;
      if (parsed.max > step.max) parsed.max = step.max;
      if (parsed.min > parsed.max) {
        if (field === "min") {
          parsed.max = parsed.min;
        } else {
          parsed.min = parsed.max;
        }
      }
      return {
        ...prev,
        [step.id]: parsed,
      };
    });
  };

  const goNext = () => {
    if (currentStepIndex === steps.length - 1) {
      setFinished(true);
      return;
    }
    setCurrentStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const goBack = () => {
    if (finished) {
      setFinished(false);
      setCurrentStepIndex(steps.length - 1);
      return;
    }
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const canAdvance = finished || isStepComplete(currentStep, answers[currentStep.id]);

  return (
    <div className="relative flex flex-1 flex-col gap-8 pb-16">
      <div className="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
            Perfil do candidato
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Responda para ativar recomendações inteligentes
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Cada resposta alimenta automações, currículos dinâmicos e alertas personalizados para manter suas candidaturas sempre relevantes.
          </p>
        </div>
        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-indigo-500 to-sky-400 transition-all"
            style={{ width: `${progressValue}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-medium text-slate-500">
          Progresso {progressValue}% • {finished ? "Perfil completo" : `Passo ${currentStepIndex + 1} de ${steps.length}`}
        </p>
      </div>

      {!finished ? (
        <div className="space-y-8 rounded-3xl border border-slate-200/90 bg-white/90 p-8 shadow-md backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
                Passo {currentStepIndex + 1} de {steps.length}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
                {currentStep.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{currentStep.description}</p>
            </div>
            <span className="mt-4 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 sm:mt-0">
              Personalização ativa
            </span>
          </div>

          {currentStep.type !== "range" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {currentStep.options.map((option) => {
                const answer = answers[currentStep.id];
                const selected = Array.isArray(answer)
                  ? answer.includes(option.value)
                  : answer === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleOptionClick(currentStep, option)}
                    className={cn(
                      "rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300",
                      selected
                        ? "border-indigo-300 bg-indigo-50 text-slate-900 shadow-md"
                        : "text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/70"
                    )}
                  >
                    <span className="text-base font-semibold">{option.label}</span>
                    {option.helper ? (
                      <span className="mt-2 block text-xs text-slate-500">{option.helper}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor={`${currentStep.id}-min`}>
                  Valor mínimo desejado
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500">
                    {currentStep.suffix}
                  </span>
                  <input
                    id={`${currentStep.id}-min`}
                    type="number"
                    min={currentStep.min}
                    max={currentStep.max}
                    step={currentStep.step}
                    value={isRangeValue(answers[currentStep.id]) ? answers[currentStep.id].min : currentStep.min}
                    onChange={(event) => handleRangeChange(currentStep, "min", Number(event.target.value))}
                    className="w-full rounded-xl border-none bg-transparent text-lg font-semibold text-slate-900 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor={`${currentStep.id}-max`}>
                  Valor ideal desejado
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500">
                    {currentStep.suffix}
                  </span>
                  <input
                    id={`${currentStep.id}-max`}
                    type="number"
                    min={currentStep.min}
                    max={currentStep.max}
                    step={currentStep.step}
                    value={isRangeValue(answers[currentStep.id]) ? answers[currentStep.id].max : currentStep.max}
                    onChange={(event) => handleRangeChange(currentStep, "max", Number(event.target.value))}
                    className="w-full rounded-xl border-none bg-transparent text-lg font-semibold text-slate-900 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-sm text-indigo-700 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
              Feedback em tempo real
            </span>
            <p className="mt-2">{feedback}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={currentStepIndex === 0}
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canAdvance}
              className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
            >
              {currentStepIndex === steps.length - 1 ? "Concluir" : "Próximo"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8 rounded-3xl border border-emerald-200 bg-emerald-50/80 p-8 shadow-md backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-500">
              Perfil configurado
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              Agora é com a gente. Pronto para o dashboard?
            </h2>
            <p className="mt-2 text-sm text-emerald-700">
              Seus dados alimentarão candidaturas automáticas, currículos personalizados e alertas de vagas alinhados.
            </p>
          </div>
          <div className="grid gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 text-sm text-slate-600 md:grid-cols-2">
            {summary.map((item) => (
              <div key={item.id} className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {item.label}
                </p>
                <p className="text-base font-medium text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-full bg-indigo-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
            >
              Ir para o dashboard
            </Link>
            <button
              type="button"
              onClick={() => {
                setFinished(false);
                setCurrentStepIndex(0);
              }}
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
            >
              Ajustar respostas
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
