'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Maximize2 } from 'lucide-react';

export default function TambahScoreTestPage() {
  const [formData, setFormData] = useState({
    npm: '',
    nama: '',
    keterangan: '',
    tanggalUjian: '',
    nilaiListening: '0',
    nilaiStructure: '0',
    nilaiReading: '0',
    tipeTest: 'Prediction',
    jenisTest: 'TOEIC',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleCancel = () => {
    setFormData({
      npm: '',
      nama: '',
      keterangan: '',
      tanggalUjian: '',
      nilaiListening: '0',
      nilaiStructure: '0',
      nilaiReading: '0',
      tipeTest: 'Prediction',
      jenisTest: 'TOEIC',
    });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="relative bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 px-8 py-12">
        <div className="absolute top-4 left-8">
          <button className="text-white hover:text-white/80 transition-colors">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute top-4 right-8">
          <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="UIB Logo"
                width={24}
                height={24}
                className="rounded object-cover"
              />
              
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Tambah Score Test</h1>

        <div className="flex items-center gap-2 text-sm text-white/90">
          <span>Home</span>
          <span>{'>'}</span>
          <span>Tambah Score Test</span>
        </div>
      </div>

      <div className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  NPM
                </label>
                <Input
                  type="text"
                  value={formData.npm}
                  onChange={(e) => setFormData({ ...formData, npm: e.target.value })}
                  className="w-full"
                  placeholder=""
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama
                </label>
                <Input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="w-full"
                  placeholder=""
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  keterangan Test
                </label>
                <Input
                  type="text"
                  value={formData.keterangan}
                  onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                  className="w-full"
                  placeholder=""
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Ujian
                </label>
                <Input
                  type="date"
                  value={formData.tanggalUjian}
                  onChange={(e) => setFormData({ ...formData, tanggalUjian: e.target.value })}
                  className="w-full"
                  placeholder="dd/mm/yyyy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nilai Listening
                </label>
                <Input
                  type="number"
                  value={formData.nilaiListening}
                  onChange={(e) => setFormData({ ...formData, nilaiListening: e.target.value })}
                  className="w-full"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nilai Structure
                </label>
                <Input
                  type="number"
                  value={formData.nilaiStructure}
                  onChange={(e) => setFormData({ ...formData, nilaiStructure: e.target.value })}
                  className="w-full"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nilai Reading
                </label>
                <Input
                  type="number"
                  value={formData.nilaiReading}
                  onChange={(e) => setFormData({ ...formData, nilaiReading: e.target.value })}
                  className="w-full"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipe Test
                </label>
                <Select
                  value={formData.tipeTest}
                  onValueChange={(value) => setFormData({ ...formData, tipeTest: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih tipe test" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Prediction">Prediction</SelectItem>
                    <SelectItem value="Official">Official</SelectItem>                   
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jenis Test
                </label>
                <Select
                  value={formData.jenisTest}
                  onValueChange={(value) => setFormData({ ...formData, jenisTest: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih jenis test" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TOEIC">TOEIC</SelectItem>
                    <SelectItem value="TOEFL">TOEFL</SelectItem>
                    <SelectItem value="IELTS">IELTS</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8"
                >
                  Simpan
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  className="border-red-500 text-red-500 hover:bg-red-50 px-8"
                >
                  Batal
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
