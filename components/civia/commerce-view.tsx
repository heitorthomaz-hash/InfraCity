"use client"

import { useState } from "react"
import { 
  Store, 
  CheckCircle2, 
  Award,
  MapPin,
  Sparkles,
  DoorOpen,
  Bath,
  Footprints,
  HandHelping
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useCiviaStore, type AccessibleBusiness } from "@/lib/store"
import { CiviaMap } from "./map"
import Confetti from "react-confetti"

const checklistItems = [
  {
    id: "facilAccess" as const,
    label: "Acesso Facilitado",
    description: "Rampa ou entrada nivelada",
    icon: DoorOpen,
  },
  {
    id: "inclusiveBathroom" as const,
    label: "Sanitário Inclusivo",
    description: "Barras de apoio e área de giro",
    icon: Bath,
  },
  {
    id: "tactileSignage" as const,
    label: "Sinalização Tátil",
    description: "Piso tátil direcional e de alerta",
    icon: Footprints,
  },
  {
    id: "extendedService" as const,
    label: "Atendimento Ampliado",
    description: "Cardápios em Braille ou equipe capacitada em Libras",
    icon: HandHelping,
  },
]

function BusinessCard({ business }: { business: AccessibleBusiness }) {
  return (
    <Card className={cn(
      "transition-all",
      business.certified && "border-amber-500/50 bg-gradient-to-br from-amber-500/5 to-amber-600/5"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            business.certified 
              ? "bg-gradient-to-br from-amber-400 to-amber-600" 
              : "bg-muted"
          )}>
            <Store className={cn(
              "h-6 w-6",
              business.certified ? "text-white" : "text-muted-foreground"
            )} />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm">{business.name}</h3>
                <p className="text-xs text-muted-foreground">{business.type}</p>
              </div>
              {business.certified && (
                <Badge className="bg-gradient-to-r from-amber-400 to-amber-600 text-white shrink-0">
                  <Award className="mr-1 h-3 w-3" />
                  Certificado
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {business.neighborhood}
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {Object.entries(business.checklist).map(([key, value]) => (
                <div
                  key={key}
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                    value ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  )}
                >
                  {value ? "✓" : "○"}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AccessibilityAudit() {
  const { businesses, updateBusinessChecklist } = useCiviaStore()
  const [showConfetti, setShowConfetti] = useState(false)
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null)
  
  // Get a non-certified business for the audit
  const auditableBusiness = businesses.find(b => !b.certified) || businesses[0]
  const currentChecklist = auditableBusiness?.checklist || {
    facilAccess: false,
    inclusiveBathroom: false,
    tactileSignage: false,
    extendedService: false,
  }

  const handleChecklistChange = (key: keyof typeof currentChecklist, checked: boolean) => {
    if (!auditableBusiness) return

    const newChecklist = { ...currentChecklist, [key]: checked }
    const allChecked = Object.values(newChecklist).every(Boolean)

    updateBusinessChecklist(auditableBusiness.id, newChecklist)

    if (allChecked && !auditableBusiness.certified) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
    }
  }

  const certifiedCount = businesses.filter(b => b.certified).length

  return (
    <div className="space-y-6">
      {showConfetti && (
        <Confetti
          width={typeof window !== "undefined" ? window.innerWidth : 1200}
          height={typeof window !== "undefined" ? window.innerHeight : 800}
          recycle={false}
          numberOfPieces={500}
          colors={["#fbbf24", "#f59e0b", "#d97706", "#10b981", "#059669"]}
        />
      )}

      <Card className="border-2 border-dashed border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-5 w-5 text-primary" />
            Auditoria de Acessibilidade
          </CardTitle>
          <CardDescription>
            Complete a checklist para obter o Selo Civia de Acessibilidade
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {auditableBusiness && (
            <div className="rounded-lg bg-card p-3 border border-border">
              <p className="text-sm font-medium">{auditableBusiness.name}</p>
              <p className="text-xs text-muted-foreground">{auditableBusiness.type} • {auditableBusiness.neighborhood}</p>
            </div>
          )}

          <div className="space-y-3">
            {checklistItems.map((item) => {
              const Icon = item.icon
              const isChecked = currentChecklist[item.id]
              
              return (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-start gap-3 rounded-lg border p-3 transition-all cursor-pointer",
                    isChecked 
                      ? "border-primary bg-primary/10" 
                      : "border-border hover:border-primary/50"
                  )}
                  onClick={() => handleChecklistChange(item.id, !isChecked)}
                >
                  <Checkbox
                    id={item.id}
                    checked={isChecked}
                    onCheckedChange={(checked) => handleChecklistChange(item.id, !!checked)}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <Label 
                      htmlFor={item.id} 
                      className="text-sm font-medium cursor-pointer"
                    >
                      {item.label}
                    </Label>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <Icon className={cn(
                    "h-5 w-5 shrink-0",
                    isChecked ? "text-primary" : "text-muted-foreground"
                  )} />
                </div>
              )
            })}
          </div>

          {auditableBusiness?.certified && (
            <div className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-amber-400/20 to-amber-600/20 p-4">
              <Award className="h-8 w-8 text-amber-500" />
              <div>
                <p className="font-bold text-amber-600">Parabéns!</p>
                <p className="text-sm text-muted-foreground">
                  Seu estabelecimento recebeu o Selo Civia de Acessibilidade
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function CommerceView() {
  const { businesses } = useCiviaStore()
  const certifiedBusinesses = businesses.filter(b => b.certified)

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-hidden">
      {/* Main content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Sou um Comércio</h1>
          <p className="text-muted-foreground text-sm">
            Certifique seu estabelecimento e faça parte da rede de comércios acessíveis
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">
                  <Award className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{certifiedBusinesses.length}</p>
                  <p className="text-xs text-muted-foreground">Comércios Certificados</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{businesses.length}</p>
                  <p className="text-xs text-muted-foreground">Total Cadastrados</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {Math.round((certifiedBusinesses.length / businesses.length) * 100)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Taxa de Certificação</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Section */}
        <AccessibilityAudit />

        {/* Business Directory */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Diretório de Comércios</h2>
              <p className="text-sm text-muted-foreground">
                Estabelecimentos verificados com selo de acessibilidade
              </p>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      </div>

      {/* Map sidebar */}
      <div className="hidden xl:block w-[500px] border-l border-border">
        <CiviaMap />
      </div>
    </div>
  )
}
