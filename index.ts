import { NotificationFactory } from "./src/factories/notification.factory";
import { NotificationService } from "./src/services/notification.service";
import { User } from "./src/types/user.type";

// Define a sample user
const sampleUser: User = {
  name: 'M K',
  email: 'mk@example.com',
  phone: '+9999988888',
};

const emailChannel = NotificationFactory.getChannel('email')
const emailService = new NotificationService(emailChannel)
emailService.sendNotification(sampleUser, "Hi There!")