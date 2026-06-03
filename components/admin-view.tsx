"use client"

import { 
  AlertTriangle, 
  Users, 
  Truck, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronRight,
  MoreHorizontal,
  Leaf,
  Thermometer,
  Droplets,
  Wind,
  Building,
  Wrench,
  TrafficCone,
  Lightbulb,
  Trees
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// KPI data
const kpis = [
  { 
    label: "Relatórios Ativos", 
    value: "847", 
    change: "+12%", 
    trend: "up" as const,
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/20"
  },
  { 
    label: "Triagens Urgentes", 
    value: "23", 
    change: "-8%", 
    trend: "down" as const,
    icon: Users,
    color: "text-accent",
    bgColor: "bg-accent/20"
  },
  { 
    label: "Equipes em Campo", 
    value: "56", 
    change: "+4%", 
    trend: "up" as const,
    icon: Truck,
    color: "text-primary",
    bgColor: "bg-primary/20"
  },
  { 
    label: "Orçamento Mensal", 
    value: "R$ 2.4M", 
    change: "68% usado", 
    trend: "same" as const,
    icon: DollarSign,
    color: "text-[oklch(0.60_0.15_260)]",
    bgColor: "bg-[oklch(0.60_0.15_260)]/20"
  },
]

// Heatmap data for city bottlenecks
const heatmapAreas = [
  { name: "Centro", severity: 95, issues: 156 },
  { name: "Paulista", severity: 82, issues: 98 },
  { name: "Pinheiros", severity: 68, issues: 72 },
  { name: "Moema", severity: 45, issues: 34 },
  { name: "Santana", severity: 58, issues: 45 },
  { name: "Tatuapé", severity: 72, issues: 67 },
]

// Green interventions simulation
const greenInterventions = [
  { 
    name: "Corredor Verde Paulista",
    impact: "Redução de 15% na temperatura local",
    cost: "R$ 1.2M",
    icon: Trees,
    status: "planned"
  },
  { 
    name: "Jardins de Chuva - Centro",
    impact: "25% menos alagamentos",
    cost: "R$ 800K",
    icon: Droplets,
    status: "in_progress"
  },
  { 
    name: "Iluminação Solar - Lapa",
    impact: "40% economia energética",
    cost: "R$ 350K",
    icon: Lightbulb,
    status: "completed"
  },
]

// Department task boards
const departments = [
  {
    name: "Secretaria de Obras",
    icon: Building,
    color: "bg-primary",
    tasks: [
      { title: "Repavimentação Av. Brasil", status: "in_progress", team: "Equipe A", priority: "high" },
      { title: "Calçadas Centro Histórico", status: "pending", team: "Equipe B", priority: "urgent" },
      { title: "Ponte sobre Rio Tietê", status: "in_progress", team: "Equipe C", priority: "medium" },
    ]
  },
  {
    name: "Secretaria de Acessibilidade",
    icon: Users,
    color: "bg-accent",
    tasks: [
      { title: "Rampas Terminal Bandeira", status: "in_progress", team: "Equipe D", priority: "high" },
      { title: "Semáforos Sonoros Paulista", status: "completed", team: "Equipe E", priority: "medium" },
    ]
  },
  {
    name: "Secretaria de Mobilidade",
    icon: TrafficCone,
    color: "bg-[oklch(0.60_0.15_260)]",
    tasks: [
      { title: "Ciclovia Marginal Pinheiros", status: "in_progress", team: "Equipe F", priority: "high" },
      { title: "Sinalização Tátil Metrô", status: "pending", team: "Equipe G", priority: "urgent" },
      { title: "Faixas de Pedestres Centro", status: "pending", team: "Equipe H", priority: "medium" },
    ]
  },
  {
    name: "CET",
    icon: TrafficCone,
    color: "bg-destructive",
    tasks: [
      { title: "Sincronização Semafórica", status: "in_progress", team: "Equipe I", priority: "high" },
      { title: "Radares de Velocidade", status: "completed", team: "Equipe J", priority: "low" },
    ]
  },
  {
    name: "Secretaria do Verde",
    icon: Leaf,
    color: "bg-primary",
    tasks: [
      { title: "Plantio Praça da Sé", status: "pending", team: "Equipe K", priority: "medium" },
      { title: "Poda Emergencial Ipiranga", status: "in_progress", team: "Equipe L", priority: "urgent" },
    ]
  },
]

const priorityColors = {
  urgent: "bg-destructive text-destructive-foreground",
  high: "bg-[oklch(0.60_0.18_25)] text-white",
  medium: "bg-accent text-accent-foreground",
  low: "bg-muted text-muted-foreground"
}

const priorityLabels = {
  urgent: "Urgente",
  high: "Alta",
  medium: "Média",
  low: "Baixa"
}

const statusColors = {
  pending: "border-l-accent",
  in_progress: "border-l-[oklch(0.82_0.15_85)]",
  completed: "border-l-primary"
}

export function AdminView() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Painel Administrativo Municipal</h1>
          <p className="text-muted-foreground">
            Centro de comando para gestão da infraestrutura urbana
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Junho 2026
          </Button>
          <Button size="sm">Gerar Relatório</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{kpi.label}</p>
                    <p className="text-3xl font-bold">{kpi.value}</p>
                    <div className="flex items-center gap-1 text-sm">
                      {kpi.trend === "up" && (
                        <TrendingUp className="h-4 w-4 text-primary" aria-hidden="true" />
                      )}
                      {kpi.trend === "down" && (
                        <TrendingDown className="h-4 w-4 text-primary" aria-hidden="true" />
                      )}
                      <span className={cn(
                        kpi.trend === "up" ? "text-primary" :
                        kpi.trend === "down" ? "text-primary" :
                        "text-muted-foreground"
                      )}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", kpi.bgColor)}>
                    <Icon className={cn("h-6 w-6", kpi.color)} aria-hidden="true" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Analytics section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-destructive" aria-hidden="true" />
              Mapa de Calor - Gargalos Urbanos
            </CardTitle>
            <CardDescription>
              Concentração de problemas por região
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {heatmapAreas.map((area) => (
                <div key={area.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{area.name}</span>
                    <span className="text-muted-foreground">{area.issues} ocorrências</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div 
                      className={cn(
                        "h-full transition-all rounded-full",
                        area.severity >= 80 ? "bg-destructive" :
                        area.severity >= 60 ? "bg-[oklch(0.60_0.18_25)]" :
                        area.severity >= 40 ? "bg-accent" :
                        "bg-primary"
                      )}
                      style={{ width: `${area.severity}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Green interventions simulation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-primary" aria-hidden="true" />
              Simulação de Intervenções Verdes
            </CardTitle>
            <CardDescription>
              Impacto projetado das iniciativas sustentáveis
            </CardDescription>
          </CardHeader>Vila
          <CardContent>
            <div className="space-y-4">
              {greenInterventions.map((intervention) => {
                const Icon = intervention.icon
                return (
                  <div 
                    key={intervention.name}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-medium text-sm truncate">{intervention.name}</h4>
                        <Badge className={cn(
                          "shrink-0",
                          intervention.status === "completed" ? "bg-primary/20 text-primary" :
                          intervention.status === "in_progress" ? "bg-accent/20 text-accent" :
                          "bg-muted text-muted-foreground"
                        )}>
                          {intervention.status === "completed" ? "Concluído" :
                           intervention.status === "in_progress" ? "Em Andamento" :
                           "Planejado"}
                        </Badge>
                      </div>
                      <p className="text-sm text-primary font-medium">{intervention.impact}</p>
                      <p className="text-xs text-muted-foreground">Investimento: {intervention.cost}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department task boards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Coordenação por Departamento</h2>
            <p className="text-sm text-muted-foreground">Gestão de equipes e fluxos de trabalho</p>
          </div>
          <Button variant="outline" size="sm">
            Ver Todos
            <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {departments.map((dept) => {
            const DeptIcon = dept.icon
            return (
              <Card key={dept.name} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", dept.color)}>
                      <DeptIcon className="h-4 w-4 text-white" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-sm font-medium truncate">{dept.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-2">
                  {dept.tasks.map((task, index) => (
                    <div 
                      key={index}
                      className={cn(
                        "rounded-lg border border-border bg-muted/30 p-2.5 border-l-4",
                        statusColors[task.status as keyof typeof statusColors]
                      )}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-medium leading-tight">{task.title}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                                <MoreHorizontal className="h-3 w-3" />
                                <span className="sr-only">Mais opções</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                              <DropdownMenuItem>Editar</DropdownMenuItem>
                              <DropdownMenuItem>Atribuir Equipe</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Avatar className="h-5 w-5">
                              <AvatarFallback className="text-[10px] bg-primary/20 text-primary">
                                {task.team.split(' ')[1]}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-[10px] text-muted-foreground">{task.team}</span>
                          </div>
                          <Badge 
                            className={cn(
                              "text-[10px] px-1.5 py-0",
                              priorityColors[task.priority as keyof typeof priorityColors]
                            )}
                          >
                            {priorityLabels[task.priority as keyof typeof priorityLabels]}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Quick stats footer */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Resolução</p>
                <p className="text-2xl font-bold text-primary">87.3%</p>
              </div>
              <Progress value={87.3} className="w-20 h-2" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tempo Médio de Resposta</p>
                <p className="text-2xl font-bold">4.2 dias</p>
              </div>
              <Badge className="bg-primary/20 text-primary">-18%</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Satisfação Cidadã</p>
                <p className="text-2xl font-bold text-primary">4.6/5.0</p>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div 
                    key={star}
                    className={cn(
                      "h-3 w-3 rounded-full",
                      star <= 4 ? "bg-accent" : "bg-muted"
                    )}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
