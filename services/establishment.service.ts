import { Establishment } from '@/types';
import { StorageService } from './storage';

const KEY = 'agro_establishments';

class EstablishmentService extends StorageService<Establishment> {
    constructor() {
        super(KEY);
    }

    async getByOwner(ownerId: string): Promise<Establishment[]> {
        return this.find(est => est.ownerId === ownerId);
    }
}

export const establishmentService = new EstablishmentService();
