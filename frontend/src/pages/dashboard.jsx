import { useEffect, useState } from "react";
import DashboardCard from "../components/dashboard/DashboardCard";
import HazardChart from "../components/HazardChart";
import AnalysisTable from "../components/AnalysisTable";
import SeverityChart from "../components/SeverityChart";
import DailyTrendChart from "../components/DailyTrendChart";
import PageHeader from "../components/common/PageHeader";
import SectionCard from "../components/common/SectionCard";

import { getDashboardData } from "../services/dashboardApi";

import "../styles/pages.css";
import { FileText, TriangleAlert, ShieldAlert, CalendarDays } from "lucide-react";

function Dashboard() {

    const [dashboard, setDashboard] = useState({
        totalReports: 0,
        hazardCounts: [],
        severityCounts: [],
        dailyReports: [],
        recentReports: [],
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getDashboardData();

            console.log("Dashboard API Response:", data);

            console.log(data.recentReports);

            setDashboard(data);

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <section className="dashboard-page">

            <PageHeader
                title="Industrial Safety Dashboard"
                subtitle="Monitor hazard detection insights, severity trends, and recent industrial analyses."
            />

            <div className="dashboard-grid">

                <DashboardCard
                    title="Total Reports"
                    value={dashboard.totalReports}
                    subtitle="Total analyses generated"
                    icon={<FileText size={28} />}
                />

                <DashboardCard
                    title="Hazard Types"
                    value={dashboard.hazardCounts.length}
                    subtitle="Unique hazards detected"
                    icon={<TriangleAlert size={28} />}
                />

                <DashboardCard
                    title="Severity Levels"
                    value={dashboard.severityCounts.length}
                    subtitle="Current severity categories"
                    icon={<ShieldAlert size={28} />}
                />

                <DashboardCard
                    title="Analysis Days"
                    value={dashboard.dailyReports.length}
                    subtitle="Days with recorded analyses"
                    icon={<CalendarDays size={28} />}
                />

            </div>

            <div className="charts-grid">

                <SectionCard title="Hazard Distribution">
                <HazardChart
                    hazardCounts={dashboard.hazardCounts}
                />
                </SectionCard>

                <SectionCard title="Severity Breakdown">

                <SeverityChart
                    severityCounts={dashboard.severityCounts}
                />
                </SectionCard>

                <SectionCard title="Daily Analysis Trends">
                <DailyTrendChart
                    dailyReports={dashboard.dailyReports}
                />
                </SectionCard>

            </div>

            <SectionCard title="Recent Analyses">

            <AnalysisTable reports={dashboard.recentReports || []} />

            </SectionCard>

        </section>

    );

}

export default Dashboard;