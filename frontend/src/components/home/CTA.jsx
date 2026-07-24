import { Link } from "react-router-dom";
import "./home.css";

function CTA() {
    return (
        <section className="cta">

            <div className="cta-container">

                <h2>
                    Ready to Build a Safer Workplace?
                </h2>

                <p>
                    Detect hazards, generate reports and monitor
                    industrial safety using Sentra's intelligent
                    safety platform.
                </p>

                <Link
                    to="/simulation"
                    className="btn-primary"
                >
                    Start Detection
                </Link>

            </div>

        </section>
    );
}

export default CTA;