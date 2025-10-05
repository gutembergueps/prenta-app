"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-slate-900">Bem-vindo de volta</h2>
        <p className="text-sm text-slate-600">
          Acesse o painel para acompanhar candidaturas, currículos e alertas personalizados.
        </p>
      </div>

      <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700" htmlFor="email">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="voce@exemplo.com"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
            required
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700" htmlFor="password">
              Senha
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="text-xs font-semibold text-indigo-500 transition hover:text-indigo-400"
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="********"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200"
            required
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              className="size-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-400"
            />
            Lembrar sessão
          </label>
          <Link href="/recuperar" className="font-semibold text-indigo-500 transition hover:text-indigo-400">
            Esqueci minha senha
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
        >
          Entrar
        </button>
      </form>

      <p className="text-xs text-slate-500">
        Ainda não tem conta?{" "}
        <Link href="/register" className="font-semibold text-indigo-500 transition hover:text-indigo-400">
          Criar conta gratuita
        </Link>
      </p>
    </div>
  );
}
