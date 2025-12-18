import { Animal } from '@/types';
import { StorageService } from './storage';

const KEY = 'agro_animals';

class AnimalService extends StorageService<Animal> {
    constructor() {
        super(KEY);
    }

    async getByEstablishment(establishmentId: string): Promise<Animal[]> {
        return this.find(animal => animal.establishmentId === establishmentId);
    }
}

export const animalService = new AnimalService();
