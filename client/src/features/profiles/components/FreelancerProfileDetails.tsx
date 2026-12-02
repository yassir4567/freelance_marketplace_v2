import type { FreelancerProfile } from "../types/profile.types";

interface FreelancerProfileDetailsProps {
  information: Pick<
    FreelancerProfile,
    | "phone"
    | "email"
    | "country"
    | "city"
    | "bio"
    | "title"
    | "portfolioUrl"
    | "yearsOfExperience"
    | "category"
    | "skills"
  >;
}

export default function FreelancerProfileDetails({
  information,
}: FreelancerProfileDetailsProps) {
  return (
    <div className="flex flex-col gap-5 border border-gray-300 rounded-2xl p-6">
      <div>
        <span className="text-gray-600 font-medium">Email : </span>
        <span>{information.email}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Phone : </span>
        <span>{information.phone}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Country : </span>
        <span>{information.country}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">City : </span>
        <span>{information.city}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Title : </span>
        <span>{information.title}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Bio : </span>
        <span>{information.bio}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Portfolio : </span>
        <a
          href={information.portfolioUrl ?? ""}
          target="_blank"
          className="text-blue-400 hover:text-blue-500"
        >
          {information.portfolioUrl}
        </a>
      </div>
      <div>
        <span className="text-gray-600 font-medium">
          Years Of Experience :{" "}
        </span>
        <span>{information.yearsOfExperience}</span>
      </div>
      <div>
        <span className="text-gray-600 font-medium">Category : </span>
        <span>{information.category?.name}</span>
      </div>
      <div className="flex gap-1">
        <span className="text-gray-600 font-medium">Skills : </span>
        <div>
          {information.skills?.map((skill) => (
            <span key={skill.id}>{skill.name}, </span>
          ))}
        </div>
      </div>
    </div>
  );
}
