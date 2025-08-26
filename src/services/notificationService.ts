import Notification from '../components/Notification';

class NotificationService {
    private static instance: NotificationService;

    private constructor() {}

    public static getInstance(): NotificationService {
        if (!NotificationService.instance) {
            NotificationService.instance = new NotificationService();
        }
        return NotificationService.instance;
    }

    public showNotification(message: string): void {
        // Logic to display notification
        Notification.show(message);
    }

    public requestNotificationPermission(): Promise<boolean> {
        return new Promise((resolve) => {
            if ('Notification' in window) {
                Notification.requestPermission().then((permission: NotificationPermission) => {
                    resolve(permission === 'granted');
                });
            } else {
                resolve(false);
            }
        });
    }

    public sendWeatherAlert(message: string): void {
        this.requestNotificationPermission().then((granted) => {
            if (granted) {
                this.showNotification(message);
            }
        });
    }
}

export default NotificationService.getInstance();