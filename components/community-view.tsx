"use client"

import { 
  Trophy, 
  Medal, 
  Star, 
  TrendingUp,
  Users,
  MapPin,
  Award,
  Zap,
  Shield,
  Leaf,
  Eye
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface UserBadge {
  id: string
  name: string
  description: string
  icon: React.ElementType
  color: string
  earned: boolean
  progress?: number
}

interface NeighborhoodRanking {
  position: number
  name: string
  score: number
  reports: number
  resolved: number
  trend: "up" | "down" | "same"
}

const userBadges: UserBadge[] = [
  { 
    id: "sidewalk", 
    name: "Inspetor de Calçadas", 
    description: "Reportou 10 problemas em calçadas",
    icon: Eye,
    color: "text-primary",
    earned: true
  },
  { 
    id: "green", 
    name: "Voluntário Verde", 
    description: "Participou de 5 ações de arborização",
    icon: Leaf,
    color: "text-primary",
    earned: true
  },
  { 
    id: "community", 
    name: "Líder Comunitário", 
    description: "50 validações de problemas reportados",
    icon: Users,
    color: "text-accent",
    earned: true
  },
  { 
    id: "active", 
    name: "Cidadão Ativo", 
    description: "30 dias consecutivos de participação",
    icon: Zap,
    color: "text-accent",
    earned: false,
    progress: 73
  },
  { 
    id: "guardian", 
    name: "Guardião da Acessibilidade", 
    description: "100 contribuições validadas",
    icon: Shield,
    color: "text-[oklch(0.60_0.15_260)]",
    earned: false,
    progress: 45
  },
  { 
    id: "pioneer", 
    name: "Pioneiro Digital", 
    description: "Entre os primeiros 100 usuários",
    icon: Star,
    color: "text-accent",
    earned: true
  },
]

const neighborhoodRankings: NeighborhoodRanking[] = [
  { position: 1, name: "Pinheiros", score: 2847, reports: 156, resolved: 134, trend: "up" },
  { position: 2, name: "Vila Madalena", score: 2654, reports: 142, resolved: 128, trend: "up" },
  { position: 3, name: "Consolação", score: 2398, reports: 128, resolved: 112, trend: "same" },
  { position: 4, name: "Moema", score: 2156, reports: 118, resolved: 98, trend: "down" },
  { position: 5, name: "Perdizes", score: 1987, reports: 105, resolved: 89, trend: "up" },
  { position: 6, name: "Lapa", score: 1823, reports: 97, resolved: 82, trend: "same" },
  { position: 7, name: "Santana", score: 1654, reports: 88, resolved: 74, trend: "up" },
  { position: 8, name: "Tatuapé", score: 1521, reports: 81, resolved: 68, trend: "down" },
]

const topContributors = [
  { name: "Maria Santos", points: 1247, avatar: "MS", badges: 6 },
  { name: "João Silva", points: 1123, avatar: "JS", badges: 5 },
  { name: "Ana Costa", points: 987, avatar: "AC", badges: 5 },
  { name: "Pedro Lima", points: 876, avatar: "PL", badges: 4 },
  { name: "Carla Souza", points: 798, avatar: "CS", badges: 4 },
]

function BadgeCard({ badge }: { badge: UserBadge }) {
  const Icon = badge.icon
  
  return (
    <Card className={cn(
      "transition-all",
      badge.earned 
        ? "bg-card hover:border-primary/50" 
        : "bg-muted/30 opacity-70"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            badge.earned ? "bg-primary/20" : "bg-muted"
          )}>
            <Icon className={cn(
              "h-6 w-6",
              badge.earned ? badge.color : "text-muted-foreground"
            )} aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className={cn(
                "font-medium text-sm truncate",
                !badge.earned && "text-muted-foreground"
              )}>
                {badge.name}
              </h3>
              {badge.earned && (
                <Badge variant="secondary" className="bg-primary/20 text-primary text-xs shrink-0">
                  Conquistado
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {badge.description}
            </p>
            {!badge.earned && badge.progress !== undefined && (
              <div className="space-y-1 pt-1">
                <Progress value={badge.progress} className="h-1.5" />
                <p className="text-xs text-muted-foreground">{badge.progress}% completo</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function CommunityView() {
  const earnedBadges = userBadges.filter(b => b.earned).length
  const totalBadges = userBadges.length

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Comunidade e Conquistas</h1>
        <p className="text-muted-foreground">
          Acompanhe suas conquistas e veja o ranking dos bairros mais engajados
        </p>
      </div>

      {/* User stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <Star className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">1.247</p>
                <p className="text-sm text-muted-foreground">Pontos Totais</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <Award className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">{earnedBadges}/{totalBadges}</p>
                <p className="text-sm text-muted-foreground">Conquistas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.60_0.15_260)]/20">
                <MapPin className="h-5 w-5 text-[oklch(0.60_0.15_260)]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">23</p>
                <p className="text-sm text-muted-foreground">Relatórios Enviados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <TrendingUp className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">#42</p>
                <p className="text-sm text-muted-foreground">Ranking Geral</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Badges section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Suas Conquistas</h2>
            <Badge variant="outline">{earnedBadges} de {totalBadges}</Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {userBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        {/* Top contributors */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Top Contribuidores</h2>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {topContributors.map((user, index) => (
                  <div key={user.name} className="flex items-center gap-3 p-3">
                    <span className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                      index === 0 ? "bg-accent text-accent-foreground" :
                      index === 1 ? "bg-muted text-muted-foreground" :
                      index === 2 ? "bg-[oklch(0.55_0.12_45)] text-white" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {index + 1}
                    </span>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs bg-primary/20 text-primary">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.badges} conquistas</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{user.points}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Neighborhood ranking */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Ranking de Bairros</h2>
            <p className="text-sm text-muted-foreground">Bairros com maior engajamento e problemas resolvidos</p>
          </div>
        </div>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider" scope="col">
                      Posição
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider" scope="col">
                      Bairro
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider" scope="col">
                      Pontuação
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell" scope="col">
                      Relatórios
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell" scope="col">
                      Resolvidos
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider" scope="col">
                      Tendência
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {neighborhoodRankings.map((neighborhood) => (
                    <tr key={neighborhood.name} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm",
                          neighborhood.position === 1 ? "bg-accent text-accent-foreground" :
                          neighborhood.position === 2 ? "bg-muted text-foreground" :
                          neighborhood.position === 3 ? "bg-[oklch(0.55_0.12_45)] text-white" :
                          "text-muted-foreground"
                        )}>
                          {neighborhood.position <= 3 ? (
                            <Trophy className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            neighborhood.position
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-medium">{neighborhood.name}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-semibold text-primary">{neighborhood.score.toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap hidden sm:table-cell">
                        {neighborhood.reports}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap hidden md:table-cell">
                        <span className="text-primary">{neighborhood.resolved}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {neighborhood.trend === "up" && (
                          <Badge className="bg-primary/20 text-primary">
                            <TrendingUp className="mr-1 h-3 w-3" aria-hidden="true" />
                            Subindo
                          </Badge>
                        )}
                        {neighborhood.trend === "down" && (
                          <Badge variant="secondary" className="bg-destructive/20 text-destructive">
                            Descendo
                          </Badge>
                        )}
                        {neighborhood.trend === "same" && (
                          <Badge variant="secondary">
                            Estável
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
