export default function GradientHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="bg-gradient-to-br from-brand-700 to-brand-500 text-white px-6 pt-8 pb-16">
      <div className="max-w-md mx-auto">
        <div className="text-sm opacity-90">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
        <h1 className="mt-2 text-2xl font-bold">{title}</h1>
        {subtitle ? <p className="mt-1 opacity-90">{subtitle}</p> : null}
      </div>
    </header>
  )
}
