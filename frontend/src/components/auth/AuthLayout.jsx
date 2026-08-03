import "./auth.css";

function AuthLayout({
    title,
    subtitle,
    children
}) {

    return (

        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">

                    <h1>Sentra</h1>

                    <p>
                        Smart Industrial Hazard Detection
                    </p>

                </div>

                <div className="auth-body">

                    <h2>{title}</h2>

                    <span>{subtitle}</span>

                    {children}

                </div>

            </div>

        </div>

    );

}

export default AuthLayout;