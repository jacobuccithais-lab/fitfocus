import TabBar from '@/components/TabBar'
import GradientHeader from '@/components/GradientHeader'

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      <GradientHeader title="Calendário" subtitle="Em construção (MVP)" />
      <section className="px-4 -mt-10">
        <div className="rounded-2xl bg-white shadow-soft p-5 text-slate-600">
          Esta tela será conectada ao Supabase na próxima etapa.
        </div>
      </section>
      <TabBar active="calendário" />
    </main>
  )
}
