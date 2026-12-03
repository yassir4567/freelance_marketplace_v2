import { useCategory } from "@/hooks/useCategory";
import EditFreelancerProfileForm from "../components/EditFreelancerProfileForm";
import LoadingProfileSkeleton from "../components/LoadingProfileSkeleton";
import ProfileError from "../components/ProfileError";
import { useProfile } from "../hooks/useProfile";
import { useSkills } from "@/hooks/useSkill";

export default function EditFreelancerProfilePage() {
  const {
    profile,
    isLoading: isProfLoading,
    error: profError,
  } = useProfile("freelancer");
  const {
    categories,
    isLoading: isCatLoading,
    error: catError,
  } = useCategory();

  const { skills, isLoading: isSkillsLoading, error: skillError } = useSkills();

  const isLoading = isCatLoading || isProfLoading || isSkillsLoading;

  if (isLoading) return <LoadingProfileSkeleton />;

  const hasError = profError || catError || skillError;

  if (hasError || !profile || !categories || !skills)
    return <ProfileError error="Failed to load profile data" />;

  return (
    <div>
      <div>
        <h3 className="text-lg font-medium">Edit your profile</h3>
      </div>
      <div>
        <EditFreelancerProfileForm
          profile={profile}
          categories={categories}
          skills={skills}
        />
      </div>
    </div>
  );
}
