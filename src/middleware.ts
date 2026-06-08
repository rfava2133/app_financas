import { updateSession } from '@/lib/supabase/middleware'
import { type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html|css|js(?!on)|tsx|jsx|png|jpg|jpeg|gif|svg|ico|apple-touch-icon|manifest)).*)',
  ],
}
