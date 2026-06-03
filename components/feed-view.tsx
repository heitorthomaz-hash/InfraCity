"use client"

import { useState } from "react"
import { 
  ThumbsUp, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MapPin,
  Building2,
  ChevronRight,
  Filter
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface Issue {
  id: number
  title: string
  neighborhood: string
  upvotes: number
  comments: number
  status: "pending" | "in_progress" | "resolved"
  department: string
  createdAt: string
  expectedDate: string
  category: string
}

const issues: Issue[] = [
  {
    id: 1,
    title: "Calçada danificada impede passagem de cadeirantes",
    neighborhood: "Centro",
    upvotes: 47,
    comments: 12,
    status: "in_progress",
    department: "Secretaria de Obras",
    createdAt: "28/05/2026",
    expectedDate: "15/06/2026",
    category: "Calçada"
  },
  {
    id: 2,
    title: "Ausência de rampa de acesso na Praça Municipal",
    neighborhood: "República",
    upvotes: 89,
    comments: 23,
    status: "pending",
    department: "Secretaria de Acessibilidade",
    createdAt: "25/05/2026",
    expectedDate: "Aguardando análise",
    category: "Rampa"
  },
  {
    id: 3,
    title: "Semáforo sonoro defeituoso na Av. Paulista",
    neighborhood: "Bela Vista",
    upvotes: 156,
    comments: 45,
    status: "resolved",
    department: "CET",
    createdAt: "10/05/2026",
    expectedDate: "Concluído em 01/06/2026",
    category: "Sinalização"
  },
  {
    id: 4,
    title: "Buraco na ciclovia da Marginal Pinheiros",
    neighborhood: "Pinheiros",
    upvotes: 234,
    comments: 67,
    status: "in_progress",
    department: "Secretaria de Mobilidade",
    createdAt: "20/05/2026",
    expectedDate: "10/06/2026",
    category: "Via"
  },
  {
    id: 5,
    title: "Falta de sinalização tátil no terminal de ônibus",
    neighborhood: "Lapa",
    upvotes: 78,
    comments: 19,
    status: "pending",
    department: "SPTrans",
    createdAt: "01/06/2026",
    expectedDate: "Em triagem",
    category: "Sinalização"
  },
  {
    id: 6,
    title: "Piso irregular na estação de metrô",
    neighborhood: "Sé",
    upvotes: 312,
    comments: 89,
    status: "resolved",
    department: "Metrô SP",
    createdAt: "15/04/2026",
    expectedDate: "Concluído em 20/05/2026",
    category: "Piso"
  },
]

const statusConfig = {
  pending: {
    label: "Pendente",
    color: "bg-accent text-accent-foreground",
    icon: AlertCircle,
    step: 1
  },
  in_progress: {
    label: "Em Andamento",
    color: "bg-[oklch(0.82_0.15_85)] text-[oklch(0.15_0.01_85)]",
    icon: Clock,
    step: 2
  },
  resolved: {
    label: "Resolvido",
    color: "bg-primary text-primary-foreground",
    icon: CheckCircle2,
    step: 3
  }
}

function IssueCard({ issue }: { issue: Issue }) {
  const [upvoted, setUpvoted] = useState(false)
  const config = statusConfig[issue.status]
  const StatusIcon = config.icon

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Upvote section */}
          <div className="flex flex-col items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-10 w-10 rounded-full p-0",
                upvoted && "bg-primary/20 text-primary"
              )}
              onClick={() => setUpvoted(!upvoted)}
              aria-label={upvoted ? "Remover voto" : "Votar"}
            >
              <ThumbsUp className={cn("h-5 w-5", upvoted && "fill-current")} />
            </Button>
            <span className={cn(
              "text-sm font-semibold",
              upvoted && "text-primary"
            )}>
              {upvoted ? issue.upvotes + 1 : issue.upvotes}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {issue.category}
                </Badge>
                <Badge className={config.color}>
                  <StatusIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                  {config.label}
                </Badge>
              </div>
              <h3 className="font-medium leading-tight group-hover:text-primary transition-colors">
                {issue.title}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {issue.neighborhood}
                </span>
                <span className="flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {issue.department}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {issue.comments} comentários
                </span>
              </div>
            </div>

            {/* Progress timeline */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Reportado em {issue.createdAt}</span>
                <span className="font-medium">{issue.expectedDate}</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex-1 flex items-center">
                    <div
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors",
                        step <= config.step ? "bg-primary" : "bg-muted"
                      )}
                    />
                    {step < 3 && <div className="w-1" />}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Pendente</span>
                <span>Em Progresso</span>
                <span>Resolvido</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="hidden sm:flex items-center">
            <Button variant="ghost" size="icon" className="text-muted-foreground" aria-label="Ver detalhes">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function FeedView() {
  const pendingCount = issues.filter(i => i.status === "pending").length
  const inProgressCount = issues.filter(i => i.status === "in_progress").length
  const resolvedCount = issues.filter(i => i.status === "resolved").length

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Feed Público de Ocorrências</h1>
        <p className="text-muted-foreground">
          Acompanhe os problemas reportados pela comunidade e o progresso das soluções
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <AlertCircle className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-sm text-muted-foreground">Pendentes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.82_0.15_85)]/20">
                <Clock className="h-5 w-5 text-[oklch(0.82_0.15_85)]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">{inProgressCount}</p>
                <p className="text-sm text-muted-foreground">Em Andamento</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">{resolvedCount}</p>
                <p className="text-sm text-muted-foreground">Resolvidos</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs & Feed */}
      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all">Todos ({issues.length})</TabsTrigger>
            <TabsTrigger value="pending">Pendentes ({pendingCount})</TabsTrigger>
            <TabsTrigger value="in_progress">Em Andamento ({inProgressCount})</TabsTrigger>
            <TabsTrigger value="resolved">Resolvidos ({resolvedCount})</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" aria-hidden="true" />
            Filtrar
          </Button>
        </div>

        <TabsContent value="all" className="space-y-3 mt-4">
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-3 mt-4">
          {issues.filter(i => i.status === "pending").map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </TabsContent>

        <TabsContent value="in_progress" className="space-y-3 mt-4">
          {issues.filter(i => i.status === "in_progress").map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-3 mt-4">
          {issues.filter(i => i.status === "resolved").map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
