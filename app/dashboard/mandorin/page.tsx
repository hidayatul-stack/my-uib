'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';

const dataUCEPT = [
  { name: 'Basic I', Lulus: 8, TidakLulus: 2 },
  { name: 'Basic II', Lulus: 7, TidakLulus: 1 },
  { name: 'Intermediate', Lulus: 6, TidakLulus: 2 },
  { name: 'Advanced', Lulus: 9, TidakLulus: 0 },
];

const dataHSK = [
  { name: 'HSK 1', Lulus: 12, TidakLulus: 3 },
  { name: 'HSK 2', Lulus: 10, TidakLulus: 2 },
  { name: 'HSK 3', Lulus: 8, TidakLulus: 1 },
  { name: 'HSK 4', Lulus: 15, TidakLulus: 4 },
  { name: 'HSK 5', Lulus: 18, TidakLulus: 2 },
  { name: 'HSK 6', Lulus: 5, TidakLulus: 0 },
];

const dataHSKK = [
  { name: 'HSKK Umum', Lulus: 10, TidakLulus: 2 },
  { name: 'HSKK Materi', Lulus: 8, TidakLulus: 1 },
  { name: 'HSKK Sekaligus', Lulus: 15, TidakLulus: 3 },
];

const tableHSKData = [
  { id: 1, npm: '2241332', nama: '', jenis: 'HSK 5', listening: 86.0, reading: 62.0, writing: 74.0, total: 222.0, status: 'Sudah Lulus' },
];

export default function MandorinScorePage() {
  const [filters, setFilters] = useState({
    program: 'Semua Program Studi',
    angkatan: '2022',
  });

  const handleExport = () => {
    console.log('Exporting to Excel...');
  };

  const TableRow = ({ data }: { data: any }) => (
    <tr className="bg-white border-b border-gray-200 hover:bg-gray-50">
      <td className="px-4 py-3">
        <Checkbox />
      </td>
      <td className="px-4 py-3 text-sm text-gray-600">{data.id}</td>
      <td className="px-4 py-3 text-sm">{data.npm}</td>
      <td className="px-4 py-3 text-sm">{data.nama}</td>
      {data.nomorUjian !== undefined && <td className="px-4 py-3 text-sm">{data.nomorUjian}</td>}
      {data.tanggalUjian !== undefined && <td className="px-4 py-3 text-sm">{data.tanggalUjian}</td>}
      {data.skor !== undefined && <td className="px-4 py-3 text-sm">{data.skor}</td>}
      {data.level !== undefined && <td className="px-4 py-3 text-sm">{data.level}</td>}
      {data.jenis !== undefined && <td className="px-4 py-3 text-sm">{data.jenis}</td>}
      {data.listening !== undefined && <td className="px-4 py-3 text-sm text-right">{data.listening.toFixed(2)}</td>}
      {data.reading !== undefined && <td className="px-4 py-3 text-sm text-right">{data.reading.toFixed(2)}</td>}
      {data.writing !== undefined && <td className="px-4 py-3 text-sm text-right">{data.writing.toFixed(2)}</td>}
      {data.total !== undefined && <td className="px-4 py-3 text-sm text-right font-semibold">{data.total.toFixed(2)}</td>}
      {data.status !== undefined && <td className="px-4 py-3 text-sm">{data.status}</td>}
    </tr>
  );

  return (
    <div className="flex-1 flex flex-col">
      <div className="relative bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 px-8 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">Mandorin Score Analytics</h1>
        <div className="flex items-center gap-2 text-sm text-white/90">
          <span>Home</span>
          <span>{'>'}</span>
          <span>Mandorin Score Analytics</span>
        </div>
      </div>

      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-full space-y-6">
          {/* Filter Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Program Studi
                </label>
                <Select
                  value={filters.program}
                  onValueChange={(value) => setFilters({ ...filters, program: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih program studi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Program Studi</SelectItem>
                    <SelectItem value="Teknik Sipil">Teknik Sipil</SelectItem>
                    <SelectItem value="Arsitektur">Arsitektur</SelectItem>
                    <SelectItem value="Teknik Elektro">Teknik Elektro</SelectItem>
                    <SelectItem value="Sistem Informasi">Sistem Informasi</SelectItem>
                    <SelectItem value="Teknologi Informasi">Teknologi Informasi</SelectItem>                    
                    <SelectItem value="Manajemen">Manajemen</SelectItem>
                    <SelectItem value="Akuntansi">Akuntansi</SelectItem>
                    <SelectItem value="Pariwisata">Pariwisata</SelectItem>
                    <SelectItem value="Ilmu Hukum">Ilmu Hukum</SelectItem>
                    <SelectItem value="Pendidikan Bahasa Inggris">Pendidikan Bahasa Inggris</SelectItem>
                    <SelectItem value="Magister Manajemen">Magister Manajemen</SelectItem>
                    <SelectItem value="Magister Hukum">Magister Hukum</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Angkatan
                </label>
                <Select
                  value={filters.angkatan}
                  onValueChange={(value) => setFilters({ ...filters, angkatan: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih angkatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2020">2020</SelectItem>
                    <SelectItem value="2021">2021</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Tampilkan
                </Button>
              </div>
            </div>
          </div>

          {/* UCEPT Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Mahasiswa Hasil UCEPT</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mb-4">Angkatan 2022</p>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dataUCEPT}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Lulus" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="TidakLulus" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* UCEPT Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Table List Mahasiswa Yang Mengikuti Telah Mengikuti UCEPT</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Show</span>
                <Select defaultValue="25">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span>entries</span>
              </div>

              <input
                type="text"
                placeholder="Search"
                className="px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left">Aksi</th>
                    <th className="px-4 py-3 text-left">I</th>
                    <th className="px-4 py-3 text-left">NPM</th>
                    <th className="px-4 py-3 text-left">Nama Mahasiswa</th>
                    <th className="px-4 py-3 text-left">Nomina Ujian</th>
                    <th className="px-4 py-3 text-left">Tanggal Ujian</th>
                    <th className="px-4 py-3 text-left">Skor</th>
                    <th className="px-4 py-3 text-left">Level UCEPT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                      No data available in table
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-600">Showing 0 to 0 of 0 entries</p>
              <div className="flex gap-2">
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  First
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Prev
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Next
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Last
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>

          {/* HSK Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Mahasiswa Lulus HSK</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mb-4">Angkatan 2022</p>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataHSK}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Lulus" fill="#10b981" />
                <Bar dataKey="TidakLulus" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* HSK Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Table List Mahasiswa Yang Mengikuti HSK</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Show</span>
                <Select defaultValue="25">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span>entries</span>
              </div>

              <input
                type="text"
                placeholder="Search"
                className="px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left">Aksi</th>
                    <th className="px-4 py-3 text-left">I</th>
                    <th className="px-4 py-3 text-left">NPM</th>
                    <th className="px-4 py-3 text-left">Nama Mahasiswa</th>
                    <th className="px-4 py-3 text-left">Jenis</th>
                    <th className="px-4 py-3 text-left">Listening</th>
                    <th className="px-4 py-3 text-left">Reading</th>
                    <th className="px-4 py-3 text-left">Writing</th>
                    <th className="px-4 py-3 text-left">Total</th>
                    <th className="px-4 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tableHSKData.map((row) => (
                    <TableRow key={row.id} data={row} />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-600">Showing 1 to 1 of 1 entries</p>
              <div className="flex gap-2">
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  First
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Prev
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded bg-purple-600 text-white">
                  1
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Next
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Last
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>

          {/* HSKK Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Mahasiswa Lulus HSKK</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mb-4">Angkatan 2022</p>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataHSKK}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Lulus" fill="#10b981" />
                <Bar dataKey="TidakLulus" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* HSKK Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Table List Mahasiswa Yang Mengikuti HSKK</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Show</span>
                <Select defaultValue="25">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span>entries</span>
              </div>

              <input
                type="text"
                placeholder="Search"
                className="px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left">Aksi</th>
                    <th className="px-4 py-3 text-left">I</th>
                    <th className="px-4 py-3 text-left">NPM</th>
                    <th className="px-4 py-3 text-left">Nama Mahasiswa</th>
                    <th className="px-4 py-3 text-left">Jenis</th>
                    <th className="px-4 py-3 text-left">Skor</th>
                    <th className="px-4 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                      No data available in table
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-600">Showing 0 to 0 of 0 entries</p>
              <div className="flex gap-2">
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  First
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Prev
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Next
                </button>
                <button disabled className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-400 cursor-not-allowed">
                  Last
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
