// src/services/notificationService.js

import api from './api';

/**
 * FOR USERS: Gets all notifications for the logged-in user (email or phone).
 * Corresponds to: @GetMapping("/api/notifications/recipient/{recipient}")
 */
export const getNotificationsByRecipient = (email) => {
  // We use encodeURIComponent to safely pass the email (with '@') in the URL
  
  // This path assumes you fixed your backend gateway routing as we discussed.
  // It assumes /api/v1/notifications/** is the correct path.
  return api.get(`/api/v1/notifications/recipient/${encodeURIComponent(email)}`);
};

/**
 * FOR ADMIN: Manually sends an email.
 * Corresponds to: @PostMapping("/api/v1/notifications/email")
 * @param {object} emailData - The EmailRequest DTO { to, subject, message }
 */
export const sendEmail = (emailData) => {
  return api.post('/api/v1/notifications/email', emailData);
};

/**
 * FOR ADMIN: Manually sends an SMS.
 * Corresponds to: @PostMapping("/api/v1/notifications/sms")
 * @param {object} smsData - The SMSRequest DTO { to, message, referenceId }
 */
export const sendSms = (smsData) => {
  return api.post('/api/v1/notifications/sms', smsData);
};