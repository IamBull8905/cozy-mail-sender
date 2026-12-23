const nodemailer = require("nodemailer");

//test account & transporter config
async function transporterConfig() {
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
  return transporter;
}

//verifying transporter is functional
async function verifyTransporter(transporter) {
  try {
    await transporter.verify();
    console.log("Cozy Mail Server ready to deliver!!");
    return true;
  } catch (err) {
    console.error("We have an error with verifying:", err);
    return false;
  }
}

//sending an email
async function sendEmail(transporter) {
  try {
    const mail = await transporter.sendMail({
      from: '"Secret Sender" <Sender@Secret.com>',
      to: "Recipient@cozy.org",
      subject: "Cozy testing!",
      text: "This test email is letting you know your cozy package has been shipped!",
      html: "<p>This test email is letting you know your cozy package has been shipped!</p>",
    });
    console.log("Mail left the cozy facility:", mail.messageId);
    console.log("Preview URL:", nodemailer.getTestMessageUrl(mail));
  } catch (error) {
    console.log("Error while shipping:", error);
  }
}

async function main() {
  const transporter = await transporterConfig();
  const readyToSend = await verifyTransporter(transporter);
  if (readyToSend) {
    await sendEmail(transporter);
  }
}

main();
