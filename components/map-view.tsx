"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { 
  Plus, 
  Filter, 
  AlertTriangle, 
  Construction, 
  Store,
  X,
  Camera,
  MapPin,
  Layers
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Dynamically import the map component to avoid SSR issues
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

// Sample marker data
const markers = [
  { id: 1, lat: -23.5505, lng: -46.6333, type: "issue", title: "Calçada Quebrada", severity: "high", neighborhood: "Centro" },
  { id: 2, lat: -23.5525, lng: -46.6353, type: "issue", title: "Rampa de Acessibilidade Ausente", severity: "urgent", neighborhood: "Sé" },
  { id: 3, lat: -23.5485, lng: -46.6313, type: "construction", title: "Revitalização da Praça", progress: 65, deadline: "15/07/2026", neighborhood: "República" },
  { id: 4, lat: -23.5545, lng: -46.6373, type: "construction", title: "Instalação de Semáforos Sonoros", progress: 30, deadline: "30/08/2026", neighborhood: "Consolação" },
  { id: 5, lat: -23.5465, lng: -46.6293, type: "accessible", title: "Café Inclusivo", certified: true, neighborhood: "Liberdade" },
  { id: 6, lat: -23.5565, lng: -46.6393, type: "accessible", title: "Farmácia Popular Centro", certified: true, neighborhood: "Bela Vista" },
  { id: 7, lat: -23.5495, lng: -46.6363, type: "issue", title: "Buraco na Via", severity: "medium", neighborhood: "Santa Cecília" },
]

type FilterType = "all" | "issue" | "construction" | "accessible"

const filterOptions = [
  { id: "all" as const, label: "Todos", icon: Layers },
  { id: "issue" as const, label: "Obstáculos Reportados", icon: AlertTriangle },
  { id: "construction" as const, label: "Obras Municipais", icon: Construction },
  { id: "accessible" as const, label: "Estabelecimentos Acessíveis", icon: Store },
]

export function MapView() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [isReportOpen, setIsReportOpen] = useState(false)
  const [selectedMarker, setSelectedMarker] = useState<typeof markers[0] | null>(null)
  const [mapReady, setMapReady] = useState(false)

  const filteredMarkers = activeFilter === "all" 
    ? markers 
    : markers.filter(m => m.type === activeFilter)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "urgent": return "bg-destructive text-destructive-foreground"
      case "high": return "bg-[oklch(0.60_0.18_25)] text-white"
      case "medium": return "bg-accent text-accent-foreground"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "issue": return "text-destructive"
      case "construction": return "text-accent"
      case "accessible": return "text-primary"
      default: return "text-muted-foreground"
    }
  }

  return (
    <div className="relative h-full">
      {/* Import Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />

      {/* Map */}
      <div className="absolute inset-0">
        <MapContainer
          center={[-23.5505, -46.6333]}
          zoom={15}
          className="h-full w-full"
          whenReady={() => setMapReady(true)}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mapReady && filteredMarkers.map((marker) => (
            <Marker
              key={marker.id}
              position={[marker.lat, marker.lng]}
              eventHandlers={{
                click: () => setSelectedMarker(marker),
              }}
            >
              <Popup>
                <div className="p-1">
                  <h3 className="font-semibold text-foreground">{marker.title}</h3>
                  <p className="text-sm text-muted-foreground">{marker.neighborhood}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Filter overlay */}
      <div className="absolute left-4 top-4 z-[1000]">
        <Card className="bg-card/95 backdrop-blur-sm border-border shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Filter className="h-4 w-4" aria-hidden="true" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {filterOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setActiveFilter(option.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeFilter === option.id
                    ? "bg-primary/20 text-primary"
                    : "hover:bg-muted"
                )}
                aria-pressed={activeFilter === option.id}
              >
                <option.icon className={cn("h-4 w-4", getTypeColor(option.id === "all" ? "" : option.id))} aria-hidden="true" />
                {option.label}
                <Badge variant="secondary" className="ml-auto text-xs">
                  {option.id === "all" 
                    ? markers.length 
                    : markers.filter(m => m.type === option.id).length}
                </Badge>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Selected marker details */}
      {selectedMarker && (
        <div className="absolute right-4 top-4 z-[1000] w-80">
          <Card className="bg-card/95 backdrop-blur-sm border-border shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-base">{selectedMarker.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedMarker.neighborhood}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setSelectedMarker(null)}
                  aria-label="Fechar detalhes"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {selectedMarker.type === "issue" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Severidade:</span>
                    <Badge className={getSeverityColor(selectedMarker.severity || "")}>
                      {selectedMarker.severity === "urgent" ? "Urgente" : 
                       selectedMarker.severity === "high" ? "Alta" : "Média"}
                    </Badge>
                  </div>
                  <Button size="sm" className="w-full">
                    Validar Problema
                  </Button>
                </div>
              )}
              {selectedMarker.type === "construction" && (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium">{selectedMarker.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all"
                        style={{ width: `${selectedMarker.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Previsão:</span>
                    <span className="font-medium">{selectedMarker.deadline}</span>
                  </div>
                </div>
              )}
              {selectedMarker.type === "accessible" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-primary/20 text-primary">
                      Certificado de Acessibilidade
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Este estabelecimento possui infraestrutura completa para pessoas com deficiência.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* FAB - Report Issue */}
      <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
        <DialogTrigger asChild>
          <Button
            size="lg"
            className="absolute bottom-6 right-6 z-[1000] h-14 gap-2 rounded-full px-6 shadow-lg"
            aria-label="Reportar um problema"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Reportar Problema</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reportar Problema de Acessibilidade</DialogTitle>
            <DialogDescription>
              Ajude a melhorar a mobilidade urbana reportando obstáculos e problemas na sua região.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <Select>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sidewalk">Calçada Danificada</SelectItem>
                  <SelectItem value="ramp">Rampa Ausente</SelectItem>
                  <SelectItem value="sign">Sinalização Inadequada</SelectItem>
                  <SelectItem value="obstacle">Obstáculo na Via</SelectItem>
                  <SelectItem value="lighting">Iluminação Deficiente</SelectItem>
                  <SelectItem value="other">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="severity">Nível de Urgência</Label>
              <Select>
                <SelectTrigger id="severity">
                  <SelectValue placeholder="Selecione a urgência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Baixa - Inconveniente</SelectItem>
                  <SelectItem value="medium">Média - Dificulta Passagem</SelectItem>
                  <SelectItem value="high">Alta - Perigoso</SelectItem>
                  <SelectItem value="urgent">Urgente - Risco Imediato</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Localização</Label>
              <Input id="location" placeholder="Ex: Rua das Flores, 123 - Centro" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea 
                id="description" 
                placeholder="Descreva o problema encontrado..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Foto (opcional)</Label>
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border p-6 hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="text-center">
                  <Camera className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Clique para adicionar uma foto
                  </p>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReportOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setIsReportOpen(false)}>
              Enviar Relatório
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[1000]">
        <Card className="bg-card/95 backdrop-blur-sm border-border shadow-lg">
          <CardContent className="p-3">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive" />
                <span>Problemas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-accent" />
                <span>Obras</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span>Acessíveis</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
