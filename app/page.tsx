import TabBar from '@/components/TabBar'
import GradientHeader from '@/components/GradientHeader'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <GradientHeader title="Olá! 👋" subtitle="Bem-vinda ao FitFocus" />

      <section className="px-4 -mt-10">
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Este mês" value="0" icon="🔥" />
          <StatCard label="Agendados" value="0" icon="🗓️" />
          <StatCard label="Minutos" value="0" icon="⏱️" />
        </div>

        <div className="mt-4 rounded-2xl bg-white shadow-soft p-5">
          <h2 className="font-semibold text-slate-800">Treino de hoje</h2>
          <p className="mt-3 text-slate-500">Nenhum treino agendado para hoje.</p>
          <a className="mt-4 inline-flex items-center justify-center w-full rounded-xl bg-brand-600 text-white py-3 font-medium" href="/calendario">Agendar no calendário</a>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">Próximos treinos</h3>
          <a className="text-brand-700 text-sm font-medium" href="/calendario">Ver calendário →</a>
        </div>
        <div className="mt-2 rounded-2xl bg-white shadow-soft p-5 text-slate-500">
          Ainda não há treinos agendados.
        </div>
      </section>

      <TabBar active="home" />
    </main>
  )
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="rounded-2xl bg-white shadow-soft p-4">
      <div className="text-xl">{icon}</div>
      <div className="mt-1 text-2xl font-bold text-slate-800">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  )
}
