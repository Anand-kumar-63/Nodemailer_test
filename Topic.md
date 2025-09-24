# what is ethereal email?
  What is Ethereal?
- Ethereal Email is a fake SMTP (mail) service created just for testing your emails during development.
- It doesn’t actually deliver emails to real inboxes.
- Instead, it provides you with a temporary, web-based inbox where you can preview how your email will look when it’s sent.
- This is great because you don’t have to worry about spamming real users or using real SMTP credentials while testing.
- Think of it like a sandbox email server — you can send emails while coding, and then view them in a browser.

# Why Developers Use Ethereal
- Free & instant — no signup required.
- Preview emails in a browser.
- See raw content (HTML + plain text).
- Avoids spam issues while testing.

# How to Use Nodemailer with Ethereal
## Install Nodemailer
```bash
npm install nodemailer
```
## Create a Transporter with Ethereal
You can automatically create a test account programmatically:
