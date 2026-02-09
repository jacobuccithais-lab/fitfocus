'use client'

import clsx from 'clsx'

const tabs = [
  { key: 'home', label: 'Home', href: '/' , icon: '🏠'},
  { key: 'exercicios', label: 'Exercícios', href: '/exercicios', icon: '🏋️' },
  { key: 'calendario', label: 'Calendário', href: '/calendario', icon: '🗓️' },
  { key: 'treinos', label: 'Treinos', href: '/treinos', icon: '📋' },
  { key: 'historico', label: 'Histórico', href: '/historico', icon: '🕘' },
]

export default function TabBar({ active }: { active: string }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-md grid grid-cols-5">
        {tabs.map(t => (
          <a key={t.key}
             href={t.href}
             className={clsx('py-2 text-center text-xs', active===t.key ? 'text-brand-700' : 'text-slate-500')}
          >
            <div className="text-lg">{t.icon}</div>
            {t.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
