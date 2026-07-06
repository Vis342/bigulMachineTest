const nodemailer = require('nodemailer');
const EmailProvider = require('./emailProvider');
const emailConfig = require('../config/email');

class NodemailerProvider extends EmailProvider {
  constructor() {
    super();
    this.transporter = nodemailer.createTransport({
      host: emailConfig.host,
      port: emailConfig.port,
      secure: emailConfig.secure,
      auth: {
        user: emailConfig.auth.user,
        pass: emailConfig.auth.pass
      }
    });
  }

  async sendEmail({ to, subject, html, text }) {
    const message = {
      from: emailConfig.from,
      to,
      subject,
      text,
      html
    };

    return this.transporter.sendMail(message);
  }
}

module.exports = new NodemailerProvider();
