
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/core/Dashboard/Sidebar";

function Dashboard() {
  const { loading: profileLoading } = useSelector(
    (state) => state.profile
  );

  const { loading: authLoading } = useSelector(
    (state) => state.auth
  );

  if (profileLoading || authLoading) {
    return (
      <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-[#FFF7F0]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#EEDFD2] border-t-[#F47721]" />
          <p className="text-sm font-medium text-[#756B63]">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-[#FFF7F0]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
        <div className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
