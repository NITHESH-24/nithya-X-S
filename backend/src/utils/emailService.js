const nodemailer = require('nodemailer');

const hasMailConfiguration = () => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;
  return Boolean(
    EMAIL_USER && EMAIL_PASS &&
    !EMAIL_USER.includes('your_email') &&
    !EMAIL_PASS.includes('your_app_password')
  );
};

const getTransporter = () => nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOTP = async (email, otp, name) => {
  if (!hasMailConfiguration()) {
    const error = new Error('Email delivery is not configured. Set EMAIL_USER and EMAIL_PASS to a Gmail address and App Password.');
    error.statusCode = 503;
    throw error;
  }

  const mailOptions = {
    from: `Nithya X&S <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Your Nithya X&S verification code',
    text: `Hello ${name},\n\nYour OTP for email verification is: ${otp}\n\nThis code is valid for 10 minutes. Do not share it with anyone.\n\nNithya X&S`,
    html: `<p>Hello ${name},</p><p>Your OTP for email verification is:</p><h2 style="letter-spacing: 4px;">${otp}</h2><p>This code is valid for 10 minutes. Do not share it with anyone.</p><p>Nithya X&amp;S</p>`
  };

  try {
    await getTransporter().sendMail(mailOptions);
    console.log(`OTP email sent to ${email}`);
  } catch (error) {
    console.error('Email delivery error:', error.message);
    const deliveryError = new Error('Unable to send the verification email. Please try again later.');
    deliveryError.statusCode = 503;
    throw deliveryError;
  }
};

const sendOrderConfirmation = async (email, name, orderDetails) => {
  try {
    console.log('Order confirmation for', email, ':', orderDetails._id);
    return true;
  } catch (error) {
    console.error('Order email error:', error.message);
    return false;
  }
};

module.exports = { sendOTP, sendOrderConfirmation };
