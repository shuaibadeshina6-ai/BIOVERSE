import React, { useState } from "react";

import {
  getWorkspaceExperiments,
  getExperimentDetails,
  runWorkspaceExperiment,
  createExperimentRecord,
  getExperimentWorkspaceGuide,
} from "../../data/virtualLabExperimentWorkspaceEngine.js";

const inputDefinitions = {
  diffusion: [
    {
      name: "highConcentration",
      label: "Initial High Concentration",
      unit: "arbitrary units",
      defaultValue: "100",
    },
    {
      name: "lowConcentration",
      label: "Initial Low Concentration",
      unit: "arbitrary units",
      defaultValue: "0",
    },
    {
      name: "temperature",
      label: "Temperature",
      unit: "°C",
      defaultValue: "25",
    },
    {
      name: "time",
      label: "Simulation Time",
      unit: "minutes",
      defaultValue: "5",
    },
  ],
};

export default function ExperimentsWorkspace() {
  const experiments = getWorkspaceExperiments();
  const guide = getExperimentWorkspaceGuide();

  const [experimentId, setExperimentId] = useState("");
  const [inputs, setInputs] = useState({});
  const [simulation, setSimulation] = useState(null);

  const [observations, setObservations] = useState("");
  const [conclusion, setConclusion] = useState("");

  const [record, setRecord] = useState(null);
  const [error, setError] = useState("");

  const selectedExperiment = experiments.find(
    (item) => item.id === experimentId
  );

  const details = experimentId
    ? getExperimentDetails(experimentId)
    : null;

  const fields = selectedExperiment
    ? inputDefinitions[selectedExperiment.model] || []
    : [];

  function selectExperiment(id) {
    const selected = experiments.find(
      (item) => item.id === id
    );

    setExperimentId(id);

    const definitions = selected
      ? inputDefinitions[selected.model] || []
      : [];

    const defaults = {};

    definitions.forEach((field) => {
      defaults[field.name] = field.defaultValue;
    });

    setInputs(defaults);
    setSimulation(null);
    setObservations("");
    setConclusion("");
    setRecord(null);
    setError("");
  }

  function updateInput(name, value) {
    setInputs((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSimulation(null);
    setRecord(null);
  }

  function handleRunExperiment() {
    setError("");
    setRecord(null);

    const response = runWorkspaceExperiment({
      experimentId,
      inputs,
    });

    if (!response.success) {
      setSimulation(null);
      setError(response.error);
      return;
    }

    setSimulation(response);
  }

  function handleCreateRecord() {
    setError("");

    if (!simulation) {
      setError("Run the experiment successfully first.");
      return;
    }

    const response = createExperimentRecord({
      experimentId,
      inputs,
      result: simulation.result,
      observations,
      conclusion,
    });

    if (!response.success) {
      setError(response.error);
      return;
    }

    setRecord(response.record);
  }

  function resetWorkspace() {
    setExperimentId("");
    setInputs({});
    setSimulation(null);
    setObservations("");
    setConclusion("");
    setRecord(null);
    setError("");
  }

  return (
    <div className="vl-form">
      <h3>Experiments Laboratory</h3>

      <p>
        Investigate scientific processes, manipulate
        experimental variables and interpret simulated
        outcomes.
      </p>

      <div className="vl-objective">
        <strong>Available Experiments</strong>

        <p>
          Choose an experiment to enter its dedicated
          simulation workspace.
        </p>
      </div>

      <div className="vl-field">
        <label>Select Experiment</label>

        <select
          value={experimentId}
          onChange={(event) =>
            selectExperiment(event.target.value)
          }
        >
          <option value="">Choose an experiment</option>

          {experiments.map((experiment) => (
            <option
              key={experiment.id}
              value={experiment.id}
            >
              {experiment.title}
            </option>
          ))}
        </select>
      </div>

      {selectedExperiment && details?.success && (
        <>
          <div className="vl-observation">
            <h4>{selectedExperiment.title}</h4>

            <p>{selectedExperiment.description}</p>

            <p>
              <strong>Discipline:</strong>{" "}
              {selectedExperiment.discipline}
            </p>

            <p>
              <strong>Difficulty:</strong>{" "}
              {selectedExperiment.level}
            </p>

            <p>
              <strong>Objective:</strong>{" "}
              {selectedExperiment.objective}
            </p>

            <p>
              <strong>Expected output:</strong>{" "}
              {selectedExperiment.output}
            </p>
          </div>

          <div className="vl-objective">
            <strong>Experimental Variables</strong>

            <p>
              Configure the conditions for your simulation.
            </p>

            {selectedExperiment.variables.map(
              (variable, index) => (
                <div key={index} className="vl-observation">
                  {variable}
                </div>
              )
            )}
          </div>

          {fields.length > 0 ? (
            fields.map((field) => (
              <div className="vl-field" key={field.name}>
                <label>
                  {field.label} ({field.unit})
                </label>

                <input
                  type="number"
                  step="any"
                  value={inputs[field.name] ?? ""}
                  onChange={(event) =>
                    updateInput(field.name, event.target.value)
                  }
                />
              </div>
            ))
          ) : (
            <div className="vl-result-note">
              An input configuration has not yet been
              created for this experiment.
            </div>
          )}

          <button
            type="button"
            className="vl-run"
            onClick={handleRunExperiment}
            disabled={fields.length === 0}
          >
            Run Experiment
          </button>
        </>
      )}

      {simulation && (
        <div className="vl-result">
          <h3>Simulation Results</h3>

          <p>
            <strong>Experiment:</strong>{" "}
            {simulation.experiment.title}
          </p>

          <h4>Initial Conditions</h4>

          {Object.entries(simulation.inputs).map(
            ([key, value]) => (
              <div className="vl-observation" key={key}>
                <strong>{key}:</strong> {value}
              </div>
            )
          )}

          <h4>Observed Outcome</h4>

          {simulation.result.final ? (
            <>
              <div className="vl-observation">
                <strong>Final High Concentration:</strong>{" "}
                {simulation.result.final.high}
              </div>

              <div className="vl-observation">
                <strong>Final Low Concentration:</strong>{" "}
                {simulation.result.final.low}
              </div>
            </>
          ) : (
            <div className="vl-observation">
              <strong>Calculated Value:</strong>{" "}
              {simulation.result.value}{" "}
              {simulation.result.unit}
            </div>
          )}

          <div className="vl-result-note">
            {simulation.result.explanation}
          </div>

          <div className="vl-result-note">
            {simulation.notice}
          </div>
        </div>
      )}

      {simulation && (
        <div className="vl-objective">
          <strong>Experimental Record</strong>

          <p>
            Document what you observed and explain
            the scientific meaning of your results.
          </p>

          <div className="vl-field">
            <label>Observations</label>

            <textarea
              rows="4"
              value={observations}
              onChange={(event) => {
                setObservations(event.target.value);
                setRecord(null);
              }}
              placeholder="Describe the outcome of the experiment..."
            />
          </div>

          <div className="vl-field">
            <label>Conclusion</label>

            <textarea
              rows="4"
              value={conclusion}
              onChange={(event) => {
                setConclusion(event.target.value);
                setRecord(null);
              }}
              placeholder="Explain what the experiment demonstrates..."
            />
          </div>

          <button
            type="button"
            className="vl-run"
            onClick={handleCreateRecord}
          >
            Create Experiment Record
          </button>
        </div>
      )}

      {record && (
        <div className="vl-result">
          <h3>Experiment Record Created</h3>

          <p>
            <strong>{record.experimentTitle}</strong>
          </p>

          <p>
            <strong>Observations:</strong>
          </p>

          <p>{record.observations || "No observations entered."}</p>

          <p>
            <strong>Conclusion:</strong>
          </p>

          <p>{record.conclusion || "No conclusion entered."}</p>

          <div className="vl-result-note">
            This record currently exists in application
            state only. Permanent saving will be added
            during backend integration.
          </div>
        </div>
      )}

      <div className="vl-objective">
        <strong>Experiment Procedure Guide</strong>

        {guide.stages.map((stage, index) => (
          <div className="vl-observation" key={index}>
            {index + 1}. {stage}
          </div>
        ))}

        <div className="vl-result-note">
          {guide.reminder}
        </div>
      </div>

      {error && (
        <div className="vl-result error" role="alert">
          <strong>Experiment Notice</strong>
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
        These experiments use simplified educational
        simulation models. Results are not physical
        experimental measurements.
      </div>
    </div>
  );
}