
import DashboardSidebar from "../DashboardSidebar/DashboardSidebar";
import DashboardHeader from "../DashboardHeader/DashboardHeader";
import "./DashboardLayout.css";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <DashboardSidebar />

      <div className="dashboard-layout_main">
        <DashboardHeader />

        <main className="dashboard-layout_content">
          {children}
        </main>
      </div>
    </div>
  );
}
