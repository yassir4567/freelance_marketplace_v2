import type { AccountRole } from "@/types/user.types";
import { Link } from "react-router-dom";

export default function ProfileHeader({ role }: { role: AccountRole }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-lg font-medium">Profile Details</h1>
      <Link
        to={`/${role}/profile/edit`}
        className="border-b border-b-blue-400 text-blue-400 hover:text-blue-500 hover:border-b-blue-400 transition"
      >
        Edit your profile
      </Link>
    </div>
  );
}
