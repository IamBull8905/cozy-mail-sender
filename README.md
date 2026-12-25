# cozy-mail-sender

Cozy Mail Sender is a side project that sends emails based on the provided email address in USER_EMAIL (must be a personal microsoft email address - subject to change).

## core mechanics

The project uses Nodemailer to set up an SMTP server that communicates with Microsoft Entra (an Azure service) to receive access tokens. The user is prompted to log in to their account before making a connection with Microsoft's Oauth server. Once an access token is received and SMTP communication has been established, the client will request an email to be sent via Microsoft's SMTP host (the resource server).

The current version does not use refresh tokens, which allow you to generate new access tokens without logging in but may do so in the future.

### environment variables
CLIENT_ID = {YOUR_CLIENT_ID} <-- provided by Microsoft Azure/AWS/etc
SMTP_HOST = {YOUR_SMTP_HOST} <-- refer to your provider's documentation
SMTP_PORT = {YOUR_SMTP_PORT} <-- refer to your provider's documentation
USER_EMAIL = {YOUR_PERSONAL_MICROSOFT_EMAIL}