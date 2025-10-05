import type { ReactNode } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { NavUser } from "@/components/nav-user";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function AppLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-gradient-to-br from-white via-slate-50 to-slate-100">
        <header className="sticky top-0 z-20 flex flex-col border-b border-slate-200/80 bg-white/80 backdrop-blur">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <SidebarTrigger className="text-slate-500 hover:text-slate-900" />
              <div className="hidden text-xs uppercase tracking-[0.3em] text-indigo-500 sm:inline">
                Prenta Platform
              </div>
            </div>
            <NavUser
              user={{
                name: "Ana Ribeiro",
                email: "ana.ribeiro@prenta.com",
                avatar: "/avatars/placeholder-user.svg",
              }}
            />
          </div>
          <Separator className="bg-slate-200/70" />
          <div className="mx-auto flex w-full max-w-5xl items-center px-6 py-3">
            <Breadcrumb>
              <BreadcrumbList className="text-xs text-slate-500">
                <BreadcrumbItem>
                  <BreadcrumbLink href="/dashboard">Área autenticada</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
