'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Building2,
    Beef,
    Truck,
    FileText,
    Settings,
    LogOut,
    User,
    Bell,
    DollarSign,
    CreditCard,
    BarChart3
} from 'lucide-react';

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const links = [
        {
            href: '/dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard,
            roles: ['PRODUCER', 'VET', 'TRANSPORTER', 'ADMIN'],
        },
        {
            href: '/establecimientos',
            label: 'Establecimientos',
            icon: Building2,
            roles: ['PRODUCER', 'ADMIN'],
        },
        {
            href: '/animales',
            label: 'Hacienda',
            icon: Beef,
            roles: ['PRODUCER', 'VET'],
        },
        {
            href: '/movimientos',
            label: 'Movimientos',
            icon: Truck,
            roles: ['PRODUCER', 'TRANSPORTER', 'ADMIN'],
        },
        {
            href: '/documentos',
            label: 'Documentación',
            icon: FileText,
            roles: ['PRODUCER', 'VET', 'ADMIN'],
        },
        {
            href: '/reportes',
            label: 'Reportes',
            icon: BarChart3,
            roles: ['PRODUCER', 'ADMIN'],
        },
        {
            href: '/alertas',
            label: 'Alertas',
            icon: Bell,
            roles: ['PRODUCER', 'VET', 'ADMIN'],
        },
        {
            href: '/contabilidad',
            label: 'Contabilidad',
            icon: DollarSign,
            roles: ['PRODUCER', 'ADMIN'],
        },
        {
            href: '/planes',
            label: 'Planes',
            icon: CreditCard,
            roles: ['PRODUCER', 'VET', 'TRANSPORTER', 'ADMIN'],
        },
        {
            href: '/admin',
            label: 'Administración',
            icon: Settings,
            roles: ['ADMIN'],
        },
    ];

    const filteredLinks = links.filter((link) =>
        user && link.roles.includes(user.role)
    );

    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
            <div className="flex h-16 items-center justify-center border-b border-slate-800">
                <h1 className="text-xl font-bold text-emerald-400">Agro Gestión</h1>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-2">
                    {filteredLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                )}
                            >
                                <Icon className="mr-3 h-5 w-5" />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="border-t border-slate-800 p-4">
                <div className="flex items-center mb-4">
                    <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-white">{user?.name}</p>
                        <p className="text-xs text-slate-400">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex w-full items-center rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                    <LogOut className="mr-3 h-5 w-5" />
                    Cerrar Sesión
                </button>
            </div>
        </div>
    );
}
