import User from "@/models/userModel";
import nodemailer from "nodemailer";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType == "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    const transporter = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      secure: false, // true for 465, false for other ports
      auth: {
        user: "ef2cfe2307e54c",
        pass: "a4f447a667cb2a",
      },
    });
    const mailOptions = {
      from: "Vansh.ai",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `
<p>
  Click <a href="${
    process.env.DOMAIN
  }/verifyemail?token=${hashedToken}">here</a> to 
  ${
    emailType === "VERIFY" ? "verify your email" : "reset your password"
  }, or copy and paste the link below in your browser.
  <br>
  ${process.env.DOMAIN}/verifyemail?token=${hashedToken}
</p>
`,
    };

    const mailRes = await transporter.sendMail(mailOptions);
    return mailRes;
  } catch (error) {
    throw new Error(error.message);
  }
};
