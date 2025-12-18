'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Plus, Minus } from 'lucide-react';
import { Transaction, TransactionType, TransactionCategory } from '@/types/models';
import { accountingService } from '@/services/accounting.service';

export default function AccountingPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [balance, setBalance] = useState({ income: 0, expense: 0, total: 0 });
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Form state
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState<TransactionType>('EXPENSE');
    const [category, setCategory] = useState<TransactionCategory>('OTHER');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        const establishmentId = 'demo-establishment-id';
        const txs = await accountingService.getByEstablishment(establishmentId);
        const bal = await accountingService.getBalance(establishmentId);

        setTransactions(txs);
        setBalance(bal);
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await accountingService.add({
                establishmentId: 'demo-establishment-id',
                type,
                category,
                amount: Number(amount),
                description,
                date: new Date().toISOString()
            });
            await loadData();
            setIsFormOpen(false);
            setAmount('');
            setDescription('');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Contabilidad</h1>
                    <p className="text-slate-500">Control de ingresos y egresos de tu establecimiento.</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-emerald-700"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Transacción
                </button>
            </div>

            {/* Balance Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-2">
                        <h3 className="text-sm font-medium text-slate-500">Balance Total</h3>
                        <DollarSign className="h-4 w-4 text-slate-500" />
                    </div>
                    <div className="text-2xl font-bold text-slate-900">${balance.total.toLocaleString()}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-2">
                        <h3 className="text-sm font-medium text-emerald-600">Ingresos</h3>
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="text-2xl font-bold text-emerald-600">+${balance.income.toLocaleString()}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-2">
                        <h3 className="text-sm font-medium text-red-600">Gastos</h3>
                        <TrendingDown className="h-4 w-4 text-red-600" />
                    </div>
                    <div className="text-2xl font-bold text-red-600">-${balance.expense.toLocaleString()}</div>
                </div>
            </div>

            {/* Transaction Form */}
            {isFormOpen && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-lg font-semibold mb-4">Registrar Movimiento</h2>
                    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-end">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Tipo</label>
                            <select
                                value={type}
                                onChange={e => setType(e.target.value as TransactionType)}
                                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="INCOME">Ingreso</option>
                                <option value="EXPENSE">Gasto</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Monto</label>
                            <input
                                type="number"
                                required
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Categoría</label>
                            <select
                                value={category}
                                onChange={e => setCategory(e.target.value as TransactionCategory)}
                                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="SALES">Ventas</option>
                                <option value="FEED">Alimento</option>
                                <option value="VET">Veterinaria</option>
                                <option value="LOGISTICS">Logística</option>
                                <option value="OTHER">Otro</option>
                            </select>
                        </div>
                        <div className="space-y-2 lg:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Descripción</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    required
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    placeholder="Detalle del movimiento"
                                    className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800"
                                >
                                    Guardar
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* Transactions List */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="font-semibold text-slate-900">Movimientos Recientes</h2>
                </div>
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Cargando...</div>
                ) : transactions.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        <p>No hay movimientos registrados.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {transactions.map((tx) => (
                            <div key={tx.id} className="p-4 hover:bg-slate-50 flex items-center justify-between transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${tx.type === 'INCOME' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                        {tx.type === 'INCOME' ? <Plus className="h-5 w-5" /> : <Minus className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-slate-900">{tx.description}</h3>
                                        <p className="text-xs text-slate-500">
                                            {new Date(tx.date).toLocaleDateString()} • {tx.category}
                                        </p>
                                    </div>
                                </div>
                                <span className={`font-semibold ${tx.type === 'INCOME' ? 'text-emerald-600' : 'text-red-600'
                                    }`}>
                                    {tx.type === 'INCOME' ? '+' : '-'}${tx.amount.toLocaleString()}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
