'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export function PricingSection() {
    const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'ANNUAL'>('MONTHLY');

    const plans = [
        {
            name: 'Plan Básico',
            monthlyPrice: 0,
            annualPrice: 0,
            description: 'Para pequeños productores que recién comienzan.',
            features: ['Gestión de 1 establecimiento', 'Hasta 50 animales', 'Soporte por email', 'Alertas básicas'],
            cta: 'Comenzar Gratis',
            href: '/register',
            popular: false,
            color: 'slate'
        },
        {
            name: 'Plan Profesional',
            monthlyPrice: 15000,
            annualPrice: 12000, // 20% discount approx
            description: 'Para productores en crecimiento que necesitan más control.',
            features: ['Gestión de 3 establecimientos', 'Hasta 500 animales', 'Gestión Documental Completa', 'Módulo Contable', 'Soporte prioritario'],
            cta: 'Prueba 30 días gratis',
            href: '/register',
            popular: true,
            color: 'emerald'
        },
        {
            name: 'Plan Empresa',
            monthlyPrice: 45000,
            annualPrice: 36000, // 20% discount approx
            description: 'Para grandes explotaciones y cooperativas.',
            features: ['Establecimientos ilimitados', 'Animales ilimitados', 'API Personalizada', 'Capacitación dedicada', 'Soporte 24/7'],
            cta: 'Contactar Ventas',
            href: '/contact',
            popular: false,
            color: 'slate'
        }
    ];

    return (
        <section id="pricing" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Planes simples y transparentes
                    </h2>
                    <p className="mt-4 text-lg text-slate-600">
                        Elige la opción que mejor se adapte al tamaño de tu producción.
                    </p>
                </div>

                {/* Toggle Switch */}
                <div className="flex justify-center items-center gap-4 mb-12">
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

                <div className="grid gap-8 lg:grid-cols-3 lg:gap-8 max-w-7xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-md ${plan.popular
                                ? 'border-emerald-600 ring-2 ring-emerald-600 ring-offset-2 scale-105 z-10'
                                : 'border-slate-200'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white shadow-sm">
                                    Más Popular
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                                <div className="mt-4 flex flex-col">
                                    <div className="flex items-baseline text-slate-900">
                                        <span className="text-4xl font-bold tracking-tight">
                                            {plan.monthlyPrice === 0
                                                ? 'Gratis'
                                                : `$${(billingCycle === 'ANNUAL' ? plan.annualPrice : plan.monthlyPrice).toLocaleString('es-AR')}`}
                                        </span>
                                        {plan.monthlyPrice > 0 && (
                                            <span className="text-sm font-semibold text-slate-500 ml-1">/mes</span>
                                        )}
                                    </div>

                                    {billingCycle === 'ANNUAL' && plan.monthlyPrice > 0 && (
                                        <span className="text-sm text-slate-400 font-medium mt-1 line-through decoration-slate-400">
                                            ${plan.monthlyPrice.toLocaleString('es-AR')}/mes
                                        </span>
                                    )}
                                </div>
                                {billingCycle === 'ANNUAL' && plan.monthlyPrice > 0 && (
                                    <p className="text-xs text-emerald-600 font-medium mt-1">
                                        Facturado anualmente ${(plan.annualPrice * 12).toLocaleString('es-AR')}
                                    </p>
                                )}
                                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                            </div>
                            <ul className="mb-8 space-y-4 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start">
                                        <div className={`flex-shrink-0 p-1 rounded-full mr-3 ${plan.popular ? 'bg-emerald-100' : 'bg-slate-100'
                                            }`}>
                                            <CheckCircle2 className={`h-3 w-3 ${plan.popular ? 'text-emerald-600' : 'text-slate-600'
                                                }`} />
                                        </div>
                                        <span className="text-sm text-slate-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={plan.href}
                                className={`w-full inline-flex justify-center items-center rounded-lg px-4 py-3 text-sm font-semibold shadow transition-colors ${plan.popular
                                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                    : 'bg-slate-900 text-white hover:bg-slate-800'
                                    }`}
                            >
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
