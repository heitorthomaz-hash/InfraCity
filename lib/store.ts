"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// Types
export type ReportStatus = "pending" | "validated" | "assigned" | "scheduled" | "resolved"
export type ReportCategory = "sidewalk" | "ramp" | "lighting" | "drain"
export type UserRole = "citizen" | "government" | "commerce"

export interface Report {
  id: string
  title: string
  description: string
  category: ReportCategory
  status: ReportStatus
  lat: number
  lng: number
  neighborhood: string
  votes: number
  votedBy: string[]
  createdAt: string
  photo?: string
  assignedDepartment?: string
  scheduledDate?: string
}

export interface PublicWork {
  id: string
  title: string
  department: string
  daysToComplete: number
  startDate: string
  lat: number
  lng: number
  radius: number
  neighborhood: string
}

export interface AccessibleBusiness {
  id: string
  name: string
  type: string
  lat: number
  lng: number
  neighborhood: string
  certified: boolean
  checklist: {
    facilAccess: boolean
    inclusiveBathroom: boolean
    tactileSignage: boolean
    extendedService: boolean
  }
}

interface CiviaState {
  // Current role/view
  currentRole: UserRole
  setCurrentRole: (role: UserRole) => void

  // Reports (infrastructure issues)
  reports: Report[]
  addReport: (report: Omit<Report, "id" | "votes" | "votedBy" | "status" | "createdAt">) => void
  voteReport: (reportId: string, voterId: string) => void
  updateReportStatus: (reportId: string, status: ReportStatus, department?: string) => void

  // Public Works
  publicWorks: PublicWork[]
  addPublicWork: (work: Omit<PublicWork, "id" | "startDate">) => void

  // Accessible Businesses
  businesses: AccessibleBusiness[]
  updateBusinessChecklist: (
    businessId: string,
    checklist: AccessibleBusiness["checklist"]
  ) => void
  addBusiness: (business: Omit<AccessibleBusiness, "id" | "certified">) => void

  // Map filters
  mapFilters: {
    reports: boolean
    publicWorks: boolean
    accessibleCommerce: boolean
  }
  toggleMapFilter: (filter: keyof CiviaState["mapFilters"]) => void

  // Selected item for detail view
  selectedReportId: string | null
  setSelectedReportId: (id: string | null) => void

  // Heatmap mode
  heatmapMode: boolean
  toggleHeatmapMode: () => void
}

// Initial mock data
const initialReports: Report[] = [
  {
    id: "r1",
    title: "Calçada Danificada na Av. Paulista",
    description: "Calçada com buracos e desnível perigoso, dificultando a passagem de cadeirantes.",
    category: "sidewalk",
    status: "pending",
    lat: -23.5615,
    lng: -46.6559,
    neighborhood: "Bela Vista",
    votes: 47,
    votedBy: [],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "r2",
    title: "Falta de Rampa de Acesso",
    description: "Não há rampa para cadeirantes na entrada do parque municipal.",
    category: "ramp",
    status: "validated",
    lat: -23.5545,
    lng: -46.6610,
    neighborhood: "Consolação",
    votes: 89,
    votedBy: [],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "r3",
    title: "Iluminação Pública Falha",
    description: "Poste de luz apagado há semanas, área muito escura à noite.",
    category: "lighting",
    status: "assigned",
    lat: -23.5485,
    lng: -46.6475,
    neighborhood: "República",
    votes: 156,
    votedBy: [],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    assignedDepartment: "Iluminação Pública",
  },
  {
    id: "r4",
    title: "Boca de Lobo Obstruída",
    description: "Bueiro entupido causando alagamento em dias de chuva.",
    category: "drain",
    status: "scheduled",
    lat: -23.5590,
    lng: -46.6690,
    neighborhood: "Jardins",
    votes: 234,
    votedBy: [],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    assignedDepartment: "Saneamento Urbano",
    scheduledDate: "2026-06-15",
  },
  {
    id: "r5",
    title: "Calçada Irregular na Rua Augusta",
    description: "Piso irregular com risco de queda para pedestres.",
    category: "sidewalk",
    status: "resolved",
    lat: -23.5530,
    lng: -46.6540,
    neighborhood: "Consolação",
    votes: 312,
    votedBy: [],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const initialPublicWorks: PublicWork[] = [
  {
    id: "w1",
    title: "Revitalização da Praça da República",
    department: "Secretaria de Obras",
    daysToComplete: 45,
    startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    lat: -23.5430,
    lng: -46.6430,
    radius: 150,
    neighborhood: "República",
  },
  {
    id: "w2",
    title: "Instalação de Ciclovias - Paulista",
    department: "Secretaria de Mobilidade",
    daysToComplete: 60,
    startDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    lat: -23.5610,
    lng: -46.6520,
    radius: 200,
    neighborhood: "Bela Vista",
  },
]

const initialBusinesses: AccessibleBusiness[] = [
  {
    id: "b1",
    name: "Café Inclusivo",
    type: "Cafeteria",
    lat: -23.5575,
    lng: -46.6595,
    neighborhood: "Jardins",
    certified: true,
    checklist: {
      facilAccess: true,
      inclusiveBathroom: true,
      tactileSignage: true,
      extendedService: true,
    },
  },
  {
    id: "b2",
    name: "Livraria Acessível",
    type: "Livraria",
    lat: -23.5505,
    lng: -46.6490,
    neighborhood: "República",
    certified: true,
    checklist: {
      facilAccess: true,
      inclusiveBathroom: true,
      tactileSignage: true,
      extendedService: true,
    },
  },
  {
    id: "b3",
    name: "Restaurante Sabores",
    type: "Restaurante",
    lat: -23.5640,
    lng: -46.6620,
    neighborhood: "Bela Vista",
    certified: false,
    checklist: {
      facilAccess: true,
      inclusiveBathroom: false,
      tactileSignage: false,
      extendedService: true,
    },
  },
]

export const useCiviaStore = create<CiviaState>()(
  persist(
    (set, get) => ({
      // Current role
      currentRole: "citizen",
      setCurrentRole: (role) => set({ currentRole: role }),

      // Reports
      reports: initialReports,
      addReport: (reportData) => {
        const newReport: Report = {
          ...reportData,
          id: `r${Date.now()}`,
          votes: 0,
          votedBy: [],
          status: "pending",
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          reports: [newReport, ...state.reports],
        }))
      },
      voteReport: (reportId, voterId) => {
        set((state) => ({
          reports: state.reports.map((r) => {
            if (r.id === reportId) {
              const hasVoted = r.votedBy.includes(voterId)
              return {
                ...r,
                votes: hasVoted ? r.votes - 1 : r.votes + 1,
                votedBy: hasVoted
                  ? r.votedBy.filter((v) => v !== voterId)
                  : [...r.votedBy, voterId],
              }
            }
            return r
          }),
        }))
      },
      updateReportStatus: (reportId, status, department) => {
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === reportId
              ? { ...r, status, assignedDepartment: department || r.assignedDepartment }
              : r
          ),
        }))
      },

      // Public Works
      publicWorks: initialPublicWorks,
      addPublicWork: (workData) => {
        const newWork: PublicWork = {
          ...workData,
          id: `w${Date.now()}`,
          startDate: new Date().toISOString(),
        }
        set((state) => ({
          publicWorks: [...state.publicWorks, newWork],
        }))
      },

      // Businesses
      businesses: initialBusinesses,
      updateBusinessChecklist: (businessId, checklist) => {
        const allChecked = Object.values(checklist).every(Boolean)
        set((state) => ({
          businesses: state.businesses.map((b) =>
            b.id === businessId ? { ...b, checklist, certified: allChecked } : b
          ),
        }))
      },
      addBusiness: (businessData) => {
        const allChecked = Object.values(businessData.checklist).every(Boolean)
        const newBusiness: AccessibleBusiness = {
          ...businessData,
          id: `b${Date.now()}`,
          certified: allChecked,
        }
        set((state) => ({
          businesses: [...state.businesses, newBusiness],
        }))
      },

      // Map filters
      mapFilters: {
        reports: true,
        publicWorks: true,
        accessibleCommerce: true,
      },
      toggleMapFilter: (filter) => {
        set((state) => ({
          mapFilters: {
            ...state.mapFilters,
            [filter]: !state.mapFilters[filter],
          },
        }))
      },

      // Selected report
      selectedReportId: null,
      setSelectedReportId: (id) => set({ selectedReportId: id }),

      // Heatmap
      heatmapMode: false,
      toggleHeatmapMode: () => set((state) => ({ heatmapMode: !state.heatmapMode })),
    }),
    {
      name: "civia-storage",
      partialize: (state) => ({
        reports: state.reports,
        publicWorks: state.publicWorks,
        businesses: state.businesses,
      }),
    }
  )
)

// Helper functions
export const getCategoryLabel = (category: ReportCategory): string => {
  const labels: Record<ReportCategory, string> = {
    sidewalk: "Calçada Danificada",
    ramp: "Falta de Rampa",
    lighting: "Iluminação Pública Falha",
    drain: "Boca de Lobo Obstruída",
  }
  return labels[category]
}

export const getCategoryIcon = (category: ReportCategory): string => {
  const icons: Record<ReportCategory, string> = {
    sidewalk: "🚧",
    ramp: "♿",
    lighting: "💡",
    drain: "🌊",
  }
  return icons[category]
}

export const getStatusLabel = (status: ReportStatus): string => {
  const labels: Record<ReportStatus, string> = {
    pending: "Criado",
    validated: "Validado pela Comunidade",
    assigned: "Designado ao Departamento",
    scheduled: "Obra Agendada",
    resolved: "Resolvido",
  }
  return labels[status]
}

export const getStatusStep = (status: ReportStatus): number => {
  const steps: Record<ReportStatus, number> = {
    pending: 1,
    validated: 2,
    assigned: 3,
    scheduled: 4,
    resolved: 5,
  }
  return steps[status]
}

export const getDepartmentForCategory = (category: ReportCategory): string => {
  const departments: Record<ReportCategory, string> = {
    sidewalk: "Calçadas e Pavimentação",
    ramp: "Acessibilidade e Trânsito",
    lighting: "Iluminação Pública",
    drain: "Saneamento Urbano",
  }
  return departments[category]
}
