import React, { useState } from "react";

import {
  getAvailableSpecimens,
  examineSpecimen,
  compareSpecimens,
  getSpecimenIdentificationGuide,
} from "../../data/virtualLabExaminationEngine.js";

export default function ExamineIdentifyWorkspace() {
  const specimens = getAvailableSpecimens();
  const guide = getSpecimenIdentificationGuide();

  const [specimenId, setSpecimenId] = useState("");
  const [magnification, setMagnification] = useState("");
  const [selectedForComparison, setSelectedForComparison] =
    useState([]);

  const [examination, setExamination] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [error, setError] = useState("");

  const selectedSpecimen = specimens.find(
    (item) => item.id === specimenId
  );

  function handleExamine() {
    setError("");
    setComparison(null);

    const response = examineSpecimen({
      specimenId,
      magnification,
    });

    if (!response.success) {
      setError(response.error);
      setExamination(null);
      return;
    }

    setExamination(response);
  }

  function toggleComparison(id) {
    setSelectedForComparison((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      return [...previous, id];
    });

    setComparison(null);
  }

  function handleCompare() {
    setError("");
    setExamination(null);

    const response = compareSpecimens({
      specimenIds: selectedForComparison,
    });

    if (!response.success) {
      setError(response.error);
      setComparison(null);
      return;
    }

    setComparison(response);
  }

  function resetWorkspace() {
    setSpecimenId("");
    setMagnification("");
    setSelectedForComparison([]);
    setExamination(null);
    setComparison(null);
    setError("");
  }

  return (
    <div className="vl-form">
      <h3>Examine & Identify Laboratory</h3>

      <p>
        Explore prepared biological specimens, study
        microscopic structures and compare their
        characteristics.
      </p>

      <div className="vl-objective">
        <strong>Available Specimens</strong>

        <p>
          Select a prepared specimen to begin your
          microscopic examination.
        </p>
      </div>

      <div className="vl-field">
        <label>Select Specimen</label>

        <select
          value={specimenId}
          onChange={(event) => {
            setSpecimenId(event.target.value);
            setMagnification("");
            setExamination(null);
            setError("");
          }}
        >
          <option value="">Choose a specimen</option>

          {specimens.map((specimen) => (
            <option key={specimen.id} value={specimen.id}>
              {specimen.name}
            </option>
          ))}
        </select>
      </div>

      {selectedSpecimen && (
        <div className="vl-observation">
          <h4>{selectedSpecimen.name}</h4>

          <p>
            <strong>Discipline:</strong>{" "}
            {selectedSpecimen.discipline}
          </p>

          <p>
            <strong>Category:</strong>{" "}
            {selectedSpecimen.category}
          </p>

          <p>{selectedSpecimen.description}</p>

          <div className="vl-field">
            <label>Microscope Magnification</label>

            <select
              value={magnification}
              onChange={(event) =>
                setMagnification(event.target.value)
              }
            >
              <option value="">Choose magnification</option>

              {selectedSpecimen.magnifications.map((value) => (
                <option key={value} value={value}>
                  {value}×
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="vl-run"
            onClick={handleExamine}
          >
            Examine Specimen
          </button>
        </div>
      )}

      {examination && (
        <div className="vl-result">
          <h3>Microscopic Examination Results</h3>

          <div className="vl-result-value">
            {examination.magnification}×
          </div>

          <p>
            <strong>Specimen:</strong>{" "}
            {examination.specimen.name}
          </p>

          <h4>Observed Characteristics</h4>

          {examination.observations.map((observation, index) => (
            <div className="vl-observation" key={index}>
              {observation}
            </div>
          ))}

          <h4>Visible Structures</h4>

          {examination.visibleStructures.map((structure, index) => (
            <div className="vl-observation" key={index}>
              {structure}
            </div>
          ))}

          <div className="vl-result-note">
            {examination.interpretation}
          </div>

          <p>{examination.notice}</p>
        </div>
      )}

      <div className="vl-objective">
        <strong>Specimen Comparison Centre</strong>

        <p>
          Select at least two specimens to compare their
          biological characteristics.
        </p>
      </div>

      {specimens.map((specimen) => (
        <label
          className="vl-observation"
          key={specimen.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={selectedForComparison.includes(specimen.id)}
            onChange={() => toggleComparison(specimen.id)}
          />

          <span>
            <strong>{specimen.name}</strong>
            <br />
            {specimen.discipline}
          </span>
        </label>
      ))}

      <button
        type="button"
        className="vl-run"
        onClick={handleCompare}
      >
        Compare Selected Specimens
      </button>

      {comparison && (
        <div className="vl-result">
          <h3>Specimen Comparison Results</h3>

          {comparison.specimens.map((specimen) => (
            <div className="vl-observation" key={specimen.id}>
              <h4>{specimen.name}</h4>

              <p>
                <strong>Discipline:</strong>{" "}
                {specimen.discipline}
              </p>

              <strong>Observations</strong>

              {specimen.observations.map((item, index) => (
                <p key={index}>• {item}</p>
              ))}

              <strong>Structures</strong>

              {specimen.structures.map((item, index) => (
                <p key={index}>• {item}</p>
              ))}
            </div>
          ))}

          <h4>Comparison Guide</h4>

          {comparison.comparisonGuide.map((item, index) => (
            <div className="vl-observation" key={index}>
              {index + 1}. {item}
            </div>
          ))}

          <div className="vl-result-note">
            {comparison.notice}
          </div>
        </div>
      )}

      <div className="vl-objective">
        <strong>{guide.title}</strong>

        <p>Follow these steps when studying a specimen:</p>

        {guide.steps.map((step, index) => (
          <div className="vl-observation" key={index}>
            {index + 1}. {step}
          </div>
        ))}

        <div className="vl-result-note">
          {guide.limitation}
        </div>
      </div>

      {error && (
        <div className="vl-result error" role="alert">
          <strong>Notice</strong>
          <p>{error}</p>
        </div>
      )}

      <div className="vl-actions">
        <button
          type="button"
          className="vl-reset"
          onClick={resetWorkspace}
        >
          Reset Workspace
        </button>
      </div>

      <div className="vl-workspace-footer">
        These are prepared educational specimen simulations.
        Unknown samples and uploaded microscope images are
        not yet supported for identification.
      </div>
    </div>
  );
}