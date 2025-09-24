// const nodemailer = require('nodemailer');
import nodemailer from "nodemailer";
import { config } from 'dotenv';

config();

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 587,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

/**
 * Send an HTML email to the given address.
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} html - HTML content of the email
 * @returns {Promise} Resolves when email is sent
 */
export function sendHtmlMail(to, subject, html) {
    const mailOptions = {
        from: process.env.MAIL_USER,
        to,
        subject,
        html,
    };

    return transporter.sendMail(mailOptions);
}
