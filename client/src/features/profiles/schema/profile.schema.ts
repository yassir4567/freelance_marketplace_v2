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
        error: "Country must be at least two characters",
      })
      .max(30, {
        error: "Country must be lower than 30 character",
      }),
    city: z
      .string()
      .min(2, {
        error: "City must be at least three characters",
      })
      .max(30, {
        error: "City must be lower than 30 character",
      }),
    phone: z
      .string()
      .min(7, {
        error: "Phone number must be at least 7 numbers",
      })
      .max(20, {
        error: "Phone number must be lower than 20 character",
      }),
    avatar: z
      .file()
      .max(3 * 1024 * 1024, {
        error: "Maximum file size is 32MB",
      })
      .mime(["image/jpeg", "image/png", "image/webp"], {
        error: "Invalid image Mime type",
      })
      .nullable()
      .refine((avatar) => avatar !== null || hasExistingAvatar, {
        error: "Avatar is required",
      }),
  });
};

export const createUpdateFreelancerProfileSchema = (
  hasExistingAvatar: boolean,
) => {
  return createUpdateClientProfileSchema(hasExistingAvatar).extend({
    bio: z
      .string()
      .min(50, { error: "Bio must be at least 50 characters" })
      .max(2000, { error: "Bio must be lower than 2000 characters" }),
    title: z
      .string()
      .min(3, { error: "Title must be at least 3 characters" })
      .max(100, { error: "Title must be lower than 100 characters" }),
    portfolioUrl: z.url({ error: "Portfolio URL must be a valid URL" }),
    yearsOfExperience: z.preprocess(
      (value) => (value === "" || value === null ? "" : Number(value)),
      z
        .number({ error: "Please enter a valid number" })
        .int({ error: "Years of experience must be an integer" })
        .min(0)
        .max(80, {
          error: "Years of experience must be lower than 80",
        }),
    ),
    category_id: z.preprocess(
      (value) => (value === "" ? undefined : Number(value)),
      z.number({ error: "Please select a category" }),
    ),
    skills: z
      .array(z.number().int({ error: "Each skill must be an integer" }))
      .min(1, { error: "Select at least one skill" })
      .refine((skills) => new Set(skills).size === skills.length, {
        error: "Skills must be unique",
      }),
  });
};
