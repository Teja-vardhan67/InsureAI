const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'marta.brekke72@ethereal.email', // Replace with a real configured account or env eventually
        pass: '6qG1FpZKwzU1TqQK3F'
    }
});

// Function to send email
const sendNotificationEmail = async (to, subject, htmlContent) => {
    try {
        const info = await transporter.sendMail({
            from: '"InsureAI Notifications" <no-reply@insureai.com>',
            to: to,
            subject: subject,
            html: htmlContent,
        });
        console.log("Message sent: %s", info.messageId);
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        return info;
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = { sendNotificationEmail };
