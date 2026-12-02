import LoadingProfileSkeleton from "../components/LoadingProfileSkeleton";
import ProfileError from "../components/ProfileError";
import ProfileOverview from "../components/ProfileOverview";
import { useProfile } from "../hooks/useProfile";
import ClientProfileDetails from "../components/ClientProfileDetails";
import ProfileHeader from "../components/ProfileHeader";

export default function ClientProfilePage() {
  const { profile, isLoading, error } = useProfile("client");

  if (isLoading) return <LoadingProfileSkeleton />;

  if (error || !profile)
    return <ProfileError error={error ?? "Profile data not found"} />;

  const profileOverview = {
    firstName: profile.firstName,
    lastName: profile.lastName,
    avatar: profile.avatar,
    role: profile.role,
  };

  const profileInformation = {
    phone: profile.phone,
    email: profile.email,
    country: profile.country,
    city: profile.city ,
  };

  return (
    <div>
      <ProfileHeader role="client" />
      <div className="grid grid-cols-[280px_1fr] gap-4">
        <ProfileOverview overview={profileOverview} />
        <main className="flex flex-col gap-4">
          <ClientProfileDetails information={profileInformation} />
        </main>
      </div>
    </div>
  );
}
