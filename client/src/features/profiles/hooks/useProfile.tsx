import { useEffect, useState } from "react";
import type {ProfileByRole } from "../types/profile.types";
import { profileApi } from "@/api/profile.api";
import type { AccountRole } from "@/types/user.types";

export const useProfile = <T extends AccountRole> (role: T) => {
  const [profile, setProfile] = useState<ProfileByRole<T> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      setProfile(null);
      setIsLoading(true);
      setError("");

      try {
        const result = await profileApi.get(role);

        if (!result.success) {
          setError(
            "Something went wrong when trying to retrieve your profile data",
          );
          return;
        }

        setProfile(result.data);
      } catch {
        setError("An unexpected network error occurred.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  return {
    profile,
    isLoading,
    error,
  };
};
