import z from "zod";

export const createUpdateClientProfileSchema = (hasExistingAvatar: boolean) => {
  return z.object({
    firstName: z
      .string()
      .min(2, {
        error: "First name must be at least two characters",
      })
      .max(30, {
        error: "First name must be lower than 30 character",
      }),
    lastName: z
      .string()
      .min(2, {
        error: "Last name must be at least two characters",
      })
      .max(30, {
        error: "Last name must be lower than 30 character",
      }),
    country: z
      .string()
      .min(2, {
        message: "Country must be at least two characters",
      })
      .max(30, {
        error: "Country must be lower than 30 character",
      }),
    city: z
      .string()
      .min(2, {
        message: "City must be at least three characters",
      })
      .max(30, {
        error: "City must be lower than 30 character",
      }),
    phone: z
      .string()
      .min(7, {
        message: "Phone number must be at least 7 numbers",
      })
      .max(30, {
        error: "Phone must be lower than 20 character",
      }),
    avatar: z
      .file()
      .max(3 * 1024 * 1024, {
        message: "Maximum file size is 2MB",
      })
      .mime(["image/jpeg", "image/png", "image/webp"], {
        message: "Invalid image Mime type",
      })
      .nullable()
      .refine((avatar) => avatar !== null || hasExistingAvatar, {
        message: "Avatar is required",
      }),
  });
};
