'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const dataLulus = [
  { name: 'Lulus', value: 150 },
  { name: 'Tidak Lulus', value: 25 },
];

const dataScoreChart = [
  { name: 'TOEIC', Prediction: 700, Official: 300 },
  { name: 'IELTS', Prediction: 180, Official: 45 },
];

const tableData = [
  { id: 1, npm: '2831074', nama: 'Adiby Pratama', jenis: 'TOEIC', tipe: 'Prediction', listening: 455, structure: 0, reading: 450, total: 915 },
  { id: 2, npm: '2731135', nama: 'Ricky', jenis: 'TOEIC', tipe: 'Prediction', listening: 410, structure: 0, reading: 405, total: 815 },
  { id: 3, npm: '2831099', nama: 'Ricksan Lee', jenis: 'TOEIC', tipe: 'Prediction', listening: 450, structure: 0, reading: 425, total: 875 },
  { id: 4, npm: '2831007', nama: 'Judi Lee Prasetyo', jenis: 'TOEIC', tipe: 'Prediction', listening: 380, structure: 0, reading: 345, total: 725 },
  { id: 5, npm: '2831105', nama: 'Gilbeit Valentino', jenis: 'TOEIC', tipe: 'Prediction', listening: 290, structure: 0, reading: 285, total: 735 },
  { id: 6, npm: '2831110', nama: 'Vicky Leo', jenis: 'TOEIC', tipe: 'Prediction', listening: 415, structure: 0, reading: 435, total: 850 },
  { id: 7, npm: '2831098', nama: 'Stevara Gani', jenis: 'TOEIC', tipe: 'Prediction', listening: 445, structure: 0, reading: 430, total: 885 },
  { id: 8, npm: '2831096', nama: 'Mariyandi', jenis: 'TOEIC', tipe: 'Prediction', listening: 285, structure: 0, reading: 320, total: 625 },
  { id: 9, npm: '2831061', nama: 'Revealdo Zhong', jenis: 'TOEIC', tipe: 'Prediction', listening: 450, structure: 0, reading: 450, total: 900 },
  { id: 10, npm: '2831062', nama: 'Chertes Liao', jenis: 'TOEIC', tipe: 'Prediction', listening: 405, structure: 0, reading: 395, total: 800 },
  { id: 11, npm: '2831019', nama: 'Fernando Tito', jenis: 'TOEIC', tipe: 'Prediction', listening: 425, structure: 0, reading: 355, total: 780 },
  { id: 12, npm: '2831086', nama: 'Efrain', jenis: 'TOEIC', tipe: 'Prediction', listening: 425, structure: 0, reading: 355, total: 780 },
  { id: 13, npm: '2831009', nama: 'Randal Chai', jenis: 'TOEIC', tipe: 'Prediction', listening: 375, structure: 0, reading: 370, total: 745 },
  { id: 14, npm: '2831144', nama: 'Nicholas Santoso Tan', jenis: 'TOEIC', tipe: 'Prediction', listening: 460, structure: 0, reading: 380, total: 850 },
  { id: 15, npm: '2831168', nama: 'Ezra Ningyanto', jenis: 'TOEIC', tipe: 'Prediction', listening: 435, structure: 0, reading: 340, total: 815 },
];

export default function ScoreAnalyticsPage() {
  const [filters, setFilters] = useState({
    program: 'Sistem Informasi',
    angkatan: '2025',
    minimalScore: '650',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;
  const totalItems = 253;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleExport = () => {
    console.log('Exporting to Excel...');
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="relative bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 px-8 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">Score Analytics</h1>
        <div className="flex items-center gap-2 text-sm text-white/90">
          <span>Home</span>
          <span>{'>'}</span>
          <span>Score Analytics</span>
        </div>
      </div>

      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-full">
          {/* Filter Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2025">2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimal Score
                </label>
                <Input
                  type="number"
                  value={filters.minimalScore}
                  onChange={(e) => setFilters({ ...filters, minimalScore: e.target.value })}
                  className="w-full"
                  min="0"
                />
              </div>

              <div className="flex items-end">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Tampilkan
                </Button>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Mahasiswa Lulus TOEIC</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs text-gray-600 text-center mb-4">
                  TOEIC Prediction Batam Informatika Agustus 2025
                </p>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dataLulus}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div>
                <p className="text-xs text-gray-600 text-center mb-4">
                  TOEIC Official Batam Informatika Agustus 2025
                </p>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dataLulus}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Score Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Score Chart</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mb-4">
              Satian Informatika Agustus 2025
            </p>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataScoreChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Prediction" fill="#10b981" />
                <Bar dataKey="Official" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Table Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Table List Mahasiswa</h2>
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
                    <th className="px-4 py-3 text-left">Tipe</th>
                    <th className="px-4 py-3 text-left">Listening</th>
                    <th className="px-4 py-3 text-left">Structure</th>
                    <th className="px-4 py-3 text-left">Reading</th>
                    <th className="px-4 py-3 text-left">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, idx) => (
                    <tr key={row.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3">
                        <Checkbox />
                      </td>
                      <td className="px-4 py-3">{row.id}</td>
                      <td className="px-4 py-3">{row.npm}</td>
                      <td className="px-4 py-3">{row.nama}</td>
                      <td className="px-4 py-3">{row.jenis}</td>
                      <td className="px-4 py-3">{row.tipe}</td>
                      <td className="px-4 py-3">{row.listening}</td>
                      <td className="px-4 py-3">{row.structure}</td>
                      <td className="px-4 py-3">{row.reading}</td>
                      <td className="px-4 py-3 font-semibold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-600">
                Showing 1 to {itemsPerPage} of {totalItems} entries
              </p>

              <div className="flex gap-1">
                <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50">
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded ${
                      currentPage === i + 1
                        ? 'bg-purple-600 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">
                  <ChevronsRight className="w-4 h-4" />
                </button>

                <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">
                  Last
                </button>
              </div>
            </div>

            {/* Export Button */}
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
