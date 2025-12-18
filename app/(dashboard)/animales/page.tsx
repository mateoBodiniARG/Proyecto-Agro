'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { animalService } from '@/services/animal.service';
import { establishmentService } from '@/services/establishment.service';
import { Animal, Establishment } from '@/types';
import { Plus, Beef, Activity } from 'lucide-react';

export default function AnimalsPage() {
    const { user } = useAuth();
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [selectedEstId, setSelectedEstId] = useState<string>('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (user) {
                const ests = await establishmentService.getByOwner(user.id);
                setEstablishments(ests);

                if (ests.length > 0) {
                    const firstId = ests[0].id;
                    setSelectedEstId(firstId);
                    const animalsData = await animalService.getByEstablishment(firstId);
                    setAnimals(animalsData);
                }
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleEstablishmentChange = async (estId: string) => {
        setSelectedEstId(estId);
        setLoading(true);
        const data = await animalService.getByEstablishment(estId);
        setAnimals(data);
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Hacienda
                    </h2>
                    <p className="text-slate-500">
                        Control de stock y sanidad
                    </p>
                </div>
                <Link
                    href="/animales/new"
                    className="flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Registrar Animal
                </Link>
            </div>

            {/* Filter by Establishment */}
            <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border">
                <label className="text-sm font-medium text-slate-700">
                    Filtrar por Establecimiento:
                </label>
                <select
                    value={selectedEstId}
                    onChange={(e) => handleEstablishmentChange(e.target.value)}
                    className="rounded-md border border-slate-300 py-1.5 pl-3 pr-8 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                >
                    {establishments.map((est) => (
                        <option key={est.id} value={est.id}>
                            {est.name}
                        </option>
                    ))}
                </select>
            </div>

            {loading ? (
                <div className="text-center py-10">Cargando...</div>
            ) : animals.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-slate-300 p-12 text-center">
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">
                        No hay animales registrados
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        En este establecimiento.
                    </p>
                </div>
            ) : (
                <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Caravana / ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Categoría
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Peso (kg)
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
                            {animals.map((animal) => (
                                <tr key={animal.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                        {animal.tagId}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {animal.category}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {animal.weight}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${animal.status === 'HEALTHY' ? 'bg-green-100 text-green-800' :
                                                animal.status === 'SICK' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {animal.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 hover:text-emerald-900 cursor-pointer">
                                        Ver Ficha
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
