import React, { lazy, Suspense } from "react";

const LessonGenerationManager = lazy(() =>
  import("./LessonGenerationManager.jsx")
);

export default function LessonGenerationManagerLoader() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 30, textAlign: "center" }}>
          Loading Lesson Generation Manager...
        </div>
      }
    >
      <LessonGenerationManager />
    </Suspense>
  );
}