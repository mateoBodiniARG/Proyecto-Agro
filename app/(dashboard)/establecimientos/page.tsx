'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { establishmentService } from '@/services/establishment.service';
import { Establishment } from '@/types';
import { Plus, MapPin, Ruler } from 'lucide-react';

export default function EstablishmentsPage() {
    const { user } = useAuth();
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEstablishments = async () => {
            if (user) {
                // In a real app, we might fetch all if admin, or only owned if producer
                // For MVP/LocalStorage, we'll just fetch all for now or filter by owner
                const data = await establishmentService.getByOwner(user.id);
                setEstablishments(data);
                setLoading(false);
            }
        };
        fetchEstablishments();
    }, [user]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Establecimientos
                    </h2>
                    <p className="text-slate-500">
                        Gestiona tus campos y predios
                    </p>
                </div>
                <Link
                    href="/establecimientos/new"
                    className="flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Establecimiento
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Cargando...</div>
            ) : establishments.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-slate-300 p-12 text-center">
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">
                        No hay establecimientos
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Comienza registrando tu primer campo.
                    </p>
                    <div className="mt-6">
                        <Link
                            href="/establecimientos/new"
                            className="inline-flex items-center rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Registrar Campo
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {establishments.map((est) => (
                        <div
                            key={est.id}
                            className="overflow-hidden rounded-lg border bg-white shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    {est.name}
                                </h3>
                                <div className="mt-4 space-y-2">
                                    <div className="flex items-center text-sm text-slate-500">
                                        <MapPin className="mr-2 h-4 w-4" />
                                        {est.location}
                                    </div>
                                    <div className="flex items-center text-sm text-slate-500">
                                        <Ruler className="mr-2 h-4 w-4" />
                                        {est.hectares} Hectáreas
                                    </div>
                                    <div className="mt-2 text-xs font-mono text-slate-400">
                                        RENSPA: {est.renspa}
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-50 px-6 py-3">
                                <Link
                                    href={`/establecimientos/${est.id}`}
                                    className="text-sm font-medium text-emerald-600 hover:text-emerald-500"
                                >
                                    Ver detalles &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
