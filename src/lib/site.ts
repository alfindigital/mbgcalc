/**
 * Alamat situs untuk canonical, pratinjau tautan, tombol Link, dan gambar PNG.
 *
 * Bawaannya alamat yang tayang, supaya tautan yang dibagikan tidak pernah menuju alamat contoh.
 * Domain kustom: isi env VITE_SITE_URL, lalu ganti alamat yang sama di index.html.
 *
 * Contoh (.env.local):
 *   VITE_SITE_URL=https://kalkulatormbg.id
 */
export const SITE_URL: string =
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://mbgcal.lovable.app";
