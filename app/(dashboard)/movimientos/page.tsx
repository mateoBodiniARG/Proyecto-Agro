'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { movementService } from '@/services/movement.service';
import { establishmentService } from '@/services/establishment.service';
import { Movement, Establishment } from '@/types';
import { Plus, Truck, ArrowRight } from 'lucide-react';

export default function MovementsPage() {
    const { user } = useAuth();
    const [movements, setMovements] = useState<Movement[]>([]);
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (user) {
                // Fetch establishments to resolve names
                const allEsts = await establishmentService.getAll();
                setEstablishments(allEsts);

                // Fetch movements based on role (simplified for MVP)
                const allMovements = await movementService.getAll();
                setMovements(allMovements);
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const getEstName = (id: string) => {
        return establishments.find(e => e.id === id)?.name || 'Desconocido';
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Movimientos
                    </h2>
                    <p className="text-slate-500">
                        Gestión de DTE y Guías de traslado
                    </p>
                </div>
                <Link
                    href="/movimientos/nuevo"
                    className="flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Movimiento
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Cargando...</div>
            ) : movements.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-slate-300 p-12 text-center">
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">
                        No hay movimientos registrados
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Genera tu primer DTE para trasladar hacienda.
                    </p>
                </div>
            ) : (
                <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    DTE / Fecha
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Origen &rarr; Destino
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Animales
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Estado
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {movements.map((movement) => (
                                <tr key={movement.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-slate-900">
                                            {movement.dteNumber}
                                        </div>
                                        <div className="text-sm text-slate-500">
                                            {new Date(movement.date).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-sm text-slate-900">
                                            <span className="font-medium">{getEstName(movement.originId)}</span>
                                            <ArrowRight className="mx-2 h-4 w-4 text-slate-400" />
                                            <span className="font-medium">{getEstName(movement.destinationId)}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {movement.animalIds.length} cabezas
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${movement.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                                                movement.status === 'IN_TRANSIT' ? 'bg-yellow-100 text-yellow-800' :
                                                    movement.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {movement.status === 'IN_TRANSIT' ? 'En Tránsito' :
                                                movement.status === 'COMPLETED' ? 'Finalizado' :
                                                    movement.status === 'PENDING' ? 'Pendiente' : 'Rechazado'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 hover:text-emerald-900 cursor-pointer">
                                        Ver Detalle
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
