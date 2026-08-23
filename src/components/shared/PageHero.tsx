import PiggyBankImage from '@/assets/imagens/piggy-bank.png'

interface PageHeroProps {
  title: string
  subtitle: string
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="mb-8 w-fit max-w-full">
      <div className="flex items-center">
        <h1 className="text-foreground text-2xl font-semibold sm:text-3xl">
          {title}
        </h1>
        <img
          src={PiggyBankImage}
          alt=""
          aria-hidden="true"
          className="h-16 w-16 sm:-mt-2 sm:-ml-3"
        />
      </div>
      <p className="text-muted-foreground mb-8 text-sm">{subtitle}</p>
    </div>
  )
}
