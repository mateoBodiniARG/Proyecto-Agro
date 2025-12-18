'use client';

import { useState } from 'react';
import { Check, Star, Shield, Zap } from 'lucide-react';
import { SubscriptionPlan } from '@/types/models';

const PLANS: SubscriptionPlan[] = [
    {
        id: 'BASIC',
        name: 'Plan Básico',
        price: 0,
        features: [
            'Gestión de 1 establecimiento',
            'Hasta 50 animales',
            'Soporte por email',
            'Alertas básicas'
        ]
    },
    {
        id: 'PROFESSIONAL',
        name: 'Plan Profesional',
        price: 15000,
        features: [
            'Gestión de 3 establecimientos',
            'Hasta 500 animales',
            'Gestión Documental Completa',
            'Módulo Contable',
            'Soporte prioritario',
            'Alertas vía WhatsApp (Próximamente)'
        ],
        isPopular: true
    },
    {
        id: 'ENTERPRISE',
        name: 'Plan Empresa',
        price: 45000,
        features: [
            'Establecimientos ilimitados',
            'Animales ilimitados',
            'API Personalizada',
            'Capacitación dedicada',
            'Reportes a medida',
            'Soporte 24/7'
        ]
    }
];

export default function PlansPage() {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [currentPlanId, setCurrentPlanId] = useState<string>('BASIC'); // Plan por defecto
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'ANNUAL'>('MONTHLY');

    // Calculate effective monthly price for annual (approx 20% off)
    const getPrice = (basePrice: number) => {
        if (basePrice === 0) return 0;
        return billingCycle === 'ANNUAL' ? basePrice * 0.8 : basePrice;
    };

    const handleSubscribe = async (planId: string) => {
        setSelectedPlan(planId);
        setIsProcessing(true);

        // Simular proceso de pago
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setShowSuccess(true);
    };

    const handleCloseSuccess = () => {
        if (selectedPlan) {
            setCurrentPlanId(selectedPlan);
        }
        setShowSuccess(false);
        setSelectedPlan(null);
    };

    if (showSuccess) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4 animate-in fade-in zoom-in duration-500">
                <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <Check className="h-10 w-10 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">¡Felicitaciones!</h2>
                <p className="text-slate-600 max-w-md mb-8">
                    Tu suscripción al plan <strong>{PLANS.find(p => p.id === selectedPlan)?.name}</strong> ({billingCycle === 'ANNUAL' ? 'Anual' : 'Mensual'}) ha sido activada con éxito.
                </p>
                <button
                    onClick={handleCloseSuccess}
                    className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-colors"
                >
                    Volver a los planes
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Elige el plan ideal para tu campo</h1>
                <p className="text-lg text-slate-500">
                    Comienza gratis y escala a medida que crece tu producción. Sin contratos a largo plazo.
                </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex justify-center items-center gap-4 pt-4">
                <span className={`text-sm font-medium ${billingCycle === 'MONTHLY' ? 'text-slate-900' : 'text-slate-500'}`}>
                    Mensual
                </span>
                <button
                    onClick={() => setBillingCycle(prev => prev === 'MONTHLY' ? 'ANNUAL' : 'MONTHLY')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${billingCycle === 'ANNUAL' ? 'bg-emerald-600' : 'bg-slate-200'
                        }`}
                >
                    <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${billingCycle === 'ANNUAL' ? 'translate-x-6' : 'translate-x-1'
                            }`}
                    />
                </button>
                <span className={`text-sm font-medium ${billingCycle === 'ANNUAL' ? 'text-slate-900' : 'text-slate-500'}`}>
                    Anual <span className="text-emerald-600 font-bold ml-1">(Ahorra 20%)</span>
                </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 lg:gap-8 max-w-7xl mx-auto pt-8">
                {PLANS.map((plan) => {
                    const isCurrentPlan = plan.id === currentPlanId;
                    return (
                        <div
                            key={plan.id}
                            className={`relative flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:shadow-md ${isCurrentPlan
                                    ? 'border-emerald-600 bg-emerald-50/10 ring-2 ring-emerald-600 ring-offset-2'
                                    : plan.isPopular
                                        ? 'border-emerald-600 bg-white ring-1 ring-emerald-600'
                                        : 'border-slate-200 bg-white'
                                }`}
                        >
                            {isCurrentPlan && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white shadow-sm flex items-center gap-1">
                                    <Check className="h-3 w-3" /> Plan Actual
                                </div>
                            )}

                            {!isCurrentPlan && plan.isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-1 text-xs font-semibold text-white shadow-sm">
                                    Más Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                                <div className="mt-4 flex flex-col">
                                    <div className="flex items-baseline text-slate-900">
                                        <span className="text-4xl font-bold tracking-tight">
                                            {plan.price === 0 ? 'Gratis' : `$${getPrice(plan.price).toLocaleString('es-AR')}`}
                                        </span>
                                        {plan.price > 0 && <span className="text-sm font-semibold text-slate-500 ml-1">/mes</span>}
                                    </div>
                                    {billingCycle === 'ANNUAL' && plan.price > 0 && (
                                        <span className="text-sm text-slate-400 font-medium mt-1 line-through decoration-slate-400">
                                            ${plan.price.toLocaleString('es-AR')}/mes
                                        </span>
                                    )}
                                </div>
                                <p className="mt-2 text-sm text-slate-500">
                                    {plan.price === 0
                                        ? 'Para pequeños productores'
                                        : billingCycle === 'ANNUAL'
                                            ? `Facturado anualmente $${(getPrice(plan.price) * 12).toLocaleString('es-AR')}`
                                            : 'Facturación mensual automática'
                                    }
                                </p>
                            </div>

                            <ul className="mb-8 space-y-4 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start">
                                        <div className={`flex-shrink-0 p-1 rounded-full mr-3 ${isCurrentPlan ? 'bg-emerald-100' : plan.isPopular ? 'bg-slate-100' : 'bg-slate-100'
                                            }`}>
                                            <Check className={`h-3 w-3 ${isCurrentPlan ? 'text-emerald-600' : 'text-slate-600'
                                                }`} />
                                        </div>
                                        <span className="text-sm text-slate-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleSubscribe(plan.id)}
                                disabled={isProcessing || isCurrentPlan}
                                className={`w-full rounded-lg px-4 py-3 text-sm font-semibold shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${isCurrentPlan
                                        ? 'bg-emerald-600 text-white cursor-default opacity-100'
                                        : plan.isPopular
                                            ? 'bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline-slate-900'
                                            : 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'
                                    } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isProcessing && selectedPlan === plan.id ? 'Procesando...' :
                                    isCurrentPlan ? 'Plan Actual' :
                                        plan.price === 0 ? 'Comenzar Gratis' : 'Suscribirse Ahora'}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto pt-12">
                <div className="flex flex-col items-center text-center p-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-emerald-600">
                        <Shield className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Pago Seguro</h3>
                    <p className="text-sm text-slate-500">Tus datos están protegidos con encriptación de grado bancario.</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-emerald-600">
                        <Zap className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Activación Inmediata</h3>
                    <p className="text-sm text-slate-500">Accede a las funciones premium al instante después del pago.</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-emerald-600">
                        <Star className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Cancela cuando quieras</h3>
                    <p className="text-sm text-slate-500">Sin compromisos ni letra chica. Eres libre de cambiar.</p>
                </div>
            </div>
        </div>
    );
}
