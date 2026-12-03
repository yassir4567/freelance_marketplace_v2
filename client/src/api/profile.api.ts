import type {
  ClientProfile,
  ProfileByRole,
} from "@/features/profiles/types/profile.types";
import { request } from "./config.api";
import type { AccountRole } from "@/types/user.types";

export const profileApi = {
  get<T extends AccountRole>(role: T) {
    return request<ProfileByRole<T>>(`/${role}/profile`);
  },
  update<T extends AccountRole>(form: FormData, role: T) {
    return request<ClientProfile>(`/${role}/profile`, {
      method: "PUT",
      body: form,
    });
  },
};
