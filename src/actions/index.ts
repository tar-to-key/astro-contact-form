import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro:schema';

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().min(1, 'お名前は必須です').max(100, 'お名前は100文字以内で入力してください'),
      email: z.string().email('有効なメールアドレスを入力してください'),
      subject: z.string().max(200, '件名は200文字以内で入力してください').optional().default(''),
      message: z.string().min(10, 'メッセージは10文字以上で入力してください').max(5000, 'メッセージは5000文字以内で入力してください'),
    }),
    handler: async (input, context) => {
      const { DB } = context.locals.runtime.env;

      try {
        await DB.prepare(
          'INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)'
        )
          .bind(input.name, input.email, input.subject, input.message)
          .run();

        return { success: true };
      } catch (error) {
        console.error('D1保存エラー:', error);
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'データの保存中にエラーが発生しました',
        });
      }
    },
  }),
};
