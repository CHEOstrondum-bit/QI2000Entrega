import { useInsight } from '@/hooks/useInsight'
import type { InsightData } from '@/services/aiService'

import { Error } from '../Insights/Error'

interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)
  console.log(insight)

  return (
    <div className="bg-card order-2 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="bg-border/40 flex h-48 animate-pulse rounded-xl" />
      )}
      {!isLoading && error && (
        <Error
          simulationId={simulationId}
          message={error}
          onRetry={() => {
            fetchInsight(simulationId)
          }}
        />
      )}
      {!isLoading && insight && !error && <Content insight={insight} />}
    </div>
  )
}

function Content({ insight }: { insight: InsightData }) {
  return (
    <div className="space-y-4 text-sm">
      <section>
        <h3 className="text-primary mb-1 font-semibold">Viabilidade da meta</h3>
        <p className="text-foreground mb-1 font-medium">
          {insight.feasibility.status}
        </p>
        <p className="text-muted-foreground">{insight.feasibility.content}</p>
      </section>

      <section>
        <h3 className="text-primary mb-1 font-semibold">
          Diagnóstico financeiro
        </h3>
        <p className="text-muted-foreground">{insight.diagnosis.content}</p>
      </section>

      <InsightList
        title="Sugestões práticas"
        items={insight.suggestions.items}
      />
      <InsightList
        title="Ideias de renda extra"
        items={insight.extraIncome.items}
      />
      <InsightList title="Investimentos" items={insight.investment.items} />

      <p className="text-foreground font-medium">
        {insight.motivation.content}
      </p>
    </div>
  )
}

function InsightList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="text-primary mb-2 font-semibold">{title}</h3>
      <ul className="text-muted-foreground list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
