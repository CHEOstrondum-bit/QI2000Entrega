import {
  CalendarClock,
  CreditCard,
  Goal,
  Landmark,
  PiggyBank,
  Wallet,
} from 'lucide-react'

import type { FormStepProps } from '../components/feactures/Simulation/FormStep'

export const simulationFormSteps = [
  {
    id: 'income',
    icon: PiggyBank,
    title: 'Renda mensal bruta',
    question:
      'Quanto é depositado na sua conta todo mês (somando todas as fontes)?',
    inputProps: {
      placeholder: 'Ex.: 5.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'expenses',
    icon: CreditCard,
    title: 'Custos fixos de vida',
    question: 'Quanto você gasta por mês com seus custos fixos?',
    inputProps: {
      placeholder: 'Ex.: 2.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'debts',
    icon: Landmark,
    title: 'Dívidas e parcelas',
    question: 'Quanto você paga por mês em dívidas ou parcelas?',
    inputProps: {
      placeholder: 'Ex.: 500,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'goalName',
    icon: Goal,
    title: 'Nome da meta',
    question: 'Qual é o objetivo que você deseja alcançar?',
    inputProps: {
      placeholder: 'Ex.: Viagem para o Japão',
      maxLength: 50,
    },
  },
  {
    id: 'goalAmount',
    icon: Wallet,
    title: 'Custo da meta',
    question: 'Quanto custa realizar esse sonho?',
    inputProps: {
      placeholder: 'Ex.: 15.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'goalDeadline',
    icon: CalendarClock,
    title: 'Prazo desejado',
    question: 'Em quantos meses você planeja atingir esse objetivo?',
    inputProps: {
      type: 'number',
      placeholder: 'Ex.: 12',
      suffix: 'meses',
      min: 0,
      max: 120,
      step: '0.01',
    },
    submitButtonProps: {
      label: 'Gerar simulação',
      emojiIcon: ' 🌟',
    },
  },
] satisfies FormStepProps[]

export interface SimulationFormData {
  income: string
  expenses: string
  debts: string
  goalName: string
  goalAmount: string
  goalDeadline: string
}

export type SimulationRecord = SimulationFormData & { id: string }

export type SimulationFormStep = (typeof simulationFormSteps)[number]['id']
