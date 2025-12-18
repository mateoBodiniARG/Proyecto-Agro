import { Transaction, TransactionType } from '@/types/models';
import { StorageService } from './storage';

const TRANSACTIONS_KEY = 'agro_transactions';

class AccountingService extends StorageService<Transaction> {
    constructor() {
        super(TRANSACTIONS_KEY);
    }

    async getByEstablishment(establishmentId: string): Promise<Transaction[]> {
        const txs = await this.find(t => t.establishmentId === establishmentId);
        return txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    async getBalance(establishmentId: string): Promise<{ income: number, expense: number, total: number }> {
        const txs = await this.getByEstablishment(establishmentId);

        const income = txs
            .filter(t => t.type === 'INCOME')
            .reduce((sum, t) => sum + t.amount, 0);

        const expense = txs
            .filter(t => t.type === 'EXPENSE')
            .reduce((sum, t) => sum + t.amount, 0);

        return {
            income,
            expense,
            total: income - expense
        };
    }

    async add(data: Omit<Transaction, 'id'>): Promise<Transaction> {
        return this.create(data);
    }
}

export const accountingService = new AccountingService();
