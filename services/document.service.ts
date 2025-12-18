import { Document, DocumentType } from '@/types/models';
import { StorageService } from './storage';

const DOCUMENTS_KEY = 'agro_documents';

class DocumentService extends StorageService<Document> {
    constructor() {
        super(DOCUMENTS_KEY);
    }

    async getByEstablishment(establishmentId: string): Promise<Document[]> {
        return this.find(doc => doc.establishmentId === establishmentId);
    }

    async upload(data: Omit<Document, 'id' | 'url'>): Promise<Document> {
        // En una app real, aquí se subiría el archivo a S3/Cloud Storage
        // Para DEMO, simulamos una URL
        return this.create({
            ...data,
            url: `https://fake-url.com/docs/${Date.now()}.pdf`,
        });
    }

    async deleteDocument(id: string): Promise<boolean> {
        return this.delete(id);
    }
}

export const documentService = new DocumentService();
