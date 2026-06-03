"use client"

import { CiviaMap } from "./map"
import { CitizenFeed } from "./citizen-feed"

export function CitizenView() {
  return (
    <div className="flex h-full flex-col">
      {/* Hero */}
      <div className="border-b border-border bg-gradient-to-r from-primary/10 via-background to-accent/10 px-4 py-6 lg:px-6">
        <div className="mx-auto max-w-[1600px]">
          <h1 className="text-xl font-bold tracking-tight text-balance lg:text-2xl">
            A ponte inteligente entre cidadãos, prefeituras e comércios para uma cidade acessível e sustentável.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Clique no mapa para reportar problemas de acessibilidade ou apoie demandas existentes.
          </p>
        </div>
      </div>

      {/* Split layout */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        {/* Map */}
        <div className="flex-1 min-h-[400px] lg:min-h-0">
          <CiviaMap />
        </div>

        {/* Feed sidebar */}
        <div className="w-full border-t border-border bg-card lg:w-96 lg:border-l lg:border-t-0 overflow-y-auto">
          <CitizenFeed />
        </div>
      </div>
    </div>
  )
}
