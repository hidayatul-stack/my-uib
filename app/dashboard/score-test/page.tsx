import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function ScoreTestPage() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 px-8 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">Score Test</h1>
        <div className="flex items-center gap-2 text-sm text-white/90">
          <span>Home</span>
          <span>{'>'}</span>
          <span>Score Test</span>
        </div>
      </div>

      <div className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-end mb-6">
            <Link href="/dashboard/score-test/add">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Score Test
              </Button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <p className="text-gray-600">Daftar Score Test akan ditampilkan di sini.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
