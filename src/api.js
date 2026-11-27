const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Terjadi kesalahan');
  return data;
}

export const getSiswa = () => request('/siswa');
export const addSiswa = (payload) =>
  request('/siswa', { method: 'POST', body: JSON.stringify(payload) });
export const deleteSiswa = (kode) =>
  request(`/siswa/${encodeURIComponent(kode)}`, { method: 'DELETE' });