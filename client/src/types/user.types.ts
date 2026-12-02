export type Role = "client" | "freelancer" | "admin";
export type AccountRole = "client" | "freelancer";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  avatar: string | null;
  phone: string;
  country: string;
  city: string;
};

export type Freelancer = User & {
  bio: string | null;
  title: string | null;
  portfolioUrl: string | null;
  yearsOfExperience: string | null;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = LoginCredentials & {
  role: Exclude<Role, "admin">;
  firstName: string;
  lastName: string;
};

export type ProfileCompelation = {
  percentage: number;
  isProfileCompleted: boolean;
  missingFields: string[];
};
