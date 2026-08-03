import "./pageHeader.css";

function PageHeader({ title, subtitle, children }) {
    return (
        <div className="page-header">
            <div>
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>

            {children && (
                <div className="page-header-actions">
                    {children}
                </div>
            )}
        </div>
    );
}

export default PageHeader;