import { useEffect, useState } from 'react';
import { getSiswa, addSiswa, deleteSiswa } from './api';

const EMPTY = { kode_siswa: '', nama_siswa: '', alamat_siswa: '', tgl_lahir: '', jurusan: '' };

export default function App() {
  const [siswa, setSiswa] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setSiswa(await getSiswa());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    try {
      setSaving(true);
      await addSiswa(form);
      setForm(EMPTY);
      setError('');
      setSuccess('Data siswa berhasil ditambahkan');
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s) => {
    if (!window.confirm(`Hapus data ${s.nama_siswa}?`)) return;
    try {
      await deleteSiswa(s.kode_siswa);
      setSuccess('Data siswa berhasil dihapus');
      setError('');
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className='container'>
      <h1>Data Siswa</h1>

      {error && <div className='alert error'>{error}</div>}
      {success && <div className='alert success'>{success}</div>}

      <form className='card form' onSubmit={handleSubmit}>
        <h2>Tambah Siswa</h2>
        <div className='grid'>
          <label>Kode Siswa
            <input name='kode_siswa' value={form.kode_siswa} onChange={handleChange} maxLength={10} required />
          </label>
          <label>Nama Siswa
            <input name='nama_siswa' value={form.nama_siswa} onChange={handleChange} required />
          </label>
          <label>Alamat
            <input name='alamat_siswa' value={form.alamat_siswa} onChange={handleChange} required />
          </label>
          <label>Tanggal Lahir
            <input type='date' name='tgl_lahir' value={form.tgl_lahir} onChange={handleChange} required />
          </label>
          <label>Jurusan
            <input name='jurusan' value={form.jurusan} onChange={handleChange} required />
          </label>
        </div>
        <button type='submit' disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
      </form>

      <section className='card'>
        <h2>Daftar Siswa</h2>
        {loading ? (
          <p>Memuat data...</p>
        ) : siswa.length === 0 ? (
          <p>Belum ada data siswa.</p>
        ) : (
          <div className='table-wrap'>
            <table>
              <thead>
                <tr>
                  <th>Kode</th><th>Nama</th><th>Alamat</th><th>Tgl Lahir</th><th>Jurusan</th><th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.map((s) => (
                  <tr key={s.kode_siswa}>
                    <td>{s.kode_siswa}</td>
                    <td>{s.nama_siswa}</td>
                    <td>{s.alamat_siswa}</td>
                    <td>{s.tgl_lahir}</td>
                    <td>{s.jurusan}</td>
                    <td><button className='danger' onClick={() => handleDelete(s)}>Hapus</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}