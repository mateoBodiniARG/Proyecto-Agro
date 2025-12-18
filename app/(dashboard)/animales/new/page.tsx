'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { animalService } from '@/services/animal.service';
import { establishmentService } from '@/services/establishment.service';
import { Establishment, AnimalCategory, AnimalStatus } from '@/types';
import { Loader2 } from 'lucide-react';

export default function NewAnimalPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        establishmentId: '',
        tagId: '',
        category: 'COW' as AnimalCategory,
        weight: '',
        status: 'HEALTHY' as AnimalStatus,
    });

    useEffect(() => {
        const fetchEsts = async () => {
            if (user) {
                const data = await establishmentService.getByOwner(user.id);
                setEstablishments(data);
                if (data.length > 0) {
                    setFormData(prev => ({ ...prev, establishmentId: data[0].id }));
                }
            }
        };
        fetchEsts();
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);
        try {
            await animalService.create({
                establishmentId: formData.establishmentId,
                tagId: formData.tagId,
                category: formData.category,
                weight: Number(formData.weight),
                status: formData.status,
            });
            router.push('/animales');
        } catch (error) {
            console.error('Failed to create animal', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                    Registrar Animal
                </h2>
                <p className="text-slate-500">
                    Alta de ganado al stock
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Establecimiento
                        </label>
                        <select
                            required
                            value={formData.establishmentId}
                            onChange={(e) => setFormData({ ...formData, establishmentId: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        >
                            {establishments.map(est => (
                                <option key={est.id} value={est.id}>{est.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Caravana / ID
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.tagId}
                            onChange={(e) => setFormData({ ...formData, tagId: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="A-1234"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Categoría
                        </label>
                        <select
                            required
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value as AnimalCategory })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        >
                            <option value="COW">Vaca</option>
                            <option value="BULL">Toro</option>
                            <option value="CALF">Ternero</option>
                            <option value="STEER">Novillo</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Peso (kg)
                        </label>
                        <input
                            type="number"
                            required
                            min="1"
                            value={formData.weight}
                            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="350"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Estado Sanitario
                        </label>
                        <select
                            required
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value as AnimalStatus })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        >
                            <option value="HEALTHY">Sano</option>
                            <option value="SICK">Enfermo</option>
                            <option value="SOLD">Vendido</option>
                            <option value="DECEASED">Muerto</option>
                        </select>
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
                        Guardar Animal
                    </button>
                </div>
            </form>
        </div>
    );
}
