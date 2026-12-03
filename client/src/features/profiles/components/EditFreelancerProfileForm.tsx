import { useForm, type SubmitHandler } from "react-hook-form";
import type { FreelancerProfile } from "../types/profile.types";
import { createUpdateFreelancerProfileSchema } from "../schema/profile.schema";
import type z from "zod";
import { useState } from "react";
import { useRequiredAuth } from "@/context/AuthContext";
import defaultAvatar from "@/assets/images/avatar.png";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/types/category.types";
import type { Skill } from "@/types/skill.types";
import { IoClose } from "react-icons/io5";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileApi } from "@/api/profile.api";
import { useNavigate } from "react-router-dom";

interface EditFreelancerProfileFormProps {
  profile: FreelancerProfile;
  categories: Category[];
  skills: Skill[];
}

export default function EditFreelancerProfileForm({
  profile,
  categories,
  skills,
}: EditFreelancerProfileFormProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const { reloadMe } = useRequiredAuth();

  const navigate = useNavigate();

  const updateProfileSchema = createUpdateFreelancerProfileSchema(
    Boolean(profile.avatar),
  );

  type UpdateFreelancerFormInput = z.input<typeof updateProfileSchema>;
  type UpdateFreelancerFormOutput = z.output<typeof updateProfileSchema>;

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    getValues,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<UpdateFreelancerFormInput, unknown, UpdateFreelancerFormOutput>({
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      country: profile.country ?? "",
      city: profile.city ?? "",
      phone: profile.phone ?? "",
      avatar: null,
      title: profile.title ?? "",
      bio: profile.bio ?? "",
      portfolioUrl: profile.portfolioUrl ?? "",
      yearsOfExperience: profile.yearsOfExperience ?? "",
      category_id: profile.category?.id ?? "",
      skills: profile.skills ? profile.skills.map((sk) => sk.id) : [],
    },
    resolver: zodResolver(updateProfileSchema),
  });

  const portfolioUrlFormValue = getValues("portfolioUrl");
  const avatarFormValue = watch("avatar");
  const skillsFormValue = watch("skills");

  const avatarPreview = avatarFormValue
    ? URL.createObjectURL(avatarFormValue)
    : null;

  const renderedSkillsForSelect = skills.filter(
    (skill) => !skillsFormValue.includes(skill.id),
  );

  const handleAddSkill = (skill_id: number) => {
    if (!skills.map((skill) => skill.id).includes(skill_id)) return;

    if (skillsFormValue.includes(skill_id)) return;

    setValue("skills", [...skillsFormValue, skill_id], {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleRemoveSkill = (skill_id: number) => {
    if (!skills.map((skill) => skill.id).includes(skill_id)) return;

    setValue(
      "skills",
      skillsFormValue.filter((skill) => skill !== skill_id),
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );
  };

  const onSubmit: SubmitHandler<UpdateFreelancerFormOutput> = async (data) => {
    const payload = new FormData();

    payload.append("_method", "PUT");
    payload.append("firstName", data.firstName);
    payload.append("lastName", data.lastName);
    payload.append("country", data.country);
    payload.append("city", data.city);
    payload.append("phone", data.phone);
    payload.append("title", data.title);
    payload.append("bio", data.bio);
    payload.append("portfolioUrl", data.portfolioUrl);
    payload.append("yearsOfExperience", String(data.yearsOfExperience));
    payload.append("category", String(data.category_id));

    data.skills.forEach((skill_id) => {
      payload.append("skills[]", String(skill_id));
    });

    if (data.avatar instanceof File) {
      payload.append("avatar", data.avatar);
    }

    const result = await profileApi.update<"freelancer">(payload, "freelancer");

    if (!result.success) {
      if (result.status === 422 && result.errors) {
        const serverValidationErrors = result.errors;
        Object.entries(serverValidationErrors).forEach(([field, messages]) => {
          setError(field as keyof UpdateFreelancerFormInput, {
            type: "server",
            message: messages[0],
          });
        });
      } else {
        setError("root", {
          message: "Something went wrong, try again later",
        });
      }
      return;
    }

    reloadMe();
    setIsEditMode(false);
    navigate("/freelancer/profile")
  };

  const onGoBack = () => {
    reset();
    setIsEditMode(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-4">
        <div className="w-55 h-80 border border-gray-300 mt-5 p-6 rounded-xl flex flex-col items-center">
          <div className="w-25 h-25 rounded-full border border-gray-500">
            <img
              src={avatarPreview ?? profile.avatar ?? defaultAvatar}
              className="size-full rounded-full object-cover ring-2 ring-white shadow-md"
              alt="Avatar"
            />
          </div>
          {isEditMode && (
            <>
              <label
                htmlFor="upload-avatar"
                className="text-white bg-blue-500 border rounded-xl hover:bg-blue-600 transition px-4 py-1 mt-3"
              >
                Upload
              </label>
              <input
                {...register("avatar", {
                  onChange: (e) => {
                    const file = e.target.files?.[0] ?? null;
                    setValue("avatar", file, {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                  },
                })}
                id="upload-avatar"
                type="file"
                className="hidden"
              />
            </>
          )}
          {errors.avatar && (
            <div className="text-red-500 text-sm mt-1">
              {errors.avatar.message}
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-4 border border-gray-300 mt-5 p-6 rounded-xl">
          <Field>
            <span className="text-sm w-23">First Name</span>
            <Input {...register("firstName")} disabled={!isEditMode} />
            {errors.firstName && (
              <div className="text-red-500 text-sm">
                {errors.firstName.message}
              </div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Last Name</span>
            <Input {...register("lastName")} disabled={!isEditMode} />
            {errors.lastName && (
              <div className="text-red-500 text-sm">
                {errors.lastName.message}
              </div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Email</span>
            <Input value={profile.email} disabled />
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Phone</span>
            <Input {...register("phone")} disabled={!isEditMode} />
            {errors.phone && (
              <div className="text-red-500 text-sm">{errors.phone.message}</div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Country</span>
            <Input {...register("country")} disabled={!isEditMode} />
            {errors.country && (
              <div className="text-red-500 text-sm">
                {errors.country.message}
              </div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">City</span>
            <Input {...register("city")} disabled={!isEditMode} />
            {errors.city && (
              <div className="text-red-500 text-sm">{errors.city.message}</div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Title</span>
            <Input {...register("title")} disabled={!isEditMode} />
            {errors.title && (
              <div className="text-red-500 text-sm">{errors.title.message}</div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Bio</span>
            <Textarea
              {...register("bio")}
              disabled={!isEditMode}
              className="h-40 resize-none"
            />
            {errors.bio && (
              <div className="text-red-500 text-sm">{errors.bio.message}</div>
            )}
          </Field>
          <Field className="flex gap-3 items-center">
            <span className="text-sm w-23">Portfolio Url</span>
            {isEditMode ? (
              <Input {...register("portfolioUrl")} disabled={!isEditMode} />
            ) : (
              <div>
                <a
                  href={portfolioUrlFormValue}
                  target="_blank"
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  {portfolioUrlFormValue}
                </a>
              </div>
            )}
            {errors.portfolioUrl && (
              <div className="text-red-500 text-sm">
                {errors.portfolioUrl.message}
              </div>
            )}
          </Field>
          <Field className="flexflex gap-3 items-center">
            <span className="text-sm w-23">Years Of Experience</span>
            <Input {...register("yearsOfExperience")} disabled={!isEditMode} />
            {errors.yearsOfExperience && (
              <div className="text-red-500 text-sm">
                {errors.yearsOfExperience.message}
              </div>
            )}
          </Field>
          <Field className="flexflex gap-3 items-center">
            <span className="text-sm w-23">Category</span>
            <select
              {...register("category_id")}
              id="category"
              className="w-full mt-2 border border-gray-200 h-10 text-[12px] px-2 rounded-lg text-black focus-within:border-blue-300 disabled:bg-gray-100 disabled:text-gray-500"
              disabled={!isEditMode}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category_id && (
              <div className="text-xs mt-1 font-mono text-red-500">
                {errors.category_id.message}
              </div>
            )}
          </Field>

          <Field>
            <div>
              <span className="text-sm w-23">Skills</span>
              <select
                id="skill"
                onChange={(e) => {
                  const skillId = e.target.value;
                  handleAddSkill(+skillId);
                  e.target.value = "";
                }}
                className="w-full mt-2 border border-gray-200 h-10 text-[12px] px-2 rounded-lg text-black focus-within:border-blue-300 disabled:bg-gray-100 disabled:text-gray-500"
                disabled={!isEditMode}
              >
                <option value="">Select skills</option>
                {renderedSkillsForSelect.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.name}
                  </option>
                ))}
              </select>
              {errors.skills && (
                <div className="text-xs mt-1 font-mono text-red-500">
                  {errors.skills.message}
                </div>
              )}
            </div>
            <div className="flex items-start gap-3 flex-wrap mt-3 max-h-30 overflow-auto">
              {skillsFormValue.map((skill) => {
                const skillName = skills.find((sk) => sk.id === skill)?.name;

                if (!skillName) return;

                return (
                  <div
                    key={skill}
                    className="border border-gray-200 text-gray-600 text-sm px-5 py-1 rounded-lg flex justify-center items-center gap-2"
                  >
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                      >
                        <IoClose />
                      </button>
                    )}
                    <span>{skillName}</span>
                  </div>
                );
              })}
            </div>
          </Field>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        {!isEditMode && (
          <button
            type="button"
            className="text-blue-600 border border-blue-600 px-4 py-1 rounded-xl hover:bg-gray-50"
            onClick={() => setIsEditMode(true)}
          >
            Edit
          </button>
        )}
        {isEditMode && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onGoBack}
              className="text-gray-500 underline hover:text-gray-700"
            >
              Go back
            </button>
            <button
              type="submit"
              className={`px-4 py-1 rounded-xl hover:bg-gray-50 ${!isDirty || isSubmitting ? "text-gray-600 border border-gray-600 cursor-not-allowed" : "text-blue-600 border border-blue-600 cursor-pointer"}`}
              disabled={!isDirty || isSubmitting}
            >
              {isSubmitting ? "Saving" : "Save"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
