"use client"

import { Users, Building2, Store, Accessibility } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCiviaStore, type UserRole } from "@/lib/store"

const roles: { id: UserRole; label: string; icon: typeof Users }[] = [
  { id: "citizen", label: "Sou Cidadão", icon: Users },
  { id: "government", label: "Painel da Prefeitura", icon: Building2 },
  { id: "commerce", label: "Sou um Comércio", icon: Store },
]

export function CiviaHeader() {
  const { currentRole, setCurrentRole } = useCiviaStore()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Accessibility className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-foreground">InfraCity</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Governança Urbana
            </span>
          </div>
        </div>

        {/* Role Switcher */}
        <nav className="flex items-center rounded-xl bg-muted/50 p-1" role="tablist" aria-label="Selecionar visão">
          {roles.map((role) => {
            const Icon = role.icon
            const isActive = currentRole === role.id
            return (
              <button
                key={role.id}
                onClick={() => setCurrentRole(role.id)}
                role="tab"
                aria-selected={isActive}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{role.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Empty right section for balance */}
        <div className="w-10 lg:w-auto" />
      </div>
    </header>
  )
}
