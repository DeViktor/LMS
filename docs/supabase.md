# Supabase — configuração e uso ✅

## Instalação

Execute:

```bash
npm install @supabase/supabase-js
```

## Variáveis de ambiente

Copie `.env.local.example` para `.env.local` e preencha as chaves.

- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` → para uso no client (browser)
- `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` → para uso no server (não exponha estas)

> **Aviso:** nunca comite chaves secretas (service role) em repositórios públicos.

## Uso

### Server-side (ex.: em rotas / server components)

```ts
import { supabaseServer } from '@/lib/supabase';

export default async function Page() {
  const { data, error } = await supabaseServer.from('courses').select('*');
  // trate `error` adequadamente
  return (<div>{data?.length ?? 0} cursos</div>);
}
```

### Client-side (componentes com `"use client"`)

```tsx
'use client'
import { createBrowserSupabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';

const supabase = createBrowserSupabase();

export default function ClientExample() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from('courses').select('*');
      if (!error) setRows(data ?? []);
    })();
  }, []);

  return (<div>{rows.length} cursos</div>);
}
```

## Notas

- O `supabaseServer` é um *singleton* para garantir uma conexão estável e evitar múltiplas instâncias durante o desenvolvimento (HMR).
- Em produção, a criação de clientes segue o mesmo fluxo; evite expor chaves com `NEXT_PUBLIC_` indevidamente.
- Se precisar de integração de autenticação avançada, considere `@supabase/auth-helpers-nextjs`.
