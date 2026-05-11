import emailjs from '@emailjs/browser';

// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_qb71g12';
const EMAILJS_TEMPLATE_ID = 'template_le744o5';
const EMAILJS_PUBLIC_KEY = 'V-sRyho1dKt1DzIiT';

export interface EmailData {
  name: string;
  email: string;
  message: string;
}

export const sendEmail = async (data: EmailData): Promise<boolean> => {
  try {
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      message: data.message,
      to_name: 'Recipient Name',
      reply_to: data.email,
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    console.log('Email sent successfully:', response.text);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};