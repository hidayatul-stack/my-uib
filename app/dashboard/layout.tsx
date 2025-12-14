'use client';

import Image from 'next/image';
import { Home, Layers, Upload, PieChart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const menuItems = [
	{ icon: Home, label: 'Dashboard', href: '/#' },
	{ icon: Layers, label: 'Score Test', href: '/dashboard/score-test' },
	{ icon: Upload, label: 'Upload Score Test', href: '/#' },
	{ icon: PieChart, label: 'Score Analytics', href: '/dashboard/analytics' },
	{ icon: PieChart, label: 'Mandorin Score', href: '/dashboard/mandorin' },
	{ icon: PieChart, label: 'Score Pegawai', href: '/dashboard/score-pegawai' },
];

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();

	return (
		<div className="flex min-h-screen bg-gray-50">
			<aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
				<div className="p-6 border-b border-gray-200">
					<div className="flex items-center gap-2">
						<Image
							src="/logo.png"
							alt="UIB Logo"
							width={32}
							height={32}
							className="rounded"
						/>
						<span className="font-semibold text-gray-800">UIB UCLC</span>
					</div>
				</div>

				<nav className="flex-1 p-4">
					<ul className="space-y-2">
						{menuItems.map((item) => {
							const Icon = item.icon;
							const isActive = pathname === item.href;

							return (
								<li key={item.href}>
									<Link
										href={item.href}
										className={cn(
											'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
											isActive
												? 'bg-gray-100 text-gray-900'
												: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
										)}
									>
										<Icon className="w-5 h-5" />
										{item.label}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
			</aside>

			<main className="flex-1 flex flex-col">
				{children}

				<footer className="mt-auto py-6 px-8 bg-white border-t border-gray-200">
					<p className="text-sm text-gray-500">
						2025 © Copyright Universitas Internasional Batam
					</p>
				</footer>
			</main>
		</div>
	);
}
