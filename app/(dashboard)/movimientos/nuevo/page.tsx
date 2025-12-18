'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { movementService } from '@/services/movement.service';
import { establishmentService } from '@/services/establishment.service';
import { animalService } from '@/services/animal.service';
import { Establishment, Animal } from '@/types';
import { Loader2 } from 'lucide-react';

export default function NewMovementPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        originId: '',
        destinationId: '',
        dteNumber: '',
        selectedAnimals: [] as string[],
    });

    useEffect(() => {
        const fetchInitialData = async () => {
            if (user) {
                const ests = await establishmentService.getAll(); // Get all to allow selecting destination
                setEstablishments(ests);

                // Pre-select first owned establishment as origin
                const ownedEsts = ests.filter(e => e.ownerId === user.id);
                if (ownedEsts.length > 0) {
                    setFormData(prev => ({ ...prev, originId: ownedEsts[0].id }));
                    // Fetch animals for this origin
                    const animalsData = await animalService.getByEstablishment(ownedEsts[0].id);
                    setAnimals(animalsData.filter(a => a.status === 'HEALTHY'));
                }
            }
        };
        fetchInitialData();
    }, [user]);

    const handleOriginChange = async (originId: string) => {
        setFormData(prev => ({ ...prev, originId, selectedAnimals: [] }));
        const animalsData = await animalService.getByEstablishment(originId);
        setAnimals(animalsData.filter(a => a.status === 'HEALTHY'));
    };

    const handleAnimalToggle = (animalId: string) => {
        setFormData(prev => {
            const selected = prev.selectedAnimals.includes(animalId)
                ? prev.selectedAnimals.filter(id => id !== animalId)
                : [...prev.selectedAnimals, animalId];
            return { ...prev, selectedAnimals: selected };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        if (formData.originId === formData.destinationId) {
            alert('El origen y el destino no pueden ser el mismo.');
            return;
        }

        if (formData.selectedAnimals.length === 0) {
            alert('Debes seleccionar al menos un animal.');
            return;
        }

        setIsLoading(true);
        try {
            await movementService.create({
                originId: formData.originId,
                destinationId: formData.destinationId,
                animalIds: formData.selectedAnimals,
                dteNumber: formData.dteNumber,
                date: new Date().toISOString(),
                status: 'IN_TRANSIT',
            });

            // Update animal status (optional for MVP but good for realism)
            // In a real app, this would be transactional on the backend

            router.push('/movimientos');
        } catch (error) {
            console.error('Failed to create movement', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                    Nuevo Movimiento (DTE)
                </h2>
                <p className="text-slate-500">
                    Generar documento de tránsito electrónico
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Origen
                        </label>
                        <select
                            required
                            value={formData.originId}
                            onChange={(e) => handleOriginChange(e.target.value)}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        >
                            <option value="">Seleccionar Origen</option>
                            {establishments.filter(e => e.ownerId === user?.id).map(est => (
                                <option key={est.id} value={est.id}>{est.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Destino
                        </label>
                        <select
                            required
                            value={formData.destinationId}
                            onChange={(e) => setFormData({ ...formData, destinationId: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        >
                            <option value="">Seleccionar Destino</option>
                            {establishments.filter(e => e.id !== formData.originId).map(est => (
                                <option key={est.id} value={est.id}>{est.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Número de DTE
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.dteNumber}
                            onChange={(e) => setFormData({ ...formData, dteNumber: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                            placeholder="123456789"
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Seleccionar Animales ({formData.selectedAnimals.length})
                        </label>
                        <div className="border rounded-md max-h-60 overflow-y-auto p-2">
                            {animals.length === 0 ? (
                                <p className="text-sm text-slate-500 text-center py-4">No hay animales disponibles en el origen seleccionado.</p>
                            ) : (
                                <div className="space-y-2">
                                    {animals.map(animal => (
                                        <div key={animal.id} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id={`animal-${animal.id}`}
                                                checked={formData.selectedAnimals.includes(animal.id)}
                                                onChange={() => handleAnimalToggle(animal.id)}
                                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                                            />
                                            <label htmlFor={`animal-${animal.id}`} className="ml-2 text-sm text-slate-700">
                                                {animal.tagId} - {animal.category} ({animal.weight}kg)
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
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
                        Generar DTE
                    </button>
                </div>
            </form>
        </div>
    );
}
