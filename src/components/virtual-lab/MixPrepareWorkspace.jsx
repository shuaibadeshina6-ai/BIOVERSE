import React, { useState } from "react";

import {
  getSupportedMaterials,
  prepareSolution,
  calculateCombinedConcentration,
} from "../../data/virtualLabWorkspaceEngine.js";

export default function MixPrepareWorkspace() {
  const materials = getSupportedMaterials();

  const solutes = materials.filter(
    (material) => material.category === "Solute"
  );

  const [materialId, setMaterialId] = useState("");
  const [mass, setMass] = useState("");
  const [volume, setVolume] = useState("");

  const [ingredients, setIngredients] = useState([]);
  const [finalVolume, setFinalVolume] = useState("");

  const [result, setResult] = useState(null);

  function handlePrepare() {
    const response = prepareSolution({
      materialId,
      mass,
      volume,
    });

    setResult(response);
  }

  function addIngredient() {
    if (!materialId || mass === "" || Number(mass) <= 0) {
      setResult({
        success: false,
        error: "Select a solute and enter a valid mass.",
      });
      return;
    }

    setIngredients((previous) => [
      ...previous,
      {
        materialId,
        mass,
      },
    ]);

    setMaterialId("");
    setMass("");
    setResult(null);
  }

  function removeIngredient(index) {
    setIngredients((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  }

  function handleCombinedCalculation() {
    const response = calculateCombinedConcentration({
      ingredients,
      finalVolume,
    });

    setResult(response);
  }

  function resetWorkspace() {
    setMaterialId("");
    setMass("");
    setVolume("");
    setIngredients([]);
    setFinalVolume("");
    setResult(null);
  }

  return (
    <div className="vl-form">
      <h3>Mix & Prepare Laboratory</h3>

      <p>
        Prepare supported educational solutions and
        investigate mass concentration.
      </p>

      <div className="vl-field">
        <label>Select supported solute</label>

        <select
          value={materialId}
          onChange={(event) => setMaterialId(event.target.value)}
        >
          <option value="">Choose a solute</option>

          {solutes.map((material) => (
            <option key={material.id} value={material.id}>
              {material.name} ({material.formula})
            </option>
          ))}
        </select>
      </div>

      <div className="vl-field">
        <label>Solute mass (g)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={mass}
          onChange={(event) => setMass(event.target.value)}
          placeholder="Enter mass"
        />
      </div>

      <div className="vl-field">
        <label>Final solution volume (L)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={volume}
          onChange={(event) => setVolume(event.target.value)}
          placeholder="Enter final volume"
        />
      </div>

      <div className="vl-actions">
        <button
          type="button"
          className="vl-run"
          onClick={handlePrepare}
        >
          Calculate Concentration
        </button>

        <button
          type="button"
          className="vl-reset"
          onClick={addIngredient}
        >
          Add to Mixture
        </button>
      </div>

      <div className="vl-objective">
        <strong>Combined Solution Preparation</strong>
        <p>
          Add supported solutes to create a combined
          concentration calculation.
        </p>
      </div>

      {ingredients.map((ingredient, index) => {
        const material = solutes.find(
          (item) => item.id === ingredient.materialId
        );

        return (
          <div className="vl-observation" key={index}>
            <strong>{material?.name}</strong>
            {" — "}
            {ingredient.mass} g

            <button
              type="button"
              onClick={() => removeIngredient(index)}
              style={{ marginLeft: 12 }}
            >
              Remove
            </button>
          </div>
        );
      })}

      <div className="vl-field">
        <label>Combined final volume (L)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={finalVolume}
          onChange={(event) => setFinalVolume(event.target.value)}
          placeholder="Enter final volume"
        />
      </div>

      <button
        type="button"
        className="vl-run"
        onClick={handleCombinedCalculation}
      >
        Calculate Combined Concentration
      </button>

      {result && (
        <div
          className={`vl-result ${
            result.success ? "" : "error"
          }`}
          aria-live="polite"
        >
          <h3>
            {result.success
              ? "Preparation Results"
              : "Calculation Error"}
          </h3>

          {result.success ? (
            <>
              <div className="vl-result-value">
                {result.concentration?.toFixed(4)} g/L
              </div>

              {result.material && (
                <p>
                  <strong>Solute:</strong> {result.material}
                </p>
              )}

              {result.totalSoluteMass !== undefined && (
                <p>
                  <strong>Total solute mass:</strong>{" "}
                  {result.totalSoluteMass} g
                </p>
              )}

              <p>{result.explanation}</p>

              <div className="vl-result-note">
                {result.notice}
              </div>
            </>
          ) : (
            <p>{result.error}</p>
          )}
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
        Only supported solutes are included in these
        calculations. This model does not predict chemical
        reactions or material compatibility.
      </div>
    </div>
  );
}