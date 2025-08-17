import { INotificationChannel } from "../interfaces/notification.interface";
import { User } from "../types/user.type";

export class SmsChannel implements INotificationChannel {
  public async send(user: User, message: string): Promise<void> {
    console.log(`[SMS] Sending a notification to ${user.phone}`);
    console.log(`- Message: "${message}"`);
  }
}