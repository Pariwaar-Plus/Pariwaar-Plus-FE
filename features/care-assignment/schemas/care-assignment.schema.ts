import { z } from "zod";

const optionalString = z.string().optional().or(z.literal(""));
const optionalTime = z.preprocess(
  (value) => (value === "" || value === undefined ? undefined : value),
  z
    .string()
    .regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/)
    .optional(),
);

export const careAssignmentSchema = z
  .object({
    careAgentId: z.uuid("Care agent is required"),
    careReceiverId: z.uuid("Invalid care receiver"),
    startDate: z.string().refine((v) => !isNaN(Date.parse(v)), {
      message: "Start date is required",
    }),
    endDate: z
      .string()
      .optional()
      .refine((v) => !v || !isNaN(Date.parse(v)), {
        message: "Invalid end date",
      }),
    startTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, {
      message: "Start time is required",
    }),
    endTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, {
      message: "End time is required",
    }),
    frequency: z.enum(["DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "ON_DEMAND"], {
      message: "Visit frequency is required",
    }),
    notes: optionalString,
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  })
  .refine((data) => !data.endDate || data.endDate >= data.startDate, {
    message: "End date must be on or after start date",
    path: ["endDate"],
  });

export const updateCareAssignmentSchema = z
  .object(careAssignmentSchema.shape)
  .omit({ careAgentId: true, careReceiverId: true })
  .extend({ startTime: optionalTime, endTime: optionalTime })
  .partial()
  .refine(
    (data) =>
      data.startTime === undefined ||
      data.endTime === undefined ||
      data.endTime > data.startTime,
    { message: "End time must be after start time", path: ["endTime"] },
  )
  .refine(
    (data) =>
      !data.startDate || !data.endDate || data.endDate >= data.startDate,
    {
      message: "End date must be on or after start date",
      path: ["endDate"],
    },
  );

export type CareAssignmentFormValues = z.infer<typeof careAssignmentSchema>;
export type UpdateCareAssignmentFormValues = z.infer<
  typeof updateCareAssignmentSchema
>;
