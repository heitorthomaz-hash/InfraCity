"use client"

import { CiviaHeader } from "@/components/civia/header"
import { CitizenView } from "@/components/civia/citizen-view"
import { GovernmentView } from "@/components/civia/government-view"
import { CommerceView } from "@/components/civia/commerce-view"
import { useCiviaStore } from "@/lib/store"

export default function Home() {
  const { currentRole } = useCiviaStore()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <CiviaHeader />
      <main className="flex-1 overflow-hidden">
        {currentRole === "citizen" && <CitizenView />}
        {currentRole === "government" && <GovernmentView />}
        {currentRole === "commerce" && <CommerceView />}
      </main>
    </div>
  )
}
