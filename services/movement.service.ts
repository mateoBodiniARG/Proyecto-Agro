import { Movement } from '@/types';
import { StorageService } from './storage';

const KEY = 'agro_movements';

class MovementService extends StorageService<Movement> {
    constructor() {
        super(KEY);
    }

    async getByOrigin(establishmentId: string): Promise<Movement[]> {
        return this.find(m => m.originId === establishmentId);
    }

    async getByDestination(establishmentId: string): Promise<Movement[]> {
        return this.find(m => m.destinationId === establishmentId);
    }
}

export const movementService = new MovementService();
