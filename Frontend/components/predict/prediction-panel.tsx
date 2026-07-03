"use client";

import * as React from "react";
import { PredictionForm } from "@/components/predict/prediction-form";
import { ResultCard } from "@/components/predict/result-card";
import { predictCrop, PredictionError, type CropPredictionRequest } from "@/lib/api";
import { YEAR_DEFAULT } from "@/lib/constants";

const INITIAL_VALUES: CropPredictionRequest = {
  Area: "",
  Item: "",
  Year: YEAR_DEFAULT,
  average_rain_fall_mm_per_year: 1000,
  pesticides_tonnes: 500,
  avg_temp: 24,
};

export function PredictionPanel() {
  const [values, setValues] = React.useState<CropPredictionRequest>(INITIAL_VALUES);
  const [loading, setLoading] = React.useState(false);
  const [prediction, setPrediction] = React.useState<number | null>(null);
  const [submittedInputs, setSubmittedInputs] = React.useState<CropPredictionRequest | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const isValid = values.Area.length > 0 && values.Item.length > 0;

  function handleChange<K extends keyof CropPredictionRequest>(
    key: K,
    value: CropPredictionRequest[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit() {
    if (!isValid || loading) return;
    setLoading(true);
    setError(null);

    try {
      const res = await predictCrop(values);
      setPrediction(res.prediction);
      setSubmittedInputs(values);
    } catch (err) {
      const message =
        err instanceof PredictionError ? err.message : "Something went wrong. Please try again.";
      setError(message);
      setPrediction(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <PredictionForm
        values={values}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isValid={isValid}
      />

      <div className="lg:sticky lg:top-24">
        <ResultCard prediction={prediction} inputs={submittedInputs} error={error} />
      </div>
    </div>
  );
}
