import { SimulationForm } from '../components/feactures/Simulation/form'
import { SimulationHeader } from '../components/feactures/Simulation/Hero'

export function SimulationFormPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <SimulationHeader />
      <SimulationForm />
    </main>
  )
}
