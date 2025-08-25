import React, { useState } from "react";
import {
  InferenceContext,
  InferenceResult,
  PhotoCollector,
} from "landingai-react";

const apiInfo = {
  endpoint:
    "https://predict.app.landing.ai/inference/v1/predict?endpoint_id=e04ea5ef-8fea-40b1-8a14-a4a0bb230452",
  key: process.env.REACT_APP_API_KEY, 
};

export default function App() {
  const [image, setImage] = useState();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>AI-Powered Pill Classifier</h1>
      <InferenceContext.Provider value={apiInfo}>
        <div style={styles.card}>
          <h2 style={styles.subtitle}>Upload or Capture a Pill Image</h2>
          <PhotoCollector setImage={setImage} />
          {image && (
            <div style={styles.result}>
              <InferenceResult image={image} />
            </div>
          )}
        </div>
      </InferenceContext.Provider>

      <footer style={styles.footer}>
        Built with ❤️ using LandingAI
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #f0f4ff, #ffffff, #e6f0ff)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#34495e",
    marginBottom: "15px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "100%",
    maxWidth: "400px",
  },
  result: {
    marginTop: "20px",
  },
  footer: {
    marginTop: "30px",
    fontSize: "14px",
    color: "#7f8c8d",
  },
};
