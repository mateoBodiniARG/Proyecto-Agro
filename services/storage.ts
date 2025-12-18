export class StorageService<T extends { id: string }> {
    private key: string;

    constructor(key: string) {
        this.key = key;
    }

    private getItems(): T[] {
        if (typeof window === 'undefined') return [];
        const stored = localStorage.getItem(this.key);
        return stored ? JSON.parse(stored) : [];
    }

    private saveItems(items: T[]): void {
        if (typeof window === 'undefined') return;
        localStorage.setItem(this.key, JSON.stringify(items));
    }

    async getAll(): Promise<T[]> {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 300));
        return this.getItems();
    }

    async getById(id: string): Promise<T | null> {
        await new Promise(resolve => setTimeout(resolve, 200));
        const items = this.getItems();
        return items.find(item => item.id === id) || null;
    }

    async create(item: Omit<T, 'id'>): Promise<T> {
        await new Promise(resolve => setTimeout(resolve, 400));
        const items = this.getItems();
        const newItem = { ...item, id: crypto.randomUUID() } as T;
        items.push(newItem);
        this.saveItems(items);
        return newItem;
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        await new Promise(resolve => setTimeout(resolve, 300));
        const items = this.getItems();
        const index = items.findIndex(item => item.id === id);
        if (index === -1) return null;

        items[index] = { ...items[index], ...data };
        this.saveItems(items);
        return items[index];
    }

    async delete(id: string): Promise<boolean> {
        await new Promise(resolve => setTimeout(resolve, 300));
        const items = this.getItems();
        const filtered = items.filter(item => item.id !== id);
        if (filtered.length === items.length) return false;

        this.saveItems(filtered);
        return true;
    }

    // Helper for queries
    async find(predicate: (item: T) => boolean): Promise<T[]> {
        await new Promise(resolve => setTimeout(resolve, 300));
        return this.getItems().filter(predicate);
    }
}
