import PageHeader from "../components/common/PageHeader";
import SectionCard from "../components/common/SectionCard";

import {
    Camera,
    TriangleAlert,
    BarChart3,
    FileText,
    Cpu,
    MapPinned,
    Bell,
    ShieldCheck
} from "lucide-react";

import "../styles/pages.css";

function About() {

    return (

        <section className="about-page">

            <PageHeader
                title="About Sentra"
                subtitle="A smart industrial hazard detection platform designed to improve workplace safety through intelligent image analysis."
            />

            <SectionCard title="🎯 Our Mission">

                <p className="about-text">

                    Sentra enables industries to detect workplace hazards
                    from uploaded images, assess their severity, and
                    generate actionable safety recommendations.
                    The platform combines computer vision,
                    modern web technologies, and analytics
                    to assist safety officers in making
                    faster and more informed decisions.

                </p>

            </SectionCard>

            <SectionCard title="✨ Key Features">

                <div className="feature-grid">

                    <div className="feature-item">
                        <Camera size={28}/>
                        <span>Image Upload</span>
                    </div>

                    <div className="feature-item">
                        <TriangleAlert size={28}/>
                        <span>Hazard Detection</span>
                    </div>

                    <div className="feature-item">
                        <BarChart3 size={28}/>
                        <span>Analytics Dashboard</span>
                    </div>

                    <div className="feature-item">
                        <FileText size={28}/>
                        <span>Report Generation</span>
                    </div>

                </div>

            </SectionCard>

            <SectionCard title="🛠 Technology Stack">

                <div className="tech-grid">

                    <span>⚛ React</span>

                    <span>🟢 Node.js</span>

                    <span>🚀 Express</span>

                    <span>🍃 MongoDB</span>

                    <span>🤖 Gemini AI</span>

                    <span>📈 Recharts</span>

                </div>

            </SectionCard>

            <SectionCard title="🚀 Roadmap">

                <div className="roadmap-list">

                    <div><ShieldCheck size={20}/> Image Hazard Detection</div>

                    <div><ShieldCheck size={20}/> Dashboard & Reports</div>

                    <div><Cpu size={20}/> Live CCTV Integration</div>

                    <div><Bell size={20}/> Smart Notifications</div>

                    <div><MapPinned size={20}/> Location Tracking</div>

                </div>

            </SectionCard>

        </section>

    );

}

export default About;