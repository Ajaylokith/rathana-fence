const Notification = require('../models/Notification');
const { sendEmail, getEmailTemplate } = require('./emailService');

const createNotification = async (notificationData) => {
  try {
    const notification = new Notification(notificationData);
    await notification.save();

    // Send email if email channel is enabled
    if (notificationData.notificationChannels?.email) {
      const user = await require('../models/User').findById(notificationData.userId);
      if (user) {
        try {
          await sendEmail({
            to: user.email,
            subject: notificationData.title,
            html: `<h1>${notificationData.title}</h1><p>${notificationData.message}</p>`,
          });
        } catch (emailError) {
          console.error('Failed to send notification email:', emailError);
        }
      }
    }

    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

const notifyCustomer = async (customerId, type, title, message, relatedData) => {
  return createNotification({
    userId: customerId,
    type,
    title,
    message,
    relatedId: relatedData?.id,
    relatedModel: relatedData?.model,
    notificationChannels: {
      inApp: true,
      email: true,
      sms: false,
      whatsapp: false,
    },
  });
};

module.exports = {
  createNotification,
  notifyCustomer,
};
