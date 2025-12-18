'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { establishmentService } from '@/services/establishment.service';
import { Loader2 } from 'lucide-react';

export default function NewEstablishmentPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        renspa: '',
        hectares: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);
        try {
            await establishmentService.create({
                ownerId: user.id,
                name: formData.name,
                location: formData.location,
                renspa: formData.renspa,
                hectares: Number(formData.hectares),
            });
            router.push('/establecimientos');
        } catch (error) {
            console.error('Failed to create establishment', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                    Nuevo Establecimiento
                </h2>
                <p className="text-slate-500">
                    Registra un nuevo campo en el sistema
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Nombre del Establecimiento
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="Ej: La Estancia"
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Ubicación / Dirección
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="Ej: Ruta 5 Km 120, Buenos Aires"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            RENSPA
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.renspa}
                            onChange={(e) => setFormData({ ...formData, renspa: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="00.000.0.00000/00"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Hectáreas
                        </label>
                        <input
                            type="number"
                            required
                            min="1"
                            value={formData.hectares}
                            onChange={(e) => setFormData({ ...formData, hectares: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="100"
                        />
                    </div>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex justify-center rounded-md border border-transparent bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50"
                    >
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Guardar Establecimiento
                    </button>
                </div>
            </form>
        </div>
    );
}
