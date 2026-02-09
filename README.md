# FitFocus (Starter) — Web/PWA + Supabase + Vercel

Este repositório é um *starter* para o FitFocus (MVP):
- Login (Supabase Auth) — na próxima etapa
- Abas (Home / Exercícios / Calendário / Treinos / Histórico)
- Estrutura para CRUD e Storage
- Upload de GIF (Supabase Storage) com limite sugerido de 10MB
- Pronto para rodar local e fazer deploy na Vercel

## 1) Pré-requisitos
- Node.js 18+
- Conta gratuita no Supabase

## 2) Criar projeto no Supabase (grátis)
1. Crie um projeto
2. Copie **Project URL** e **anon public key**
3. Em Storage, crie um bucket `exercise-media` (public)
4. Rode o SQL em `supabase/schema.sql` (cole o schema completo)

> Importante: no plano **Free**, projetos podem ser **pausados após 1 semana de inatividade**.

## 3) Configurar variáveis de ambiente
Crie `.env.local` na raiz:

NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

## 4) Rodar local

npm install
npm run dev

Abra http://localhost:3000

## 5) Deploy grátis na Vercel
- Suba o código no GitHub
- Importe o repo na Vercel
- Configure as mesmas variáveis (NEXT_PUBLIC_...)

## 6) PWA
- Manifest em `public/manifest.webmanifest`
- Meta tags em `app/layout.tsx`
- Ícones estão vazios (substitua por PNGs 192/512)

Se você não quiser instalar como app, ele funciona normalmente como site.
