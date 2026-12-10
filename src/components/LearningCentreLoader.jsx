import React, { lazy, Suspense } from "react";

const LearningCentre = lazy(() =>
  import("./LearningCentre.jsx")
);

export default function LearningCentreLoader() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            padding: 30,
            textAlign: "center",
            color: "#16835d",
          }}
        >
          Loading Learning Centre...
        </div>
      }
    >
      <LearningCentre />
    </Suspense>
  );
}