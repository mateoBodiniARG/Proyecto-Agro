import { Alert, AlertType, AlertSeverity } from '@/types/models';
import { StorageService } from './storage';

const ALERTS_KEY = 'agro_alerts';

class AlertService extends StorageService<Alert> {
    constructor() {
        super(ALERTS_KEY);
    }

    async getByUser(userId: string): Promise<Alert[]> {
        const alerts = await this.find(alert => alert.userId === userId);
        return alerts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    async getUnreadCount(userId: string): Promise<number> {
        const alerts = await this.getByUser(userId);
        return alerts.filter(a => !a.isRead).length;
    }

    async markAsRead(id: string): Promise<void> {
        await this.update(id, { isRead: true });
    }

    async createSystemAlert(
        userId: string,
        message: string,
        type: AlertType,
        severity: AlertSeverity = 'MEDIUM',
        establishmentId?: string
    ): Promise<Alert> {
        return this.create({
            userId,
            message,
            type,
            severity,
            establishmentId,
            date: new Date().toISOString(),
            isRead: false
        });
    }

    // Método helper para generar alertas de prueba
    async generateDemoAlerts(userId: string) {
        const existing = await this.getByUser(userId);
        if (existing.length === 0) {
            await this.createSystemAlert(userId, 'Vacunación de Aftosa pendiente para Lote 4', 'VACCINATION', 'HIGH');
            await this.createSystemAlert(userId, 'Vencimiento de DTE #123456 próximo', 'DOCUMENT_EXPIRY', 'MEDIUM');
            await this.createSystemAlert(userId, 'Bienvenido a Agro Gestión Campo', 'GENERAL', 'LOW');
        }
    }
}

export const alertService = new AlertService();
