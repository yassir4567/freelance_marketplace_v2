import type { Category } from "@/types/category.types";
import type { Skill } from "@/types/skill.types";
import type { AccountRole, User } from "@/types/user.types";

export type ClientProfile = Pick<
  User,
  "id" | "firstName" | "lastName" | "email" | "role"
> & {
  avatar: string | null;
  country: string | null;
  city: string | null;
  phone: string | null;
};

export type FreelancerProfile = ClientProfile & {
  bio: string | null;
  title: string | null;
  portfolioUrl: string | null;
  yearsOfExperience: number | null;
  category: Category | null;
  skills: Skill[] | null;
};


export type ProfileByRole<T extends AccountRole> = T extends "client"
  ? ClientProfile
  : FreelancerProfile;
