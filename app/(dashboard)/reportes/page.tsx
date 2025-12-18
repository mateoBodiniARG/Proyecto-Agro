'use client';

import { useState } from 'react';
import {
    BarChart3,
    PieChart,
    FileText,
    Download,
    TrendingUp,
    AlertTriangle,
    Beef,
    DollarSign
} from 'lucide-react';

export default function ReportsPage() {
    const [generating, setGenerating] = useState<string | null>(null);

    const handleExport = (type: string, format: 'PDF' | 'EXCEL') => {
        setGenerating(`${type}-${format}`);
        // Simulate generation delay
        setTimeout(() => {
            setGenerating(null);
            alert(`Reporte de ${type} exportado exitosamente a ${format}`);
        }, 1500);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reportes y Análisis</h1>
                <p className="text-slate-500">
                    Visualiza el rendimiento de tu campo y exporta documentación oficial.
                </p>
            </div>

            {/* Key Metrics Cards (Mock Data) */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Stock Total</p>
                            <p className="text-2xl font-bold text-slate-900">1,245</p>
                        </div>
                        <div className="p-3 bg-emerald-100 rounded-full">
                            <Beef className="h-6 w-6 text-emerald-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-emerald-600">
                        <TrendingUp className="mr-1 h-4 w-4" />
                        <span>+12% vs mes anterior</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Sanidad Pendiente</p>
                            <p className="text-2xl font-bold text-slate-900">45</p>
                        </div>
                        <div className="p-3 bg-amber-100 rounded-full">
                            <AlertTriangle className="h-6 w-6 text-amber-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-amber-600">
                        <span>Requiere atención inmediata</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Ingresos del Mes</p>
                            <p className="text-2xl font-bold text-slate-900">$15.2M</p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full">
                            <DollarSign className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-emerald-600">
                        <TrendingUp className="mr-1 h-4 w-4" />
                        <span>+5% vs mes anterior</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Docs. Generados</p>
                            <p className="text-2xl font-bold text-slate-900">28</p>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-full">
                            <FileText className="h-6 w-6 text-purple-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-slate-500">
                        <span>DTEs y Recetas</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Available Reports List */}
                <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                    <div className="border-b bg-slate-50 px-6 py-4">
                        <h3 className="font-semibold text-slate-900 flex items-center">
                            <FileText className="mr-2 h-5 w-5 text-slate-500" />
                            Reportes Disponibles
                        </h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {[
                            { name: 'Existencias por Categoría', desc: 'Detalle de stock actual clasificado por categorías.' },
                            { name: 'Planilla de Movimientos', desc: 'Resumen mensual de ingresos y egresos de hacienda.' },
                            { name: 'Registro Sanitario', desc: 'Historial de tratamientos y vacunaciones aplicadas.' },
                            { name: 'Balance Económico', desc: 'Informe contable de ingresos y gastos operativos.' }
                        ].map((report, idx) => (
                            <div key={idx} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                <div>
                                    <h4 className="font-medium text-slate-900">{report.name}</h4>
                                    <p className="text-sm text-slate-500">{report.desc}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleExport(report.name, 'PDF')}
                                        disabled={generating !== null}
                                        className="inline-flex items-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded text-slate-700 bg-white hover:bg-slate-50 focus:outline-none"
                                    >
                                        {generating === `${report.name}-PDF` ? '...' : 'PDF'}
                                    </button>
                                    <button
                                        onClick={() => handleExport(report.name, 'EXCEL')}
                                        disabled={generating !== null}
                                        className="inline-flex items-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded text-slate-700 bg-white hover:bg-slate-50 focus:outline-none"
                                    >
                                        {generating === `${report.name}-EXCEL` ? '...' : 'Excel'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Placeholders */}
                <div className="grid gap-6 content-start">
                    <div className="rounded-xl border bg-emerald-900 text-white p-6 shadow-md">
                        <h3 className="text-lg font-bold mb-2">Reportes Personalizados</h3>
                        <p className="text-emerald-100 mb-6 text-sm">
                            ¿Necesitas un informe específico para Senasa o para tu contador?
                            Contáctanos para configurar reportes a medida en tu plan Empresa.
                        </p>
                        <button className="w-full bg-white text-emerald-900 font-semibold py-2 px-4 rounded hover:bg-emerald-50 transition-colors">
                            Solicitar Asesoría
                        </button>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h3 className="font-semibold text-slate-900 mb-4 flex items-center">
                            <PieChart className="mr-2 h-5 w-5 text-slate-500" />
                            Distribución de Stock
                        </h3>
                        {/* Mock Chart Visual */}
                        <div className="h-48 flex items-end justify-between space-x-2 px-4 pb-4 border-b border-l border-slate-200">
                            <div className="w-1/5 bg-emerald-200 rounded-t h-[60%] relative group">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Vacas</div>
                            </div>
                            <div className="w-1/5 bg-emerald-300 rounded-t h-[80%] relative group">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Terneros</div>
                            </div>
                            <div className="w-1/5 bg-emerald-400 rounded-t h-[40%] relative group">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Novillos</div>
                            </div>
                            <div className="w-1/5 bg-emerald-500 rounded-t h-[30%] relative group">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Toros</div>
                            </div>
                        </div>
                        <div className="mt-4 text-center text-xs text-slate-500">
                            Visualización simplificada de categorías principales
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
