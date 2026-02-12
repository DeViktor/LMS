import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * Helper para criar uma conexão estável com o Supabase.
 * - `supabaseServer` é um singleton para uso server-side (usa SERVICE ROLE se disponível).
 * - `createBrowserSupabase` cria um cliente para uso no browser (usa `NEXT_PUBLIC_*` vars).
 *
 * Adicione suas variáveis de ambiente em `.env.local` (veja `docs/supabase.md`).
 */

declare global {
  // Armazena o singleton em desenvolvimento para evitar múltiplas instâncias com HMR
  // eslint-disable-next-line no-var
  var __supabase_server__: SupabaseClient | undefined;
}

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_KEY;

if (!SUPABASE_URL) {
  throw new Error('Variável de ambiente `SUPABASE_URL` (ou `NEXT_PUBLIC_SUPABASE_URL`) não encontrada.');
}

function createSupabase(isServer = true) {
  const key = isServer ? SUPABASE_SERVICE_KEY ?? SUPABASE_ANON_KEY : SUPABASE_ANON_KEY;
  if (!key) {
    throw new Error('Chave do Supabase não encontrada. Defina `NEXT_PUBLIC_SUPABASE_ANON_KEY` (client) ou `SUPABASE_SERVICE_ROLE_KEY` (server).');
  }

  return createClient(SUPABASE_URL, key, {
    auth: { persistSession: false },
    global: {
      headers: { 'x-client': 'lms' },
    },
  });
}

// Singleton para uso server-side (evita criar várias instâncias durante HMR no dev)
export const supabaseServer: SupabaseClient = global.__supabase_server__ ?? createSupabase(true);
if (process.env.NODE_ENV !== 'production') global.__supabase_server__ = supabaseServer;

// Cria cliente para uso no browser (padrão: usar em componentes client-side)
export const createBrowserSupabase = () => createSupabase(false);
