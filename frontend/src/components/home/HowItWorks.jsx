import {
    Upload,
    Brain,
    FileText,
    BarChart3
} from "lucide-react";

import "./home.css";

const steps = [

    {
        icon: Upload,
        title: "Upload Image",
        description:
            "Upload a workplace image from your device."
    },

    {
        icon: Brain,
        title: "Analyze Hazard",
        description:
            "Sentra analyzes the image and identifies possible hazards."
    },

    {
        icon: FileText,
        title: "Generate Report",
        description:
            "Create a structured report with severity and recommendations."
    },

    {
        icon: BarChart3,
        title: "Monitor Dashboard",
        description:
            "Track incidents and safety trends through analytics."
    }

];

function HowItWorks() {

    return (

        <section className="workflow">

            <div className="section-heading">

                <span>

                    HOW IT WORKS

                </span>

                <h2>

                    Workplace Safety In Four Steps

                </h2>

                <p>

                    A simple workflow that helps industries
                    detect, report and monitor workplace hazards.

                </p>

            </div>

            <div className="workflow-grid">

                {

                    steps.map((step,index)=>{

                        const Icon = step.icon;

                        return(

                            <div
                                key={index}
                                className="workflow-card"
                            >

                                <div className="workflow-icon">

                                    <Icon size={38}/>

                                </div>

                                <h3>

                                    {step.title}

                                </h3>

                                <p>

                                    {step.description}

                                </p>

                            </div>

                        );

                    })

                }

            </div>

        </section>

    );

}

export default HowItWorks;