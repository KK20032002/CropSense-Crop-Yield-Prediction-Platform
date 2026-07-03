"use client";

import { MapPin, Wheat, CloudRain, FlaskConical, Thermometer, Loader2, Sparkles } from "lucide-react";
import { Combobox } from "@/components/ui/combobox";
import { NumberField } from "@/components/ui/number-field";
import { YearSlider } from "@/components/ui/year-slider";
import { AREAS, CROP_ITEMS, YEAR_MAX, YEAR_MIN } from "@/lib/constants";
import type { CropPredictionRequest } from "@/lib/api";

interface PredictionFormProps {
  values: CropPredictionRequest;
  onChange: <K extends keyof CropPredictionRequest>(
    key: K,
    value: CropPredictionRequest[K]
  ) => void;
  onSubmit: () => void;
  loading: boolean;
  isValid: boolean;
}

export function PredictionForm({
  values,
  onChange,
  onSubmit,
  loading,
  isValid,
}: PredictionFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="glass-panel p-1.5"
    >
      <div className="rounded-[1.6rem] bg-white/40 p-6 dark:bg-ink-3/50 sm:p-8">
        <div className="mb-7 flex items-center justify-between">
          <div>
            <span className="label-eyebrow">Field parameters</span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight">
              Run a prediction
            </h2>
          </div>
          <span className="hidden h-11 w-11 items-center justify-center rounded-xl bg-chlorophyll-500/10 text-chlorophyll-600 dark:text-chlorophyll-300 sm:flex">
            <Sparkles className="h-5 w-5" />
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Combobox
            label="Area"
            placeholder="Select a region"
            options={AREAS}
            value={values.Area}
            onChange={(v) => onChange("Area", v)}
            icon={<MapPin className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />}
          />

          <Combobox
            label="Item / Crop"
            placeholder="Select a crop"
            options={CROP_ITEMS}
            value={values.Item}
            onChange={(v) => onChange("Item", v)}
            icon={<Wheat className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />}
          />

          <div className="sm:col-span-2">
            <YearSlider
              value={values.Year}
              onChange={(v) => onChange("Year", v)}
              min={YEAR_MIN}
              max={YEAR_MAX}
            />
          </div>

          <NumberField
            label="Rainfall"
            value={values.average_rain_fall_mm_per_year}
            onChange={(v) => onChange("average_rain_fall_mm_per_year", v)}
            suffix="mm/yr"
            min={0}
            step={1}
            icon={<CloudRain className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />}
          />

          <NumberField
            label="Pesticides"
            value={values.pesticides_tonnes}
            onChange={(v) => onChange("pesticides_tonnes", v)}
            suffix="tonnes"
            min={0}
            step={0.1}
            icon={<FlaskConical className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />}
          />

          <NumberField
            label="Avg Temperature"
            value={values.avg_temp}
            onChange={(v) => onChange("avg_temp", v)}
            suffix="°C"
            step={0.1}
            icon={<Thermometer className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !isValid}
          className="btn-primary mt-8 w-full py-4 text-base"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Running prediction…
            </>
          ) : (
            <>
              <Sparkles className="h-4.5 w-4.5" />
              Predict Yield
            </>
          )}
        </button>

        {!isValid && (
          <p className="mt-3 text-center text-xs text-ink/40 dark:text-parchment/40">
            Select an area and crop to continue.
          </p>
        )}
      </div>
    </form>
  );
}
