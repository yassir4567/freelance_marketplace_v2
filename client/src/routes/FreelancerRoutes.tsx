import FreelancerProfilePage from "@/features/profiles/pages/FreelancerProfilePage";
import FreelancerDashboardPage from "../features/dashboards/freelancer-dashboard/pages/FreelancerDashboardPage";
import FreelancerLayout from "../layouts/FreelancerLayout";
import ProtectedRoutes from "./ProtectedRoutes";
import EditFreelancerProfilePage from "@/features/profiles/pages/EditFreelancerProfilePage";

export const FreelancerRoutes = [
  {
    element: <ProtectedRoutes role="freelancer" />,
    children: [
      {
        element: <FreelancerLayout />,
        children: [
          {
            path: "/freelancer/dashboard",
            element: <FreelancerDashboardPage />,
          },
          {
            path: "/freelancer/profile",
            element: <FreelancerProfilePage />,
          },
          {
            path: "/freelancer/profile/edit",
            element: <EditFreelancerProfilePage />,
          },
        ],
      },
    ],
  },
];
