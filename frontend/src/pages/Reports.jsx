import { useEffect, useState } from "react";
import axios from "axios";
import DashboardCard from "../components/dashboard/DashboardCard";
import ReportTable from "../components/ReportTable";
import "../styles/pages.css";
import API from "../services/api";
import PageHeader from "../components/common/PageHeader";
import SectionCard from "../components/common/SectionCard";
import {
    FileText,
    Flame,
    ShieldAlert,
    BadgeCheck
} from "lucide-react";

function Reports() {

    const [reports, setReports] = useState([]);
    useEffect(() => {

        fetchReports();

    }, []);

    const fetchReports = async () => {

        try {
            const response = await API.get(
                "/api/reports",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            setReports(response.data);

        } catch (error) {

            console.error(error);

        }

    };
    return (

        <section className="reports-page">

            <PageHeader
                title="Industrial Safety Reports"
                subtitle="Browse, export, and review all completed hazard analyses."
            />



            <div className="dashboard-grid">

                <DashboardCard
                    title="Total Reports"
                    value={reports.length}
                    subtitle="Completed analyses"
                    icon={<FileText size={28} />}
                />

                <DashboardCard
                    title="Fire Hazards"
                    value={reports.filter(report =>report.hazardType?.toLowerCase().includes("fire")).length}
                    subtitle="Detected fire hazards"
                    icon={<Flame size={28} />}
                />

                <DashboardCard
                    title="High Severity"
                    value={reports.filter(report => report.severity?.toLowerCase() === "high").length}
                    subtitle="Critical incidents"
                    icon={<ShieldAlert size={28} />}
                />

                <DashboardCard
                    title="AI Accuracy"
                    value="96%"
                    subtitle="Average confidence"
                    icon={<BadgeCheck size={28} />}
                />

            </div>

            <SectionCard title="Analysis Reports">

                {reports.length === 0 ? (
                    <p>No reports available yet.</p>
                ) : (
                    <ReportTable reports={reports} />
                )}

            </SectionCard>

        </section>


    );

}

export default Reports;