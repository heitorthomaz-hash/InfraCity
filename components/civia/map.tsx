"use client"

import dynamic from "next/dynamic"
import { useState, useEffect } from "react"
import { 
  Filter, 
  AlertTriangle, 
  Construction, 
  Store,
  Layers,
  Plus,
  MapPin,
  X,
  Camera,
  CheckCircle2,
  Clock,
  Circle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { 
  useCiviaStore, 
  type Report, 
  type ReportCategory,
  getCategoryLabel,
  getStatusLabel,
  getStatusStep,
  getDepartmentForCategory
} from "@/lib/store"

// Dynamically import map components
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
)
const Circle = dynamic(
  () => import("react-leaflet").then((mod) => mod.Circle),
  { ssr: false }
)
const useMapEvents = dynamic(
  () => import("react-leaflet").then((mod) => mod.useMapEvents),
  { ssr: false }
) as any

type MapFilterKey = "reports" | "publicWorks" | "accessibleCommerce"

const filterOptions: { id: MapFilterKey; label: string; icon: typeof AlertTriangle }[] = [
  { id: "reports", label: "Problemas Relatados", icon: AlertTriangle },
  { id: "publicWorks", label: "Obras da Prefeitura", icon: Construction },
  { id: "accessibleCommerce", label: "Comércios Acessíveis", icon: Store },
]

const categoryOptions: { value: ReportCategory; label: string; icon: string }[] = [
  { value: "sidewalk", label: "Calçada Danificada", icon: "🚧" },
  { value: "ramp", label: "Falta de Rampa", icon: "♿" },
  { value: "lighting", label: "Iluminação Pública Falha", icon: "💡" },
  { value: "drain", label: "Boca de Lobo Obstruída", icon: "🌊" },
]

// Status colors for pins
const getStatusColor = (status: Report["status"]) => {
  switch (status) {
    case "pending":
      return "#ef4444" // Red
    case "validated":
    case "assigned":
    case "scheduled":
      return "#f59e0b" // Amber
    case "resolved":
      return "#10b981" // Green
  }
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  const MapEventsComponent = require("react-leaflet").useMapEvents
  MapEventsComponent({
    click: (e: any) => {
      onMapClick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

export function CiviaMap() {
  const { 
    reports, 
    publicWorks, 
    businesses,
    mapFilters, 
    toggleMapFilter,
    addReport,
    currentRole,
    selectedReportId,
    setSelectedReportId
  } = useCiviaStore()

  const [mapReady, setMapReady] = useState(false)
  const [isReportModalOpen, setIsReportModalOpen] = useState(false)
  const [clickedCoords, setClickedCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory | null>(null)
  const [description, setDescription] = useState("")
  const [L, setL] = useState<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("leaflet").then((leaflet) => {
        setL(leaflet.default)
      })
    }
  }, [])

  const handleMapClick = (lat: number, lng: number) => {
    if (currentRole === "citizen") {
      setClickedCoords({ lat, lng })
      setIsReportModalOpen(true)
    }
  }

  const handleSubmitReport = () => {
    if (!clickedCoords || !selectedCategory) return

    addReport({
      title: getCategoryLabel(selectedCategory),
      description: description || `Problema reportado em ${clickedCoords.lat.toFixed(4)}, ${clickedCoords.lng.toFixed(4)}`,
      category: selectedCategory,
      lat: clickedCoords.lat,
      lng: clickedCoords.lng,
      neighborhood: "Centro", // In a real app, we'd reverse geocode
    })

    // Reset form
    setIsReportModalOpen(false)
    setClickedCoords(null)
    setSelectedCategory(null)
    setDescription("")
  }

  const createCustomIcon = (color: string) => {
    if (!L) return undefined
    return L.divIcon({
      className: "custom-marker",
      html: `<div style="
        background: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    })
  }

  const createBusinessIcon = () => {
    if (!L) return undefined
    return L.divIcon({
      className: "custom-marker",
      html: `<div style="
        background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
      ">♿</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    })
  }

  const selectedReport = reports.find((r) => r.id === selectedReportId)

  return (
    <div className="relative h-full min-h-[400px]">
      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />

      {/* Map */}
      <div className="absolute inset-0">
        <MapContainer
          center={[-23.5550, -46.6560]}
          zoom={14}
          className="h-full w-full"
          whenReady={() => setMapReady(true)}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Map click handler for citizens */}
          {mapReady && currentRole === "citizen" && (
            <MapClickHandler onMapClick={handleMapClick} />
          )}

          {/* Report markers */}
          {mapReady && mapFilters.reports && L && reports.map((report) => (
            <Marker
              key={report.id}
              position={[report.lat, report.lng]}
              icon={createCustomIcon(getStatusColor(report.status))}
              eventHandlers={{
                click: () => setSelectedReportId(report.id),
              }}
            >
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-semibold text-sm">{report.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{report.neighborhood}</p>
                  <Badge className="mt-2 text-xs" variant="secondary">
                    {getStatusLabel(report.status)}
                  </Badge>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Public works zones */}
          {mapReady && mapFilters.publicWorks && publicWorks.map((work) => (
            <Circle
              key={work.id}
              center={[work.lat, work.lng]}
              radius={work.radius}
              pathOptions={{
                color: "#f59e0b",
                fillColor: "#fbbf24",
                fillOpacity: 0.2,
                weight: 2,
              }}
            >
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-semibold text-sm">{work.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{work.department}</p>
                  <p className="text-xs mt-1">
                    <span className="font-medium">Prazo:</span> {work.daysToComplete} dias
                  </p>
                </div>
              </Popup>
            </Circle>
          ))}

          {/* Accessible business markers */}
          {mapReady && mapFilters.accessibleCommerce && L && businesses.filter(b => b.certified).map((business) => (
            <Marker
              key={business.id}
              position={[business.lat, business.lng]}
              icon={createBusinessIcon()}
            >
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-semibold text-sm">{business.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{business.type} • {business.neighborhood}</p>
                  <Badge className="mt-2 bg-amber-500/20 text-amber-700 text-xs">
                    Selo Civia de Acessibilidade
                  </Badge>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Filter overlay */}
      <div className="absolute left-4 top-4 z-[1000]">
        <Card className="bg-card/95 backdrop-blur-sm border-border shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Filter className="h-4 w-4" aria-hidden="true" />
              Camadas do Mapa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            {filterOptions.map((option) => {
              const Icon = option.icon
              const isActive = mapFilters[option.id]
              return (
                <button
                  key={option.id}
                  onClick={() => toggleMapFilter(option.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all",
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                  aria-pressed={isActive}
                >
                  <div className={cn(
                    "flex h-5 w-5 items-center justify-center rounded border-2 transition-colors",
                    isActive ? "border-primary bg-primary" : "border-muted-foreground"
                  )}>
                    {isActive && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                  </div>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="text-xs">{option.label}</span>
                </button>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Selected report detail */}
      {selectedReport && (
        <div className="absolute right-4 top-4 z-[1000] w-80">
          <Card className="bg-card/95 backdrop-blur-sm border-border shadow-xl">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1 min-w-0">
                  <CardTitle className="text-sm leading-tight">{selectedReport.title}</CardTitle>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {selectedReport.neighborhood}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0"
                  onClick={() => setSelectedReportId(null)}
                  aria-label="Fechar"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground">{selectedReport.description}</p>
              
              {/* Timeline */}
              <div className="space-y-2">
                <p className="text-xs font-medium">Progresso</p>
                <div className="space-y-1">
                  {["pending", "validated", "assigned", "scheduled", "resolved"].map((status, idx) => {
                    const currentStep = getStatusStep(selectedReport.status)
                    const stepNum = idx + 1
                    const isComplete = stepNum <= currentStep
                    const isCurrent = stepNum === currentStep
                    return (
                      <div key={status} className="flex items-center gap-2">
                        <div className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                          isComplete ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}>
                          {isComplete ? "✓" : stepNum}
                        </div>
                        <span className={cn(
                          "text-xs",
                          isCurrent ? "font-medium text-foreground" : "text-muted-foreground"
                        )}>
                          {getStatusLabel(status as Report["status"])}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {selectedReport.votes} apoios
                </span>
                <Badge variant="outline" className="text-xs">
                  {getCategoryLabel(selectedReport.category)}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* FAB for citizens */}
      {currentRole === "citizen" && (
        <Button
          size="lg"
          className="absolute bottom-6 right-6 z-[1000] h-14 gap-2 rounded-full px-6 shadow-xl"
          onClick={() => setIsReportModalOpen(true)}
          aria-label="Reportar um problema"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Reportar Problema</span>
        </Button>
      )}

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[1000]">
        <Card className="bg-card/95 backdrop-blur-sm border-border shadow-lg">
          <CardContent className="p-3">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive" />
                <span>Pendente</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-amber-500" />
                <span>Em Progresso</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
                <span>Resolvido</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-gradient-to-br from-amber-400 to-amber-600" />
                <span>Acessível</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Modal */}
      <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reportar Problema</DialogTitle>
            <DialogDescription>
              Ajude a melhorar a mobilidade urbana reportando problemas de acessibilidade.
              {clickedCoords && (
                <span className="block mt-1 text-xs">
                  📍 Coordenadas: {clickedCoords.lat.toFixed(4)}, {clickedCoords.lng.toFixed(4)}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Category selection */}
            <div className="space-y-2">
              <Label>Categoria do Problema</Label>
              <div className="grid grid-cols-2 gap-2">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border-2 p-3 text-left transition-all",
                      selectedCategory === cat.value
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-xs font-medium">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Descrição (opcional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva o problema encontrado..."
                rows={3}
              />
            </div>

            {/* Photo upload simulation */}
            <div className="space-y-2">
              <Label>Foto (opcional)</Label>
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border p-6 hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="text-center">
                  <Camera className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Clique para adicionar uma foto
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReportModalOpen(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleSubmitReport}
              disabled={!selectedCategory}
            >
              Enviar Anonimamente
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
