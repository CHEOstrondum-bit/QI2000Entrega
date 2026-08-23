import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

export function SimulationHistoryPage() {
  const { getAllSimulations, deleteSimulation } = useSimulationStorage()
  const [simulations, setSimulations] = useState(getAllSimulations)
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-foreground mb-8 text-3xl font-bold">
        Histórico de Simulações
      </h1>

      <div className="grid gap-4">
        {simulations.map((simulation) => (
          <div
            key={simulation.id}
            className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]"
          >
            <h2 className="text-foreground text-xl font-semibold">
              {simulation.goalName}
            </h2>

            <p className="text-muted-foreground mt-2">
              Valor: R$ {simulation.goalAmount}
            </p>

            <p className="text-muted-foreground">
              Prazo: {simulation.goalDeadline} meses
            </p>

            <div className="mt-5 flex gap-3">
              <Link
                to={`/resultado/${simulation.id}`}
                className="bg-primary text-primary-foreground rounded-lg px-4 py-2"
              >
                Ver detalhes
              </Link>

              <button
                onClick={() => {
                  deleteSimulation(simulation.id)
                  setSimulations(getAllSimulations())
                }}
                className="bg-secondary-button text-foreground rounded-lg px-4 py-2"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
