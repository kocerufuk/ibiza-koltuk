// Supabase projesi kurulunca bu iki değer doldurulur (anon key herkese açık olmak için yapılmıştır).
const SB_URL = 'https://jyhyfxkcgqatvjaubzmh.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5aHlmeGtjZ3FhdHZqYXViem1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NTc4NjQsImV4cCI6MjExMzAzMzg2NH0.MUvdPALUGbXWnSKvOmaeXpkUx2i9mrVgWVl0qeETpMM';

const KOLTUKLAR = { on: 'Ön koltuk', arka_sol: 'Arka sol', arka_orta: 'Arka orta', arka_sag: 'Arka sağ' };

async function rpc(fn, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(['yetkisiz', 'giris'].includes(j?.message) ? j.message : 'Sunucuya ulaşılamadı, tekrar dene.');
  return j;
}

// Yerel tarih anahtarı (toISOString UTC'ye kayar).
const gunKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const gunler = n => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
