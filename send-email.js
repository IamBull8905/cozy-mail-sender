const React = require("react");
const msal = require("@azure/msal-node");
const nodemailer = require("nodemailer");
const juice = require("juice");
const fs = require("fs");
const { render } = require("@react-email/render");
const CozyMail = require("./emails/email.jsx");
const prompt = require("prompt-sync")({ sigint: true });
const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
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
async function sendEmail(transporter, recipient, mailDestination) {
  try {
    const css = fs.readFileSync("./emails/styles.css", "utf8");
    const element = React.createElement(CozyMail, { recipient });
    const htmlString = await render(element);
    const finalHtml = juice.default(`<style>${css}</style>${htmlString}`);
    const mail = await transporter.sendMail({
      from: {
        name: "Cozy Mail",
        address: process.env.USER_EMAIL,
      },
      to: mailDestination,
      subject: "Paragraphs 2026",
      html: finalHtml,
      text: "Uh oh! Error loading your message, please contact me for support!",
      replyTo: process.env.USER_EMAIL,
    });
    console.log("Mail left the cozy facility:", mail.messageId);
  } catch (error) {
    console.log("Error while shipping:", error);
  }
}

async function main() {
  const mailDestination = prompt(
    "Please enter the recipient's email address: ",
  );
  if (!mailDestination || !emailRegex.test(mailDestination)) {
    console.log(
      "Cozy Mail has rejected your email address due to it being invalid/empty :C",
    );
    return;
  }
  const recipient = {
    name: "test",
    intro: "",
    paragraph: "",
    palette: {
      gradient: "",
      personalFill: "",
      personalStroke: "",
    },
    signoff: "",
  };
  const accessToken = await getAccessToken();
  const transporter = await transporterConfig(accessToken);
  const transporterReady = await verifyTransporter(transporter);
  let senderReady = prompt(
    `Are you ready for Cozy Mail to send your message to ${mailDestination}? (Y/N) `,
  ).toUpperCase();
  senderReady === "Y" ? (senderReady = true) : (senderReady = false);

  if (transporterReady && senderReady) {
    await sendEmail(transporter, recipient, mailDestination);
  }
}

main();
