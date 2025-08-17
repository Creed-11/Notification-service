import { INotificationChannel } from "../interfaces/notification.interface";
import { User } from "../types/user.type";

export class WhatsAppChannel implements INotificationChannel {
    public async send(user: User, message: string): Promise<void> {
      console.log(`[WhatsApp] Sending a notification to ${user.phone}`);
      console.log(`- Message: "${message}"`);
    }
  }