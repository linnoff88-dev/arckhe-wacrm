/**
 * Fallback para `next build` sem .env.local: @supabase/ssr lanca se a URL ou
 * a anon key estiverem vazias, impedindo o prerender de paginas publicas.
 * Em runtime as variaveis reais tem precedencia.
 */
export function getSupabaseAnonEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321',
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key',
  }
}
