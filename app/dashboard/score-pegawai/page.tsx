'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const dataDosenInggris = [
  { name: 'Belum Ujian', value: 165 },
  { name: 'Tidak Lulus', value: 0 },
  { name: 'Lulus Ujian', value: 0 },
];

const dataDosenDTY = [
  { name: 'Belum Ujian', value: 65 },
  { name: 'Tidak Lulus', value: 0 },
  { name: 'Lulus Ujian', value: 0 },
];

const dataDosenDTI = [
  { name: 'Belum Ujian', value: 25 },
  { name: 'Tidak Lulus', value: 0 },
  { name: 'Lulus Ujian', value: 0 },
];

const dataPegawaiKeseluruhan = [
  { name: 'Belum Ujian', value: 521 },
  { name: 'Tidak Lulus', value: 0 },
  { name: 'Lulus Ujian', value: 0 },
];

export default function ScorePegawaiPage() {
  const [filters, setFilters] = useState({
    tahun: '2025',
    minimalScore: '605',
  });

  return (
    <div className="flex-1 flex flex-col">
      <div className="relative bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 px-8 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">Score Analytics Pegawai</h1>
        <div className="flex items-center gap-2 text-sm text-white/90">
          <span>Home</span>
          <span>{'>'}</span>
          <span>Score Analytics Pegawai</span>
        </div>
      </div>

      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-full space-y-6">
          {/* Filter Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tahun Ujian
                </label>
                <Select
                  value={filters.tahun}
                  onValueChange={(value) => setFilters({ ...filters, tahun: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih tahun ujian" />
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

          {/* Chart Kelulusan Ujian Inggris Dosen */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Kelulusan Ujian Inggris Dosen</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={dataDosenInggris}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={90} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#000000" name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart Kelulusan Ujian Inggris Dosen DTY */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Chart Kelulusan Ujian Inggris Dosen DTY</h2>
                <div className="flex gap-2">
                  <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                  <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dataDosenDTY}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#000000" name="Total" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Chart Kelulusan Ujian Inggris Dosen DTI */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Chart Kelulusan Ujian Inggris Dosen DTI</h2>
                <div className="flex gap-2">
                  <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                  <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dataDosenDTI}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#000000" name="Total" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart Kelulusan Ujian Inggris Pegawai Keseluruhan */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Chart Kelulusan Ujian Inggris Pegawai Keseluruhan</h2>
              <div className="flex gap-2">
                <button className="text-gray-500 hover:text-gray-700 text-sm">−</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm">◻</button>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={dataPegawaiKeseluruhan}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={90} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#000000" name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
