"use client"

import { useState } from "react"
import { 
  AlertTriangle, 
  Users, 
  Clock, 
  TrendingUp,
  TrendingDown,
  Calendar,
  Plus,
  Thermometer,
  Building,
  Lightbulb,
  Accessibility,
  Droplets,
  MoreHorizontal,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { 
  useCiviaStore, 
  type Report,
  getCategoryLabel,
  getStatusLabel,
  getDepartmentForCategory
} from "@/lib/store"
import { CiviaMap } from "./map"

// Department configuration
const departments = [
  { id: "sidewalk", name: "Calçadas e Pavimentação", icon: Building, color: "bg-blue-500" },
  { id: "lighting", name: "Iluminação Pública", icon: Lightbulb, color: "bg-amber-500" },
  { id: "ramp", name: "Acessibilidade e Trânsito", icon: Accessibility, color: "bg-emerald-500" },
  { id: "drain", name: "Saneamento Urbano", icon: Droplets, color: "bg-cyan-500" },
]

// Heatmap simulation data
const heatmapAreas = [
  { name: "Centro", severity: 95, issues: 156 },
  { name: "Paulista", severity: 82, issues: 98 },
  { name: "Pinheiros", severity: 68, issues: 72 },
  { name: "Moema", severity: 45, issues: 34 },
  { name: "Santana", severity: 58, issues: 45 },
]

export function GovernmentView() {
  const { 
    reports, 
    publicWorks,
    addPublicWork,
    updateReportStatus,
    heatmapMode,
    toggleHeatmapMode
  } = useCiviaStore()

  const [isWorkModalOpen, setIsWorkModalOpen] = useState(false)
  const [newWork, setNewWork] = useState({
    title: "",
    department: "",
    daysToComplete: 30,
    lat: -23.5505,
    lng: -46.6333,
    radius: 150,
    neighborhood: "Centro",
  })

  // Calculate KPIs
  const activeReports = reports.filter(r => r.status !== "resolved").length
  const avgResolutionTime = "4.2 dias"
  const accessibilityIndex = "78%"
  const resolvedThisMonth = reports.filter(r => r.status === "resolved").length

  // Group reports by department
  const reportsByDepartment = departments.map(dept => ({
    ...dept,
    reports: reports.filter(r => getDepartmentForCategory(r.category) === dept.name),
  }))

  const handleCreateWork = () => {
    if (!newWork.title || !newWork.department) return

    addPublicWork({
      title: newWork.title,
      department: newWork.department,
      daysToComplete: newWork.daysToComplete,
      lat: newWork.lat,
      lng: newWork.lng,
      radius: newWork.radius,
      neighborhood: newWork.neighborhood,
    })

    setIsWorkModalOpen(false)
    setNewWork({
      title: "",
      department: "",
      daysToComplete: 30,
      lat: -23.5505,
      lng: -46.6333,
      radius: 150,
      neighborhood: "Centro",
    })
  }

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-hidden">
      {/* Main content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">Painel da Prefeitura</h1>
            <p className="text-muted-foreground text-sm">
              Centro de comando para gestão da infraestrutura urbana
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant={heatmapMode ? "default" : "outline"} 
              size="sm" 
              className="gap-2"
              onClick={toggleHeatmapMode}
            >
              <Thermometer className="h-4 w-4" />
              {heatmapMode ? "Desativar Heatmap" : "Ativar Heatmap"}
            </Button>
            <Button size="sm" onClick={() => setIsWorkModalOpen(true)}>
              <Plus className="mr-1 h-4 w-4" />
              Nova Obra
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Ocorrências Ativas</p>
                  <p className="text-3xl font-bold">{activeReports}</p>
                  <div className="flex items-center gap-1 text-xs">
                    <TrendingUp className="h-3 w-3 text-destructive" />
                    <span className="text-destructive">+12% este mês</span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/20">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Tempo Médio de Resolução</p>
                  <p className="text-3xl font-bold">{avgResolutionTime}</p>
                  <div className="flex items-center gap-1 text-xs">
                    <TrendingDown className="h-3 w-3 text-primary" />
                    <span className="text-primary">-18% vs mês anterior</span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">
                  <Clock className="h-5 w-5 text-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Índice de Acessibilidade</p>
                  <p className="text-3xl font-bold">{accessibilityIndex}</p>
                  <Progress value={78} className="h-1.5 mt-2" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                  <Accessibility className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Resolvidos Este Mês</p>
                  <p className="text-3xl font-bold">{resolvedThisMonth}</p>
                  <div className="flex items-center gap-1 text-xs">
                    <CheckCircle2 className="h-3 w-3 text-primary" />
                    <span className="text-primary">Meta: 10</span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Heatmap simulation */}
        {heatmapMode && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Thermometer className="h-5 w-5 text-destructive" />
                Mapa de Calor - Densidade de Problemas
              </CardTitle>
              <CardDescription>
                Visualização das áreas com maior concentração de ocorrências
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
                          area.severity >= 60 ? "bg-amber-500" :
                          area.severity >= 40 ? "bg-amber-400" :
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
        )}

        {/* Triaging Queue Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Fila de Triagem Automatizada</CardTitle>
            <CardDescription>
              Ocorrências roteadas automaticamente por departamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Problema</TableHead>
                  <TableHead>Bairro</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Apoios</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.filter(r => r.status !== "resolved").slice(0, 10).map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium text-sm">
                      {report.title}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {report.neighborhood}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {getDepartmentForCategory(report.category)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-primary">{report.votes}</span>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary"
                        className={cn(
                          "text-xs",
                          report.status === "pending" && "bg-destructive/20 text-destructive",
                          (report.status === "validated" || report.status === "assigned") && "bg-amber-500/20 text-amber-600",
                          report.status === "scheduled" && "bg-blue-500/20 text-blue-600"
                        )}
                      >
                        {getStatusLabel(report.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Ações</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={() => updateReportStatus(report.id, "validated")}
                          >
                            Validar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => updateReportStatus(
                              report.id, 
                              "assigned",
                              getDepartmentForCategory(report.category)
                            )}
                          >
                            Designar ao Departamento
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => updateReportStatus(report.id, "scheduled")}
                          >
                            Agendar Obra
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => updateReportStatus(report.id, "resolved")}
                            className="text-primary"
                          >
                            Marcar como Resolvido
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Active Public Works */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Obras em Andamento</CardTitle>
            <CardDescription>
              {publicWorks.length} obras ativas no município
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              {publicWorks.map((work) => {
                const startDate = new Date(work.startDate)
                const daysElapsed = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24))
                const progress = Math.min((daysElapsed / work.daysToComplete) * 100, 100)
                const deadline = new Date(startDate.getTime() + work.daysToComplete * 24 * 60 * 60 * 1000)

                return (
                  <div 
                    key={work.id}
                    className="rounded-lg border border-border bg-muted/30 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-sm">{work.title}</h4>
                        <p className="text-xs text-muted-foreground">{work.department}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-amber-500/20 text-amber-600">
                        Em Execução
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="font-medium">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      Prazo: {deadline.toLocaleDateString("pt-BR")}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map sidebar */}
      <div className="hidden xl:block w-[500px] border-l border-border">
        <CiviaMap />
      </div>

      {/* New Work Modal */}
      <Dialog open={isWorkModalOpen} onOpenChange={setIsWorkModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Planejar Nova Obra</DialogTitle>
            <DialogDescription>
              Criar uma nova zona de obra pública no mapa
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="workTitle">Título da Obra</Label>
              <Input
                id="workTitle"
                value={newWork.title}
                onChange={(e) => setNewWork({ ...newWork, title: e.target.value })}
                placeholder="Ex: Revitalização da Praça Central"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="workDept">Departamento Responsável</Label>
              <Select
                value={newWork.department}
                onValueChange={(value) => setNewWork({ ...newWork, department: value })}
              >
                <SelectTrigger id="workDept">
                  <SelectValue placeholder="Selecione o departamento" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.name}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="workDays">Dias para Conclusão</Label>
              <Input
                id="workDays"
                type="number"
                value={newWork.daysToComplete}
                onChange={(e) => setNewWork({ ...newWork, daysToComplete: parseInt(e.target.value) || 30 })}
                min={1}
                max={365}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsWorkModalOpen(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleCreateWork}
              disabled={!newWork.title || !newWork.department}
            >
              Criar Obra
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
