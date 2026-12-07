import { load, save } from '@/lib/storage'

const URL_ = import.meta.env.VITE_LEADS_URL

// Returns 'sent' when the server accepted it, 'local' when no endpoint is configured.
export async function submitLead(lead) {
  if (!URL_) {
    save('leads', [...load('leads', []), { ...lead, at: new Date().toISOString() }])
    return 'local'
  }
  // URLSearchParams keeps this a "simple" request, which Apps Script can answer without CORS preflight
  const response = await fetch(URL_, { method: 'POST', body: new URLSearchParams(lead), signal: AbortSignal.timeout(20000) })
  const result = await response.json()
  if (!response.ok || !result.ok) throw new Error('Lead was not accepted')
  return 'sent'
}
