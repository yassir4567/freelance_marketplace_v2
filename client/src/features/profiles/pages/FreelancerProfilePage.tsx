import FreelancerProfileDetails from "../components/FreelancerProfileDetails";
import LoadingProfileSkeleton from "../components/LoadingProfileSkeleton";
import ProfileError from "../components/ProfileError";
import ProfileHeader from "../components/ProfileHeader";
import ProfileOverview from "../components/ProfileOverview";
import { useProfile } from "../hooks/useProfile";

export default function FreelancerProfilePage() {
  const { profile, isLoading, error } = useProfile("freelancer");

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
    city: profile.city,
    bio: profile.bio,
    title: profile.title,
    yearsOfExperience: profile.yearsOfExperience,
    portfolioUrl: profile.portfolioUrl,
    category: profile.category,
    skills: profile.skills,
  };

  return (
    <div>
      <ProfileHeader role="freelancer" />
      <div className="grid grid-cols-[280px_1fr] gap-4">
        <ProfileOverview overview={profileOverview} />
        <main className="flex flex-col gap-4">
          <FreelancerProfileDetails information={profileInformation} />
        </main>
      </div>
    </div>
  );
}
