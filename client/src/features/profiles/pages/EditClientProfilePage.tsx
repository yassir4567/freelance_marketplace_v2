import EditClientProfileForm from "../components/EditClientProfileForm";
import LoadingProfileSkeleton from "../components/LoadingProfileSkeleton";
import ProfileError from "../components/ProfileError";
import { useProfile } from "../hooks/useProfile";

export default function EditClientProfilePage() {
  const { profile, isLoading, error } = useProfile("client");

  if (isLoading) return <LoadingProfileSkeleton />;

  if (error || !profile)
    return <ProfileError error={error ?? "Profile data not found"} />;

  return (
    <div>
      <div>
        <h3 className="text-lg font-medium">Edit your profile</h3>
      </div>
      <div>
        <EditClientProfileForm profile={profile} />
      </div>
    </div>
  );
}
