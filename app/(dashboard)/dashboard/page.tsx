'use client';

import { useAuth } from '@/hooks/useAuth';
import { Building2, Beef, Truck, AlertCircle } from 'lucide-react';

// Simple Card Component since we haven't installed shadcn components yet
function StatCard({ title, value, icon: Icon, description }: any) {
    return (
        <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between space-y-0 pb-2">
                <h3 className="text-sm font-medium tracking-tight text-slate-500">
                    {title}
                </h3>
                <Icon className="h-4 w-4 text-slate-500" />
            </div>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-slate-500">{description}</p>
        </div>
    );
}

export default function DashboardPage() {
    const { user } = useAuth();

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                    Dashboard
                </h2>
                <p className="text-slate-500">
                    Bienvenido de nuevo, {user?.name}
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Establecimientos"
                    value="3"
                    icon={Building2}
                    description="Activos actualmente"
                />
                <StatCard
                    title="Total Hacienda"
                    value="1,240"
                    icon={Beef}
                    description="+20 este mes"
                />
                <StatCard
                    title="Movimientos"
                    value="12"
                    icon={Truck}
                    description="En tránsito"
                />
                <StatCard
                    title="Alertas Sanitarias"
                    value="2"
                    icon={AlertCircle}
                    description="Requieren atención"
                />
            </div>

            {/* Recent Activity Placeholder */}
            <div className="rounded-lg border bg-white shadow-sm">
                <div className="p-6">
                    <h3 className="text-lg font-medium">Actividad Reciente</h3>
                    <div className="mt-4 space-y-4">
                        <div className="flex items-center justify-between border-b pb-4">
                            <div>
                                <p className="font-medium">Movimiento #DTE-2024-001</p>
                                <p className="text-sm text-slate-500">Origen: La Estancia &rarr; Destino: Frigorífico</p>
                            </div>
                            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                                En Tránsito
                            </span>
                        </div>
                        <div className="flex items-center justify-between border-b pb-4">
                            <div>
                                <p className="font-medium">Vacunación Aftosa</p>
                                <p className="text-sm text-slate-500">Lote #45 - 200 Animales</p>
                            </div>
                            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                Completado
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
