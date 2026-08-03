import "./sectionCard.css";

function SectionCard({ title, children }) {

    return (

        <div className="section-card">

            {title && <h2>{title}</h2>}

            {children}

        </div>

    );

}

export default SectionCard;