import FreelancerProfilePage from "@/features/profiles/pages/FreelancerProfilePage";
import FreelancerDashboardPage from "../features/dashboards/freelancer-dashboard/pages/FreelancerDashboardPage";
import FreelancerLayout from "../layouts/FreelancerLayout";
import ProtectedRoutes from "./ProtectedRoutes";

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
        ],
      },
    ],
  },
];
