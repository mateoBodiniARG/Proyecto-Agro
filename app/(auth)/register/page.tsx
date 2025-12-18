'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { Role } from '@/types';
import { Select } from '@/components/ui/Select';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'PRODUCER' as Role,
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await register(formData);
        } catch (err: any) {
            setError(err.message || 'Error al registrarse');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                    Crear Cuenta
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                    Únete a Agro Gestión Campo
                </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Nombre Completo
                    </label>
                    <div className="mt-1">
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            className="block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Email
                    </label>
                    <div className="mt-1">
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            className="block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="role"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Rol
                    </label>
                    <div className="mt-1">
                        <Select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={(e) =>
                                setFormData({ ...formData, role: e.target.value as Role })
                            }
                        >
                            <option value="PRODUCER">Productor</option>
                            <option value="VET">Veterinario</option>
                            <option value="TRANSPORTER">Transportista</option>
                            <option value="ADMIN">Administrador</option>
                        </Select>
                    </div>
                </div>

                {error && (
                    <div className="rounded-md bg-red-50 p-3 text-sm text-red-500">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50"
                >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Registrarse
                </button>
            </form>

            <div className="text-center text-sm">
                <span className="text-slate-500">¿Ya tienes cuenta?</span>{' '}
                <Link
                    href="/login"
                    className="font-medium text-emerald-600 hover:text-emerald-500"
                >
                    Inicia sesión
                </Link>
            </div>
        </div>
    );
}
