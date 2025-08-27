import { z } from 'zod';

export const NameValueSchema = z.object({
  name: z.string(),
  id: z.string()
});

export const RecipientDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  roleId: z.number(),
  primaryDependents: z.object({
    name: z.string(),
    list: z.union([z.array(NameValueSchema), z.array(z.never())])
  })
});

export const NoticeFormSchema = z
  .object({
    title: z.string().trim().min(1, 'Title is required').max(120, 'Title must be ≤ 120 chars'),
    description: z
      .string()
      .trim()
      .min(1, 'Description is required')
      .max(2000, 'Description must be ≤ 2000 chars'),
    status: z.number().min(1, 'Status is required'),
    recipientType: z.enum(['EV', 'SP']),
    recipientRole: z.number().optional(),
    firstField: z.union([z.number(), z.string()]).optional()
  })
  .superRefine((value, ctx) => {
    const { recipientType, recipientRole } = value;
    if (recipientType === 'SP') {
      if (!recipientRole) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Role is required',
          path: ['recipientRole']
        });
      }
    }
  });

export const NoticeRecipientSchema = z.object({
  roleId: z.number().min(1, 'Role is required'),
  primaryDependentName: z.string().min(1, 'Name is required'),
  primaryDependentSelect: z.string().min(1, 'Select statement is required')
});
