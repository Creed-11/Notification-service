import { User } from "../types/user.type";

export interface INotificationChannel {
    send(user: User, message: string): Promise<void>
}