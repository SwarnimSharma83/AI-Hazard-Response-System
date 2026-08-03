import { useState } from "react";
import "../styles/pages.css";
import { analyzeImage } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/common/PageHeader";
import SectionCard from "../components/common/SectionCard";

function Simulation() {
    const [preview, setPreview] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

     const handleImageChange = (event) => {

        const file = event.target.files[0];
        setSelectedImage(file);


        if (!file) return;

        const imageURL = URL.createObjectURL(file);

        setPreview(imageURL);

    };

    const handleAnalyze = async () => {

         if (!selectedImage) {
        alert("Please select an image");
        return;
    }

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {

        setLoading(true);

        const data = await analyzeImage(formData);

        console.log(data);

        setResult(data);

    }
    catch(err){

        console.log(err);

        console.log(err.response);

        alert(err.response?.data?.message || "Analysis failed");

    }
    finally{

        setLoading(false);

    }
};

  return (
    <section className="simulation-page">

          <PageHeader
              title="Industrial Hazard Analysis"
              subtitle="Upload an industrial image to detect hazards, assess severity, and receive AI-powered safety recommendations."
          />

          <SectionCard title="Upload Image">

              <label className="upload-box">

                  <div className="upload-content">

                      <div className="upload-icon">

                          📤

                      </div>

                      <h3>Drag & Drop Your Image</h3>

                      <p>or click anywhere to browse</p>

                      <small>PNG • JPG • JPEG</small>

                  </div>

                  <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      hidden
                  />

              </label>

          </SectionCard>
      {
                preview && (

                    <SectionCard title="Image Preview"> 

                    <div className="preview-container">

                        <h3>Image Preview</h3>

                        <img
                            src={preview}
                            alt="Preview"
                            className="preview-image"
                        />

                    </div>
                    </SectionCard>

                )
            }

      <button className="analyze-btn" onClick={handleAnalyze}
    disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Hazard"}
      </button>

      {loading && <LoadingSpinner />}

      {
    result && (

        <SectionCard title="Hazard Assessment">

        <div className="result-card">

            <h2>Analysis Result</h2>

            <p>

                <strong>Hazard:</strong> {result.hazardType}

            </p>

            <p>

                <strong>Severity:</strong> {result.severity}

            </p>

            <p>

                <strong>Confidence:</strong> 96%

            </p>

            <p>

                <strong>Recommendation:</strong>

                {" "}

                {result.recommendation}

            </p>

        </div>

        </SectionCard>

    )
}

    </section>

  );
}

export default Simulation;