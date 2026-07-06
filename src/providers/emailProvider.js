class EmailProvider {
  constructor() {
    if (new.target === EmailProvider) {
      throw new Error('EmailProvider is abstract and cannot be instantiated directly');
    }
  }

  async sendEmail({ to, subject, html, text }) {
    throw new Error('sendEmail method must be implemented by subclasses');
  }
}

module.exports = EmailProvider;
