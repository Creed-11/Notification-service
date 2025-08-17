
import { INotificationChannel } from "../interfaces/notification.interface";
import { User } from "../types/user.type";

/**
 * Concrete strategy for sending notifications via Email.
 */
export class EmailChannel implements INotificationChannel {
  public async send(user: User, message: string): Promise<void> {
    console.log(`[Email] Sending a notification to ${user.email}`);
    console.log(`- Message: "${message}"`);
    
  }
}
