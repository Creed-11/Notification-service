import { INotificationChannel } from "../interfaces/notification.interface";
import { User } from "../types/user.type";

export class NotificationService {
    private channel: INotificationChannel

    constructor(channel: INotificationChannel){
        this.channel = channel
    }

    public async sendNotification(user: User, message: string): Promise<void> {
        this.channel.send(user, message)
    }

}