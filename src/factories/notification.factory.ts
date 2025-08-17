
import {
  EmailChannel,
  SmsChannel,WhatsAppChannel,
} from "../channels";
import { INotificationChannel } from "../interfaces/notification.interface";

type NotificationType = "email" | "sms" | "whatsapp";

export class NotificationFactory {
  public static getChannel(type: NotificationType): INotificationChannel {
    switch (type) {
      case "email":
        return new EmailChannel();
      case "sms":
        return new SmsChannel();
      case "whatsapp":
        return new WhatsAppChannel();
      default:
        throw new Error("Invalid notification type");
    }
  }
}