import nodemailer from "nodemailer";
import { logger } from "../../utils/winstonLogger";

export default class MailService {
  constructor() {
    // JavaScript에서는 private 대신 관례적으로 _를 붙이거나 그냥 선언합니다.
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // STARTTLS 사용
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  /**
   * 메일 발송 로직
   */
  async sendMail(to, subject, text) {
    try {
      const mailOptions = {
        from: `"${process.env.MAIL_NAME || "발신자"}" <${process.env.MAIL_USER}>`,
        to,
        subject,
        text,
      };

      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`[MailService][sendMail] Success: ${info.response}`);
      return info;
    } catch (e) {
      logger.error(`[MailService][sendMail] Error: ${e.message}`);
      throw e;
    }
  }
}
