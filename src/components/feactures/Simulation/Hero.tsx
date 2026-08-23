import PiggyBankImage from '@/assets/imagens/piggy-bank.png'

export function SimulationHeader() {
  return (
    <div className="mx-auto mb-8 w-fit max-w-full text-center">
      <div className="flex flex-col items-center sm:flex-row">
        <h1 className="text-foreground text-3xl font-semibold sm:text-4xl">
          Vamos planejar seu futuro
        </h1>
        <img
          src={PiggyBankImage}
          alt=""
          aria-hidden="true"
          className="h-16 w-16 sm:-mt-2 sm:-ml-3"
        />
      </div>
      <p className="text-muted-foreground w-full text-right text-sm">
        Responda algumas questões para ter insights financeiros personalizados
      </p>
    </div>
  )
}
