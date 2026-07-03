/**
 * API client for the Crop Yield Prediction backend (FastAPI).
 *
 * Set NEXT_PUBLIC_API_BASE_URL in your environment to override the default
 * local backend address, e.g. for staging/production deployments.
 */

export interface CropPredictionRequest {
  Area: string;
  Item: string;
  Year: number;
  average_rain_fall_mm_per_year: number;
  pesticides_tonnes: number;
  avg_temp: number;
}

export interface CropPredictionResponse {
  prediction: number;
}

export class PredictionError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "PredictionError";
    this.status = status;
  }
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

/**
 * Calls the /predict endpoint with agronomic + environmental inputs and
 * returns the model's predicted crop yield.
 */
export async function predictCrop(
  data: CropPredictionRequest
): Promise<CropPredictionResponse> {
  let res: Response;

  try {
    res = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (err) {
    throw new PredictionError(
      "Couldn't reach the prediction server. Confirm the FastAPI backend is running on " +
        API_BASE_URL +
        "."
    );
  }

  if (!res.ok) {
    let detail = `Request failed with status ${res.status}.`;
    try {
      const body = await res.json();
      if (body?.detail) detail = body.detail;
    } catch {
      // ignore parse failure, use default message
    }
    throw new PredictionError(detail, res.status);
  }

  const json = (await res.json()) as CropPredictionResponse;

  if (typeof json.prediction !== "number" || Number.isNaN(json.prediction)) {
    throw new PredictionError("The server returned an unexpected response shape.");
  }

  return json;
}
