"use client";

import * as React from "react";
import {
  BriefcaseBusiness,
  FileText,
  Globe2,
  LayoutDashboard,
  Send,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import { usePathname } from "next/navigation";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

const baseData = {
  user: {
    name: "Ana Ribeiro",
    email: "ana.ribeiro@prenta.com",
    avatar: "/avatars/placeholder-user.svg",
  },
  teams: [
    {
      name: "Mercado Brasil",
      logo: BriefcaseBusiness,
      plan: "Plano premium",
    },
    {
      name: "Mercado Internacional",
      logo: Globe2,
      plan: "Exploração",
    },
  ],
  navMain: [
    {
      title: "Visão geral",
      url: "/dashboard",
      icon: LayoutDashboard,
      items: [
        { title: "Resumo", url: "/dashboard" },
        { title: "Analytics", url: "/dashboard#analytics" },
        { title: "Tarefas", url: "/dashboard#tarefas" },
      ],
    },
    {
      title: "Candidaturas",
      url: "/dashboard",
      icon: Send,
      items: [
        { title: "Em andamento", url: "/dashboard#candidaturas" },
        { title: "Automação", url: "/dashboard#automacao" },
      ],
    },
    {
      title: "Vagas & alertas",
      url: "/dashboard",
      icon: Target,
      items: [
        { title: "Buscar vagas", url: "/dashboard#vagas" },
        { title: "Favoritas", url: "/dashboard#favoritas" },
      ],
    },
    {
      title: "Perfil & currículo",
      url: "/onboarding",
      icon: FileText,
      items: [
        { title: "Questionário dinâmico", url: "/onboarding" },
        { title: "Currículos", url: "/dashboard#curriculos" },
        { title: "Kits de aplicação", url: "/dashboard#kits" },
      ],
    },
    {
      title: "Configurações",
      url: "/dashboard",
      icon: Workflow,
      items: [
        { title: "Assinatura", url: "/dashboard#assinatura" },
        { title: "Preferências", url: "/dashboard#preferencias" },
      ],
    },
  ],
  projects: [
    {
      name: "Objetivo: Produto Sênior",
      url: "/dashboard",
      icon: Sparkles,
    },
    {
      name: "Objetivo: Dados Pleno",
      url: "/dashboard",
      icon: Target,
    },
    {
      name: "Objetivo: Internacional",
      url: "/dashboard",
      icon: Globe2,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  const navMain = React.useMemo(() => {
    return baseData.navMain.map((item) => {
      const normalized = item.url.split("#")[0] || "/";
      const isActive =
        pathname === normalized ||
        item.items?.some((sub) => pathname === sub.url.split("#")[0]);

      return {
        ...item,
        isActive,
      };
    });
  }, [pathname]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={baseData.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
        <NavProjects projects={baseData.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={baseData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
