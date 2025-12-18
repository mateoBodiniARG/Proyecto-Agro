import Link from 'next/link';
import { Home, MapPinOff } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 px-4 text-center">
            <div className="mb-8 p-6 bg-white rounded-full shadow-lg ring-1 ring-slate-900/5">
                <MapPinOff className="h-16 w-16 text-emerald-600" />
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-4">
                Tranquera Cerrada
            </h1>

            <p className="text-lg text-slate-600 max-w-md mb-8">
                Parece que te has alejado demasiado del casco principal. La página que buscas no existe o ha sido movida a otro lote.
            </p>

            <div className="flex gap-4">
                <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
                >
                    <Home className="mr-2 h-4 w-4" />
                    Volver al Inicio
                </Link>
            </div>

            <div className="mt-12 text-sm text-slate-400">
                Error 404 - Agro Gestión Campo
            </div>
        </div>
    );
}
