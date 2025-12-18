'use client';

import { useState, useEffect } from 'react';
import { Bell, Check, Clock, AlertTriangle, Info } from 'lucide-react';
import { Alert, AlertType } from '@/types/models';
import { alertService } from '@/services/alert.service';

export default function AlertsPage() {
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAlerts();
    }, []);

    const loadAlerts = async () => {
        setLoading(true);
        // Simular userId
        const userId = 'demo-user-id';

        // Generar alertas demo si no existen
        await alertService.generateDemoAlerts(userId);

        const data = await alertService.getByUser(userId);
        setAlerts(data);
        setLoading(false);
    };

    const handleMarkAsRead = async (id: string) => {
        await alertService.markAsRead(id);
        // Actualizar estado local
        setAlerts(prev => prev.map(a =>
            a.id === id ? { ...a, isRead: true } : a
        ));
    };

    const getIcon = (type: AlertType) => {
        switch (type) {
            case 'VACCINATION': return <AlertTriangle className="h-5 w-5 text-amber-600" />;
            case 'DOCUMENT_EXPIRY': return <Clock className="h-5 w-5 text-red-600" />;
            case 'STOCK_LOW': return <AlertTriangle className="h-5 w-5 text-orange-600" />;
            default: return <Info className="h-5 w-5 text-blue-600" />;
        }
    };

    const getBgColor = (type: AlertType) => {
        switch (type) {
            case 'VACCINATION': return 'bg-amber-50';
            case 'DOCUMENT_EXPIRY': return 'bg-red-50';
            case 'STOCK_LOW': return 'bg-orange-50';
            default: return 'bg-blue-50';
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Alertas</h1>
                <p className="text-slate-500">Notificaciones importantes sobre tu establecimiento.</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Cargando alertas...</div>
                ) : alerts.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        <Bell className="h-12 w-12 mx-auto mb-4 opacity-20" />
                        <p>No tienes alertas pendientes.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className={`p-4 transition-colors flex items-start sm:items-center gap-4 ${alert.isRead ? 'bg-white opacity-60' : 'bg-slate-50 hover:bg-slate-100'
                                    }`}
                            >
                                <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${getBgColor(alert.type)}`}>
                                    {getIcon(alert.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1">
                                        <p className={`text-sm font-medium ${alert.isRead ? 'text-slate-600' : 'text-slate-900'}`}>
                                            {alert.message}
                                        </p>
                                        <span className="text-xs text-slate-400 whitespace-nowrap sm:ml-4">
                                            {new Date(alert.date).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        {alert.type === 'VACCINATION' ? 'Sanidad' :
                                            alert.type === 'DOCUMENT_EXPIRY' ? 'Documentación' : 'Sistema'}
                                    </p>
                                </div>
                                {!alert.isRead && (
                                    <button
                                        onClick={() => handleMarkAsRead(alert.id)}
                                        className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
                                        title="Marcar como leída"
                                    >
                                        <Check className="h-5 w-5" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
