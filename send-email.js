const msal = require("@azure/msal-node");
const nodemailer = require("nodemailer");
const prompt = require("prompt-sync")({ sigint: true });
const { name } = require("nodemailer/lib/package-info.js");
process.loadEnvFile();

//sets up access tokens for my public client application (pca)
async function getAccessToken() {
  const msalconfig = {
    auth: {
      clientId: process.env.CLIENT_ID,
      authority: "https://login.microsoftonline.com/consumers",
    },
  };

  const pca = new msal.PublicClientApplication(msalconfig);
  const tokenRequest = {
    scopes: ["https://outlook.office.com/SMTP.Send", "offline_access"],
    deviceCodeCallback: (response) => {
      console.log(response.message);
    },
  };

  const response = await pca.acquireTokenByDeviceCode(tokenRequest);
  console.log("Successfully logged in & access token received!");
  return response.accessToken;
}

//test account & transporter config
async function transporterConfig(accessToken) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    requireTLS: true,
    auth: {
      type: "OAuth2",
      user: process.env.USER_EMAIL,
      accessToken: accessToken,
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
async function sendEmail(transporter, mailDestination) {
  try {
    const mail = await transporter.sendMail({
      from: {
        name: "Cozy Mail",
        address: process.env.USER_EMAIL,
      },
      to: mailDestination,
      subject: "Cozy testing!",
      text: "This test email is letting you know your cozy package has been shipped (not really but the email was sent programmatically)!",
      html: "<p>This test email is letting you know your cozy package has been shipped (not really but the email was sent programmatically)!</p>",
    });
    console.log("Mail left the cozy facility:", mail.messageId);
  } catch (error) {
    console.log("Error while shipping:", error);
  }
}

async function main() {
  const mailDestination = prompt("Please enter the recipient's email address: "); //check for non-emails
  const accessToken = await getAccessToken();
  const transporter = await transporterConfig(accessToken);
  const transporterReady = await verifyTransporter(transporter);
  let senderReady = prompt(`Are you ready for Cozy Mail to send your message to ${mailDestination}? (Y/N)`);
  senderReady === "Y" ? senderReady = true : senderReady = false;

  if (transporterReady && senderReady) {
    await sendEmail(transporter, mailDestination);
  }
}

main();
