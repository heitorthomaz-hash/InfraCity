"use client"

import { useState } from "react"
import { 
  ThumbsUp, 
  MapPin, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { 
  useCiviaStore, 
  type Report,
  getCategoryLabel,
  getStatusLabel,
  getStatusStep
} from "@/lib/store"

function ReportCard({ report }: { report: Report }) {
  const { voteReport, setSelectedReportId } = useCiviaStore()
  const [voterId] = useState(() => `user-${Math.random().toString(36).slice(2)}`)
  const hasVoted = report.votedBy.includes(voterId)
  const currentStep = getStatusStep(report.status)

  const getStatusConfig = (status: Report["status"]) => {
    switch (status) {
      case "pending":
        return { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/20" }
      case "validated":
      case "assigned":
      case "scheduled":
        return { icon: Loader2, color: "text-amber-500", bg: "bg-amber-500/20" }
      case "resolved":
        return { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/20" }
    }
  }

  const statusConfig = getStatusConfig(report.status)
  const StatusIcon = statusConfig.icon

  return (
    <Card 
      className="group hover:border-primary/50 transition-all cursor-pointer"
      onClick={() => setSelectedReportId(report.id)}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Vote button */}
          <div className="flex flex-col items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-12 w-12 rounded-xl p-0 flex-col gap-0.5",
                hasVoted && "bg-primary/20 text-primary"
              )}
              onClick={(e) => {
                e.stopPropagation()
                voteReport(report.id, voterId)
              }}
              aria-label={hasVoted ? "Remover apoio" : "Apoiar esta demanda"}
            >
              <ThumbsUp className={cn("h-5 w-5", hasVoted && "fill-current")} />
              <span className="text-xs font-bold">{report.votes}</span>
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="text-[10px]">
                    {getCategoryLabel(report.category)}
                  </Badge>
                  <Badge className={cn("text-[10px]", statusConfig.bg, statusConfig.color)}>
                    <StatusIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                    {getStatusLabel(report.status)}
                  </Badge>
                </div>
                <h3 className="font-medium text-sm leading-tight group-hover:text-primary transition-colors">
                  {report.title}
                </h3>
              </div>
            </div>

            <p className="text-xs text-muted-foreground line-clamp-2">
              {report.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {report.neighborhood}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {new Date(report.createdAt).toLocaleDateString("pt-BR")}
              </span>
              {report.scheduledDate && (
                <span className="flex items-center gap-1 text-primary">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  Agendado: {new Date(report.scheduledDate).toLocaleDateString("pt-BR")}
                </span>
              )}
            </div>

            {/* Progress bar */}
            <div className="flex items-center gap-1 pt-1">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    step <= currentStep ? "bg-primary" : "bg-muted"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function CitizenFeed() {
  const { reports } = useCiviaStore()

  // Sort by votes descending
  const sortedReports = [...reports].sort((a, b) => b.votes - a.votes)

  return (
    <div className="space-y-3 p-4 lg:p-0">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Demandas da Comunidade</h2>
        <Badge variant="secondary" className="text-xs">
          {reports.length} relatórios
        </Badge>
      </div>
      
      <div className="space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
        {sortedReports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  )
}
