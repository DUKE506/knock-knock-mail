import { Container } from "typedi";
import MailService from "./mail.service";

export default [
  /**
   * @swagger
   * /mail/send:
   *   post:
   *     summary: 이메일 전송 API
   *     tags: [Mail]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - to
   *               - subject
   *               - text
   *             properties:
   *               to:
   *                 type: string
   *                 description: 수신자 이메일 주소
   *                 example: "receiver@example.com"
   *               subject:
   *                 type: string
   *                 description: 메일 제목
   *                 example: "안녕하세요, 테스트 메일입니다."
   *               text:
   *                 type: string
   *                 description: 메일 본문 내용
   *                 example: "Express 서버에서 보낸 메일 본문입니다."
   *     responses:
   *       200:
   *         description: 성공
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 resultMessage:
   *                   type: string
   *                   example: "success"
   *                 resultData:
   *                   type: object
   *       403:
   *         $ref: '#/components/res/Forbidden'
   *       500:
   *         $ref: '#/components/res/BadRequest'
   */
  {
    path: "/mail/send",
    method: "post",
    middleware: [],
    controller: async (req, res, next) => {
      try {
        const { to, subject, text } = req.body;

        // Service 인스턴스 획득
        const MailServiceInstance = Container.get(MailService);
        const resultData = await MailServiceInstance.sendMail(
          to,
          subject,
          text,
        );

        return res.status(200).json({
          resultMessage: "success",
          resultData,
        });
      } catch (e) {
        // app.js의 Global error handler가 처리하도록 던짐
        next(e);
      }
    },
  },
];
